import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type { Project, Category } from "@shared/schema";

export default function HeroSection() {
  const { data: projects } = useQuery<(Project & { category?: Category })[]>({
    queryKey: ["/api/projects"],
    retry: false,
  });

  const featuredProjects = projects?.filter(p => p.featured).slice(0, 3) || [];

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/5 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Transformando <span className="text-primary">Ideias</span> em
            <br />
            <span className="text-secondary">Realidade</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Explore meu portfólio de projetos inovadores e conquistas. Cada trabalho representa uma jornada de criatividade, tecnologia e dedicação ao craft de desenvolvimento.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button 
              onClick={scrollToProjects}
              className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              data-testid="button-view-projects"
            >
              <i className="fas fa-rocket mr-3"></i>Ver Projetos
            </Button>
            <Button 
              variant="outline"
              onClick={scrollToAbout}
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-primary hover:text-primary transition-all duration-300"
              data-testid="button-about-me"
            >
              <i className="fas fa-user mr-3"></i>Sobre Mim
            </Button>
          </div>
        </div>

        {/* Featured Projects Preview */}
        {featuredProjects.length > 0 && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div 
                key={project.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
                data-testid={`card-featured-project-${project.id}`}
              >
                {project.imageUrl && (
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    {project.category && (
                      <span 
                        className="text-xs font-medium px-3 py-1 rounded-full"
                        style={{ 
                          backgroundColor: project.category.color + '20', 
                          color: project.category.color 
                        }}
                        data-testid={`badge-category-${project.id}`}
                      >
                        {project.category.name}
                      </span>
                    )}
                    <div className="flex items-center text-gray-500 text-sm">
                      <i className="fas fa-heart text-red-500 mr-1"></i>
                      <span data-testid={`text-likes-${project.id}`}>{project.likesCount}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2" data-testid={`text-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm" data-testid={`text-description-${project.id}`}>
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
