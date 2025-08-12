import Navigation from "../components/navigation";
import HeroSection from "../components/hero-section";
import ProjectsSection from "../components/projects-section";
import AboutSection from "../components/about-section";
import ContactSection from "../components/contact-section";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            
            {/* Brand & Description */}
            <div className="space-y-6">
              <div className="text-2xl font-bold">
                <span className="text-primary">Portfolio</span>
                <span className="text-secondary">Digital</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Transformando ideias em realidade através de código limpo, design inovador e soluções tecnológicas que fazem diferença.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-primary transition-colors">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-primary transition-colors">
                  <i className="fab fa-github"></i>
                </a>
                <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-primary transition-colors">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="bg-gray-800 p-3 rounded-lg hover:bg-primary transition-colors">
                  <i className="fab fa-dribbble"></i>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold">Links Rápidos</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-300 hover:text-primary transition-colors">Início</a>
                <a href="#projects" className="block text-gray-300 hover:text-primary transition-colors">Projetos</a>
                <a href="#about" className="block text-gray-300 hover:text-primary transition-colors">Sobre</a>
                <a href="#contact" className="block text-gray-300 hover:text-primary transition-colors">Contato</a>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold">Contato</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-envelope text-primary"></i>
                  <span className="text-gray-300">contato@portfolio.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-phone text-primary"></i>
                  <span className="text-gray-300">+55 (11) 99999-9999</span>
                </div>
                <div className="flex items-center space-x-3">
                  <i className="fas fa-map-marker-alt text-primary"></i>
                  <span className="text-gray-300">São Paulo, Brasil</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Portfolio Digital. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">Política de Privacidade</a>
              <a href="#" className="text-gray-400 hover:text-primary text-sm transition-colors">Termos de Uso</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
