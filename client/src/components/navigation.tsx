import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-gray-900">
              <span className="text-primary">Portfolio</span>
              <span className="text-secondary">Digital</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-gray-700 hover:text-primary transition-colors font-medium"
              data-testid="button-nav-home"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-gray-700 hover:text-primary transition-colors font-medium"
              data-testid="button-nav-projects"
            >
              Projetos
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-primary transition-colors font-medium"
              data-testid="button-nav-about"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-primary transition-colors font-medium"
              data-testid="button-nav-contact"
            >
              Contato
            </button>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {isAuthenticated && user ? (
              <div className="hidden md:flex items-center space-x-3">
                {/* Authenticated State */}
                <div className="flex items-center space-x-3">
                  <img 
                    src={user.profileImageUrl || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=3B82F6&color=fff`} 
                    alt="User Avatar" 
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-700" data-testid="text-user-name">
                    {user.firstName} {user.lastName}
                  </span>
                  <a 
                    href="/api/logout"
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    data-testid="button-logout"
                  >
                    <i className="fas fa-sign-out-alt"></i>
                  </a>
                </div>
                
                {/* Admin Dashboard Link */}
                {user.isAdmin && (
                  <a 
                    href="/admin" 
                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                    data-testid="link-admin"
                  >
                    <i className="fas fa-cog mr-2"></i>Admin
                  </a>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                {/* Unauthenticated State */}
                <a 
                  href="/api/login"
                  className="text-gray-700 hover:text-primary font-medium transition-colors"
                  data-testid="button-login"
                >
                  Entrar
                </a>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <i className="fas fa-bars text-lg"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="block text-gray-700 font-medium py-2 w-full text-left"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="block text-gray-700 font-medium py-2 w-full text-left"
            >
              Projetos
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block text-gray-700 font-medium py-2 w-full text-left"
            >
              Sobre
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block text-gray-700 font-medium py-2 w-full text-left"
            >
              Contato
            </button>
            <hr className="my-4 border-gray-200" />
            {isAuthenticated && user ? (
              <>
                <div className="flex items-center space-x-3 py-2">
                  <img 
                    src={user.profileImageUrl || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=3B82F6&color=fff`} 
                    alt="User Avatar" 
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {user.firstName} {user.lastName}
                  </span>
                </div>
                {user.isAdmin && (
                  <a 
                    href="/admin"
                    className="block w-full text-left bg-primary text-white px-4 py-2 rounded-lg font-medium"
                  >
                    Admin Panel
                  </a>
                )}
                <a 
                  href="/api/logout"
                  className="block text-gray-700 font-medium py-2 w-full text-left"
                >
                  Sair
                </a>
              </>
            ) : (
              <a 
                href="/api/login"
                className="block w-full text-left bg-primary text-white px-4 py-2 rounded-lg font-medium"
              >
                Entrar
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
