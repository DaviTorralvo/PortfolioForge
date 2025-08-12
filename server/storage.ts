import {
  users,
  categories,
  projects,
  projectLikes,
  comments,
  contactMessages,
  aboutContent,
  type User,
  type UpsertUser,
  type Category,
  type InsertCategory,
  type Project,
  type InsertProject,
  type ProjectLike,
  type Comment,
  type InsertComment,
  type ContactMessage,
  type InsertContactMessage,
  type AboutContent,
  type InsertAboutContent,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, count } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Category operations
  getCategories(): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  
  // Project operations
  getProjects(status?: string, categoryId?: string): Promise<(Project & { category?: Category })[]>;
  getProjectById(id: string): Promise<(Project & { category?: Category }) | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project>;
  deleteProject(id: string): Promise<void>;
  incrementProjectViews(id: string): Promise<void>;
  
  // Project likes operations
  toggleProjectLike(projectId: string, userId: string): Promise<{ isLiked: boolean; likesCount: number }>;
  getProjectLike(projectId: string, userId: string): Promise<ProjectLike | undefined>;
  
  // Comment operations
  getProjectComments(projectId: string): Promise<(Comment & { user: User })[]>;
  createComment(comment: InsertComment): Promise<Comment & { user: User }>;
  deleteComment(id: string, userId: string): Promise<void>;
  
  // Contact operations
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  markContactMessageAsRead(id: string): Promise<void>;
  
  // About content operations
  getAboutContent(): Promise<AboutContent | undefined>;
  upsertAboutContent(content: InsertAboutContent): Promise<AboutContent>;
  
  // Analytics
  getAdminStats(): Promise<{
    totalProjects: number;
    totalLikes: number;
    totalComments: number;
    totalViews: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations (IMPORTANT) these user operations are mandatory for Replit Auth.
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Category operations
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories).orderBy(categories.name);
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db
      .insert(categories)
      .values(category)
      .returning();
    return newCategory;
  }

  // Project operations
  async getProjects(status?: string, categoryId?: string): Promise<(Project & { category?: Category })[]> {
    const query = db
      .select({
        id: projects.id,
        title: projects.title,
        description: projects.description,
        content: projects.content,
        imageUrl: projects.imageUrl,
        demoUrl: projects.demoUrl,
        githubUrl: projects.githubUrl,
        technologies: projects.technologies,
        categoryId: projects.categoryId,
        status: projects.status,
        featured: projects.featured,
        likesCount: projects.likesCount,
        viewsCount: projects.viewsCount,
        createdAt: projects.createdAt,
        updatedAt: projects.updatedAt,
        category: categories,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .orderBy(desc(projects.createdAt));

    let conditions = [];
    if (status) {
      conditions.push(eq(projects.status, status));
    }
    if (categoryId) {
      conditions.push(eq(projects.categoryId, categoryId));
    }

    if (conditions.length > 0) {
      return await query.where(and(...conditions));
    }

    return await query;
  }

  async getProjectById(id: string): Promise<(Project & { category?: Category }) | undefined> {
    const [project] = await db
      .select({
        id: projects.id,
        title: projects.title,
        description: projects.description,
        content: projects.content,
        imageUrl: projects.imageUrl,
        demoUrl: projects.demoUrl,
        githubUrl: projects.githubUrl,
        technologies: projects.technologies,
        categoryId: projects.categoryId,
        status: projects.status,
        featured: projects.featured,
        likesCount: projects.likesCount,
        viewsCount: projects.viewsCount,
        createdAt: projects.createdAt,
        updatedAt: projects.updatedAt,
        category: categories,
      })
      .from(projects)
      .leftJoin(categories, eq(projects.categoryId, categories.id))
      .where(eq(projects.id, id));
    
    return project;
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db
      .insert(projects)
      .values(project)
      .returning();
    return newProject;
  }

  async updateProject(id: string, project: Partial<InsertProject>): Promise<Project> {
    const [updatedProject] = await db
      .update(projects)
      .set({ ...project, updatedAt: new Date() })
      .where(eq(projects.id, id))
      .returning();
    return updatedProject;
  }

  async deleteProject(id: string): Promise<void> {
    await db.delete(projects).where(eq(projects.id, id));
  }

  async incrementProjectViews(id: string): Promise<void> {
    await db
      .update(projects)
      .set({ viewsCount: sql`${projects.viewsCount} + 1` })
      .where(eq(projects.id, id));
  }

  // Project likes operations
  async toggleProjectLike(projectId: string, userId: string): Promise<{ isLiked: boolean; likesCount: number }> {
    const existingLike = await this.getProjectLike(projectId, userId);

    if (existingLike) {
      // Remove like
      await db
        .delete(projectLikes)
        .where(and(
          eq(projectLikes.projectId, projectId),
          eq(projectLikes.userId, userId)
        ));

      await db
        .update(projects)
        .set({ likesCount: sql`${projects.likesCount} - 1` })
        .where(eq(projects.id, projectId));

      const [project] = await db
        .select({ likesCount: projects.likesCount })
        .from(projects)
        .where(eq(projects.id, projectId));

      return { isLiked: false, likesCount: project.likesCount || 0 };
    } else {
      // Add like
      await db
        .insert(projectLikes)
        .values({ projectId, userId });

      await db
        .update(projects)
        .set({ likesCount: sql`${projects.likesCount} + 1` })
        .where(eq(projects.id, projectId));

      const [project] = await db
        .select({ likesCount: projects.likesCount })
        .from(projects)
        .where(eq(projects.id, projectId));

      return { isLiked: true, likesCount: project.likesCount || 0 };
    }
  }

  async getProjectLike(projectId: string, userId: string): Promise<ProjectLike | undefined> {
    const [like] = await db
      .select()
      .from(projectLikes)
      .where(and(
        eq(projectLikes.projectId, projectId),
        eq(projectLikes.userId, userId)
      ));
    return like;
  }

  // Comment operations
  async getProjectComments(projectId: string): Promise<(Comment & { user: User })[]> {
    return await db
      .select({
        id: comments.id,
        projectId: comments.projectId,
        userId: comments.userId,
        content: comments.content,
        createdAt: comments.createdAt,
        updatedAt: comments.updatedAt,
        user: users,
      })
      .from(comments)
      .innerJoin(users, eq(comments.userId, users.id))
      .where(eq(comments.projectId, projectId))
      .orderBy(desc(comments.createdAt));
  }

  async createComment(comment: InsertComment): Promise<Comment & { user: User }> {
    const [newComment] = await db
      .insert(comments)
      .values(comment)
      .returning();

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, comment.userId));

    return { ...newComment, user };
  }

  async deleteComment(id: string, userId: string): Promise<void> {
    await db
      .delete(comments)
      .where(and(
        eq(comments.id, id),
        eq(comments.userId, userId)
      ));
  }

  // Contact operations
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db
      .insert(contactMessages)
      .values(message)
      .returning();
    return newMessage;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt));
  }

  async markContactMessageAsRead(id: string): Promise<void> {
    await db
      .update(contactMessages)
      .set({ isRead: true })
      .where(eq(contactMessages.id, id));
  }

  // About content operations
  async getAboutContent(): Promise<AboutContent | undefined> {
    const [content] = await db.select().from(aboutContent).limit(1);
    return content;
  }

  async upsertAboutContent(content: InsertAboutContent): Promise<AboutContent> {
    const existing = await this.getAboutContent();
    
    if (existing) {
      const [updated] = await db
        .update(aboutContent)
        .set({ ...content, updatedAt: new Date() })
        .where(eq(aboutContent.id, existing.id))
        .returning();
      return updated;
    } else {
      const [created] = await db
        .insert(aboutContent)
        .values(content)
        .returning();
      return created;
    }
  }

  // Analytics
  async getAdminStats(): Promise<{
    totalProjects: number;
    totalLikes: number;
    totalComments: number;
    totalViews: number;
  }> {
    const [projectCount] = await db
      .select({ count: count(projects.id) })
      .from(projects);

    const [likesSum] = await db
      .select({ sum: sql<number>`COALESCE(SUM(${projects.likesCount}), 0)` })
      .from(projects);

    const [commentsCount] = await db
      .select({ count: count(comments.id) })
      .from(comments);

    const [viewsSum] = await db
      .select({ sum: sql<number>`COALESCE(SUM(${projects.viewsCount}), 0)` })
      .from(projects);

    return {
      totalProjects: projectCount.count,
      totalLikes: likesSum.sum || 0,
      totalComments: commentsCount.count,
      totalViews: viewsSum.sum || 0,
    };
  }
}

export const storage = new DatabaseStorage();
