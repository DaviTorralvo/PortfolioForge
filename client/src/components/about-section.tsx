// Dummy data for about section
const aboutData = {
  bio: "Desenvolvedor Full Stack apaixonado por criar soluções inovadoras e eficientes. Com mais de 5 anos de experiência, trabalho com as mais modernas tecnologias do mercado para transformar ideias em realidade digital.",
  skills: [
    { name: "JavaScript", percentage: 95, color: "#F7DF1E" },
    { name: "React", percentage: 90, color: "#61DAFB" },
    { name: "Node.js", percentage: 88, color: "#339933" },
    { name: "Python", percentage: 85, color: "#3776AB" },
    { name: "TypeScript", percentage: 85, color: "#3178C6" },
    { name: "PostgreSQL", percentage: 80, color: "#336791" }
  ],
  profileImageUrl: "https://via.placeholder.com/300x300?text=Profile"
};

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sobre Mim
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conheça um pouco mais sobre minha trajetória e expertise
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Profile & Bio */}
          <div className="space-y-8">
            <div className="flex justify-center lg:justify-start">
              <img 
                src={aboutData.profileImageUrl} 
                alt="Profile" 
                className="w-64 h-64 rounded-full object-cover border-8 border-blue-100"
              />
            </div>
            <div className="text-center lg:text-left">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {aboutData.bio}
              </p>
              <div className="flex justify-center lg:justify-start">
                <a 
                  href="#contact" 
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Entre em Contato
                </a>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 text-center lg:text-left mb-8">
              Minhas Habilidades
            </h3>
            <div className="space-y-6">
              {aboutData.skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">{skill.name}</span>
                    <span className="text-sm text-gray-500">{skill.percentage}%</span>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-700 ease-out"
                      style={{ 
                        width: `${skill.percentage}%`,
                        backgroundColor: skill.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">50+</div>
            <div className="text-gray-600">Projetos Concluídos</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">5+</div>
            <div className="text-gray-600">Anos de Experiência</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">30+</div>
            <div className="text-gray-600">Clientes Satisfeitos</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">100%</div>
            <div className="text-gray-600">Dedicação</div>
          </div>
        </div>
      </div>
    </section>
  );
}