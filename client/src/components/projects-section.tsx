import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { queryClient, apiRequest } from "@/lib/queryClient";
import ProjectCard from "@/components/project-card";
import { Button } from "@/components/ui/button";
import type { Project, Category } from "@shared/schema";

export default function ProjectsSection() {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
    retry: false,
  });

  const { data: projects, isLoading } = useQuery<(Project & { category?: Category })[]>({
    queryKey: ["/api/projects"],
    retry: false,
  });

  // Filter projects based on selected category
  const filteredProjects = projects?.filter(project => 
    selectedCategory === "all" || project.categoryId === selectedCategory
  ) || [];

  // Like project mutation
  const likeProjectMutation = useMutation({
    mutationFn: async (projectId: string) => {
      if (!isAuthenticated) {
        throw new Error("Authentication required");
      }
      const response = await apiRequest("POST", `/api/projects/${projectId}/like`);
      return response.json();
    },
    onSuccess: (data, projectId) => {
      // Update the project in the cache
      queryClient.setQueryData(["/api/projects"], (oldData: any) => {
        if (!oldData) return oldData;
        return oldData.map((project: Project) => 
          project.id === projectId 
            ? { ...project, likesCount: data.likesCount }
            : project
        );
      });
      
      toast({
        title: data.isLiked ? "Projeto curtido!" : "Curtida removida",
        description: data.isLiked ? "Você curtiu este projeto" : "Você removeu a curtida",
      });
    },
    onError: (error) => {
      if (error.message === "Authentication required") {
        toast({
          title: "Login necessário",
          description: "Faça login para curtir projetos",
          variant: "destructive",
        });
        return;
      }
      
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      
      toast({
        title: "Erro",
        description: "Não foi possível curtir o projeto",
        variant: "destructive",
      });
    },
  });

  const handleLikeProject = (projectId: string) => {
    likeProjectMutation.mutate(projectId);
  };

  const handleShareProject = (project: Project) => {
    // Simple share functionality - can be enhanced with LinkedIn API integration
    if (navigator.share) {
      navigator.share({
        title: project.title,
        text: project.description,
        url: project.demoUrl || window.location.href,
      });
    } else {
      // Fallback - copy to clipboard
      const shareText = `${project.title} - ${project.description}\n${project.demoUrl || window.location.href}`;
      navigator.clipboard.writeText(shareText);
      toast({
        title: "Link copiado!",
        description: "O link do projeto foi copiado para a área de transferência",
      });
    }
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Meus Projetos</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Uma coleção dos meus trabalhos mais recentes, demonstrando expertise em diversas tecnologias e soluções criativas.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className="px-6 py-3 rounded-full font-medium transition-all duration-300"
            data-testid="filter-all"
          >
            Todos os Projetos
          </Button>
          {categories?.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="px-6 py-3 rounded-full font-medium transition-all duration-300"
              data-testid={`filter-${category.slug}`}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="w-full h-56 bg-gray-200 animate-pulse"></div>
                <div className="p-8">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-6"></div>
                  <div className="flex space-x-2 mb-6">
                    <div className="h-6 w-16 bg-gray-200 rounded-full animate-pulse"></div>
                    <div className="h-6 w-20 bg-gray-200 rounded-full animate-pulse"></div>
                  </div>
                  <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onLike={handleLikeProject}
                onShare={handleShareProject}
                isAuthenticated={isAuthenticated}
                isLiking={likeProjectMutation.isPending}
              />
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <i className="fas fa-search text-6xl text-gray-300 mb-6"></i>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Nenhum projeto encontrado
            </h3>
            <p className="text-gray-600 mb-8">
              Não há projetos nesta categoria no momento.
            </p>
            <Button
              onClick={() => setSelectedCategory("all")}
              className="bg-primary hover:bg-blue-600"
              data-testid="button-show-all"
            >
              Ver Todos os Projetos
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
