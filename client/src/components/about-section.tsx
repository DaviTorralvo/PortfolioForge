import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import type { AboutContent } from "@shared/schema";

export default function AboutSection() {
  const { data: aboutContent } = useQuery<AboutContent>({
    queryKey: ["/api/about"],
    retry: false,
  });

  // Default content if none is set
  const defaultContent = {
    bio: "Olá! Sou um desenvolvedor full-stack apaixonado por criar soluções digitais inovadoras. Com experiência em React, Node.js e arquiteturas modernas de software, transformo ideias complexas em interfaces elegantes e sistemas robustos que fazem diferença na vida das pessoas.",
    skills: [
      { name: "React & Next.js", percentage: 95, color: "#3B82F6" },
      { name: "Node.js & Express", percentage: 90, color: "#6366F1" },
      { name: "UI/UX Design", percentage: 85, color: "#10B981" },
      { name: "Database Design", percentage: 88, color: "#F59E0B" },
    ],
    socialLinks: {
      github: "#",
      linkedin: "#",
      twitter: "#",
      dribbble: "#",
    },
    contactInfo: {
      email: "contato@portfolio.com",
      phone: "+55 (11) 99999-9999",
      location: "São Paulo, Brasil",
    },
  };

  const content = aboutContent || defaultContent;

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="text-center lg:text-left">
            <img 
              src={content.profileImageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=600&h=600&fit=crop&crop=face"} 
              alt="Profile" 
              className="w-80 h-80 rounded-full object-cover mx-auto lg:mx-0 shadow-2xl border-8 border-white"
              data-testid="img-profile"
            />
            
            <div className="mt-8 flex justify-center lg:justify-start space-x-6">
              {content.socialLinks?.github && (
                <a 
                  href={content.socialLinks.github} 
                  className="text-2xl text-gray-600 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-github"
                >
                  <i className="fab fa-github"></i>
                </a>
              )}
              {content.socialLinks?.linkedin && (
                <a 
                  href={content.socialLinks.linkedin} 
                  className="text-2xl text-gray-600 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-linkedin"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              )}
              {content.socialLinks?.twitter && (
                <a 
                  href={content.socialLinks.twitter} 
                  className="text-2xl text-gray-600 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-twitter"
                >
                  <i className="fab fa-twitter"></i>
                </a>
              )}
              {content.socialLinks?.dribbble && (
                <a 
                  href={content.socialLinks.dribbble} 
                  className="text-2xl text-gray-600 hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-dribbble"
                >
                  <i className="fab fa-dribbble"></i>
                </a>
              )}
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Sobre Mim</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                {content.bio?.split('\n').map((paragraph, index) => (
                  <p key={index} data-testid={`text-bio-${index}`}>
                    {paragraph}
                  </p>
                )) || (
                  <p data-testid="text-bio-0">
                    {defaultContent.bio}
                  </p>
                )}
              </div>
            </div>

            {/* Skills & Expertise */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Habilidades & Expertise</h3>
              <div className="grid grid-cols-1 gap-6">
                {(content.skills || defaultContent.skills).map((skill, index) => (
                  <div key={index} className="space-y-2" data-testid={`skill-${index}`}>
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-700" data-testid={`text-skill-name-${index}`}>
                        {skill.name}
                      </span>
                      <span className="text-sm text-gray-500" data-testid={`text-skill-percentage-${index}`}>
                        {skill.percentage}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="h-3 rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${skill.percentage}%`,
                          backgroundColor: skill.color
                        }}
                        data-testid={`bar-skill-${index}`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              {content.resumeUrl && (
                <Button 
                  className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl"
                  asChild
                  data-testid="button-download-cv"
                >
                  <a href={content.resumeUrl} target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-download mr-3"></i>Download CV
                  </a>
                </Button>
              )}
              <Button 
                variant="outline"
                onClick={scrollToContact}
                className="border-2 border-primary text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-300"
                data-testid="button-contact"
              >
                <i className="fas fa-envelope mr-3"></i>Entre em Contato
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
