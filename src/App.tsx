import  { useState, useEffect } from 'react';
import { Code2, Server, Database, Cloud, Zap, Mail, Github, Linkedin, ExternalLink, ChevronDown, Terminal, Cpu, Rocket } from 'lucide-react';

const Portfolio = () => {
  const [scrollY, setScrollY] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  if(scrollY){
      console.log("scrolly"+scrollY);
  }

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) => setMousePosition({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const skills = {
    backend: ['Java', 'Spring Boot', 'Spring WebFlux', 'Microservices'],
    database: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB'],
    cloud: ['AWS', 'Docker', 'Kubernetes', 'Firebase'],
    integration: ['REST APIs', 'Stripe', 'FCM', 'WebSockets']
  };

  const projects = [
    {
      name: 'Seedling Platform',
      description: 'Enterprise-grade microservices platform for sustainable agriculture tech, processing 50K+ daily transactions',
      tech: ['Spring Boot', 'PostgreSQL', 'Redis', 'AWS'],
      metrics: ['99.9% Uptime', '200ms Avg Response', '50K+ Daily Users'],
      highlights: [
        'Designed reactive microservices architecture with Spring WebFlux',
        'Implemented Stripe payment gateway with webhook handling',
        'Built real-time push notification system using Firebase FCM',
        'Optimized database queries reducing latency by 65%'
      ]
    }
  ];

  const experience = [
    {
      title: 'Backend Systems',
      icon: <Server className="w-6 h-6" />,
      description: 'Scalable microservices with Spring Boot and reactive programming'
    },
    {
      title: 'API Development',
      icon: <Code2 className="w-6 h-6" />,
      description: 'RESTful APIs with comprehensive documentation and versioning'
    },
    {
      title: 'Data Architecture',
      icon: <Database className="w-6 h-6" />,
      description: 'Optimized relational databases and caching strategies'
    },
    {
      title: 'Cloud Infrastructure',
      icon: <Cloud className="w-6 h-6" />,
      description: 'Containerized deployments on AWS with CI/CD pipelines'
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white min-h-screen overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          style={{
            top: mousePosition.y - 192,
            left: mousePosition.x - 192,
            transition: 'all 0.3s ease-out'
          }}
        />
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-slate-950/50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2 group cursor-pointer">
            <Terminal className="w-6 h-6 text-cyan-400 group-hover:rotate-12 transition-transform" />
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              {'<DevPortfolio />'}
            </span>
          </div>
          <div className="flex space-x-8 text-sm">
            {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-cyan-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all" />
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-7xl w-full relative z-10">
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-cyan-400 text-sm font-mono bg-cyan-400/10 px-4 py-2 rounded-full border border-cyan-400/20">
                Available for opportunities
              </span>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
                Java Backend
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                Architect
              </span>
            </h1>

            <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
              Building <span className="text-purple-400 font-semibold">enterprise-grade microservices</span> and 
              <span className="text-cyan-400 font-semibold"> scalable backend systems</span> with Spring Boot. 
              Specialized in reactive programming, cloud infrastructure, and high-performance APIs.
            </p>

            <div className="flex space-x-4 pt-6">
              <a 
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold overflow-hidden"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>View Projects</span>
                  <Rocket className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-fuchsia-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              
              <a 
                href="#contact"
                className="px-8 py-4 border-2 border-purple-500/50 rounded-lg font-semibold hover:bg-purple-500/10 hover:border-purple-400 transition-all flex items-center space-x-2"
              >
                <Mail className="w-5 h-5" />
                <span>Get in Touch</span>
              </a>
            </div>

            <div className="flex space-x-6 pt-8">
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="#" className="text-slate-400 hover:text-cyan-400 transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Floating Code Snippets */}
          <div className="absolute right-0 top-1/4 w-96 opacity-30 hover:opacity-60 transition-opacity hidden lg:block">
            <div className="bg-slate-900/50 backdrop-blur-xl rounded-lg p-6 border border-cyan-500/20 font-mono text-sm transform rotate-3 hover:rotate-0 transition-transform">
              <div className="text-purple-400">@SpringBootApplication</div>
              <div className="text-cyan-400">public class</div>
              <div className="text-white">MicroserviceApp {'{'}</div>
              <div className="ml-4 text-slate-300">// Scalable systems</div>
              <div className="text-white">{'}'}</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Building Scalable Systems
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                I'm a Java Backend Developer passionate about architecting robust, high-performance microservices 
                that power modern applications. With expertise in Spring ecosystem and cloud-native technologies, 
                I transform complex business requirements into elegant, scalable solutions.
              </p>
              <p className="text-slate-300 text-lg leading-relaxed">
                My focus is on building systems that are not just functional, but resilient, maintainable, 
                and optimized for performance. From reactive programming to distributed systems, I leverage 
                cutting-edge technologies to deliver enterprise-grade solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {experience.map((item, i) => (
                <div 
                  key={i}
                  className="group bg-gradient-to-br from-slate-900/50 to-purple-900/20 backdrop-blur-xl p-6 rounded-xl border border-purple-500/20 hover:border-cyan-400/40 transition-all hover:scale-105 hover:-translate-y-2"
                >
                  <div className="text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Tech Stack & Expertise
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div 
                key={category}
                className="bg-gradient-to-br from-slate-900/80 to-purple-900/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 hover:border-cyan-400/40 transition-all group"
              >
                <h3 className="text-2xl font-bold mb-6 capitalize text-cyan-400 flex items-center space-x-2">
                  {category === 'backend' && <Cpu className="w-6 h-6" />}
                  {category === 'database' && <Database className="w-6 h-6" />}
                  {category === 'cloud' && <Cloud className="w-6 h-6" />}
                  {category === 'integration' && <Zap className="w-6 h-6" />}
                  <span>{category}</span>
                </h3>
                
                <div className="space-y-4">
                  {items.map((skill, j) => (
                    <div key={skill} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white font-medium">{skill}</span>
                        <span className="text-cyan-400 font-mono">{95 - j * 5}%</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-1000 group-hover:w-full"
                          style={{ width: `${95 - j * 5}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>

          {projects.map((project, i) => (
            <div 
              key={i}
              className="bg-gradient-to-br from-slate-900/80 to-purple-900/20 backdrop-blur-xl rounded-2xl p-10 border border-purple-500/20 hover:border-cyan-400/40 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-3xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-slate-300 text-lg">{project.description}</p>
                </div>
                <ExternalLink className="w-6 h-6 text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((tech) => (
                  <span 
                    key={tech}
                    className="px-4 py-2 bg-cyan-500/10 text-cyan-400 rounded-full text-sm border border-cyan-500/20 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-8">
                {project.metrics.map((metric, j) => (
                  <div 
                    key={j}
                    className="bg-slate-800/50 rounded-lg p-4 text-center border border-purple-500/20"
                  >
                    <div className="text-2xl font-bold text-cyan-400">{metric}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {project.highlights.map((highlight, j) => (
                  <div key={j} className="flex items-start space-x-3">
                    <Zap className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                    <p className="text-slate-300">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-slate-300 mb-12">
            Open to exciting opportunities in backend development, microservices architecture, and cloud-native solutions
          </p>

          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a 
              href="mailto:developer@example.com"
              className="group px-10 py-5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center space-x-3"
            >
              <Mail className="w-6 h-6" />
              <span>Send Email</span>
            </a>
            
            <a 
              href="#"
              className="px-10 py-5 border-2 border-purple-500/50 rounded-lg font-semibold text-lg hover:bg-purple-500/10 hover:border-purple-400 transition-all flex items-center justify-center space-x-3"
            >
              <Linkedin className="w-6 h-6" />
              <span>Connect on LinkedIn</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">
            Crafted with <span className="text-purple-400">Spring Boot</span> & <span className="text-cyan-400">React</span>
          </p>
          <p className="text-slate-500 text-sm mt-2">© 2024 Java Developer Portfolio</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;