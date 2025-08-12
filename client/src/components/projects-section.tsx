import { useState } from "react";

// Dummy data for projects
const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Plataforma completa de e-commerce com React e Node.js",
    imageUrl: "https://via.placeholder.com/400x300?text=E-commerce",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
    category: "Web Development",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    likesCount: 12,
    viewsCount: 245
  },
  {
    id: 2,
    title: "Mobile Task Manager",
    description: "Aplicativo móvel para gerenciamento de tarefas",
    imageUrl: "https://via.placeholder.com/400x300?text=Task+Manager",
    technologies: ["React Native", "Firebase", "TypeScript"],
    category: "Mobile Development",
    demoUrl: "#",
    githubUrl: "#",
    featured: false,
    likesCount: 8,
    viewsCount: 156
  },
  {
    id: 3,
    title: "Data Analytics Dashboard",
    description: "Dashboard para visualização de dados em tempo real",
    imageUrl: "https://via.placeholder.com/400x300?text=Dashboard",
    technologies: ["Vue.js", "D3.js", "Python", "FastAPI"],
    category: "Data Visualization",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    likesCount: 15,
    viewsCount: 320
  }
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("all");

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category.toLowerCase().includes(filter));

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Meus Projetos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore alguns dos meus trabalhos mais recentes e projetos em destaque
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setFilter("all")}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === "all" 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setFilter("web")}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === "web" 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Web
            </button>
            <button
              onClick={() => setFilter("mobile")}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                filter === "mobile" 
                  ? "bg-blue-600 text-white" 
                  : "bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              Mobile
            </button>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-48 object-cover"
                />
                {project.featured && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-medium">
                    Destaque
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span 
                      key={index} 
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex justify-between items-center mb-4 text-sm text-gray-500">
                  <span>❤️ {project.likesCount}</span>
                  <span>👁️ {project.viewsCount}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-4">
                  <a 
                    href={project.demoUrl} 
                    className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Demo
                  </a>
                  <a 
                    href={project.githubUrl} 
                    className="flex-1 bg-gray-100 text-gray-700 text-center py-2 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}