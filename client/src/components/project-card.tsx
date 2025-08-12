import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import CommentSection from "@/components/comment-section";
import type { Project, Category } from "@shared/schema";

interface ProjectCardProps {
  project: Project & { category?: Category };
  onLike: (projectId: string) => void;
  onShare: (project: Project) => void;
  isAuthenticated: boolean;
  isLiking: boolean;
}

export default function ProjectCard({ project, onLike, onShare, isAuthenticated, isLiking }: ProjectCardProps) {
  const [showComments, setShowComments] = useState(false);

  // Get like status for authenticated users
  const { data: likeStatus } = useQuery({
    queryKey: ["/api/projects", project.id, "like-status"],
    enabled: isAuthenticated,
    retry: false,
  });

  const handleViewProject = () => {
    if (project.demoUrl) {
      window.open(project.demoUrl, '_blank');
    }
  };

  return (
    <article 
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
      data-testid={`card-project-${project.id}`}
    >
      {project.imageUrl && (
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-56 object-cover"
          data-testid={`img-project-${project.id}`}
        />
      )}
      
      <div className="p-8">
        <div className="flex items-center justify-between mb-4">
          {project.category && (
            <Badge 
              style={{ 
                backgroundColor: project.category.color + '20', 
                color: project.category.color 
              }}
              data-testid={`badge-category-${project.id}`}
            >
              {project.category.name}
            </Badge>
          )}
          <div className="flex items-center space-x-4">
            <button 
              className={`flex items-center transition-colors ${
                likeStatus?.isLiked 
                  ? 'text-red-500' 
                  : 'text-gray-500 hover:text-red-500'
              }`}
              onClick={() => onLike(project.id)}
              disabled={isLiking}
              data-testid={`button-like-${project.id}`}
            >
              <i className={`${likeStatus?.isLiked ? 'fas' : 'far'} fa-heart mr-1`}></i>
              <span data-testid={`text-likes-${project.id}`}>{project.likesCount}</span>
            </button>
            <button 
              className="text-gray-500 hover:text-primary transition-colors"
              onClick={() => onShare(project)}
              data-testid={`button-share-${project.id}`}
            >
              <i className="fas fa-share-alt"></i>
            </button>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3" data-testid={`text-title-${project.id}`}>
          {project.title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed" data-testid={`text-description-${project.id}`}>
          {project.description}
        </p>
        
        {/* Technology Tags */}
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, index) => (
              <Badge 
                key={index}
                variant="secondary"
                className="bg-gray-100 text-gray-700 text-xs"
                data-testid={`badge-tech-${project.id}-${index}`}
              >
                {tech}
              </Badge>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <Button 
            onClick={handleViewProject}
            disabled={!project.demoUrl}
            className="bg-primary text-white hover:bg-blue-600 transition-colors"
            data-testid={`button-view-project-${project.id}`}
          >
            Ver Projeto
          </Button>
          <div className="flex space-x-3">
            {project.githubUrl && (
              <a 
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-700 transition-colors"
                data-testid={`link-github-${project.id}`}
              >
                <i className="fab fa-github text-lg"></i>
              </a>
            )}
            {project.demoUrl && (
              <a 
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-700 transition-colors"
                data-testid={`link-demo-${project.id}`}
              >
                <i className="fas fa-external-link-alt text-lg"></i>
              </a>
            )}
          </div>
        </div>

        {/* Comments Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowComments(!showComments)}
          className="w-full"
          data-testid={`button-comments-${project.id}`}
        >
          <i className="fas fa-comments mr-2"></i>
          {showComments ? 'Ocultar Comentários' : 'Ver Comentários'}
        </Button>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-6 border-t border-gray-200 pt-6">
            <CommentSection 
              projectId={project.id} 
              isAuthenticated={isAuthenticated}
            />
          </div>
        )}
      </div>
    </article>
  );
}
