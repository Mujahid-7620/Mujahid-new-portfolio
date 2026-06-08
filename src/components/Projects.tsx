import { motion } from "motion/react";
import { ExternalLink, Github, Monitor, Server, Database, Bot } from "lucide-react";

const projects = [
  {
    title: "Used Car Portal System",
    description: "A complete platform for buying and selling used vehicles with advanced search, filtering, secure authentication, and admin management features.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop",
    tech: ["Java", "Spring Boot", "MySQL", "React"],
    icon: <Monitor className="w-6 h-6 text-blue-500" />
  },
  {
    title: "AI FitMentor Chatbot",
    description: "AI-powered fitness mentor providing personalized health tracking, workout generation, and fitness guidance based on user biometrics.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop",
    tech: ["Python", "Gemini API", "AI Agents", "Streamlit"],
    icon: <Bot className="w-6 h-6 text-purple-500" />
  },
  {
    title: "Student Management System",
    description: "Desktop application to manage student profiles, daily attendance, academic records, and generate comprehensive performance reports.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
    tech: ["Java", "Swing", "JDBC", "MySQL"],
    icon: <Database className="w-6 h-6 text-green-500" />
  },
  {
    title: "Scholar AI",
    description: "An AI-powered educational assistant for students leveraging RAG to answer queries from textbooks and syllabus materials dynamically.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    tech: ["LLM", "Gemini API", "AI Workflow", "Python"],
    icon: <Bot className="w-6 h-6 text-indigo-500" />
  },
  {
    title: "Skywood Furniture Portal",
    description: "Professional corporate and eCommerce website designed directly for a prominent furniture manufacturing company based in Nagpur.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop",
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    icon: <Monitor className="w-6 h-6 text-orange-500" />
  },
  {
    title: "IT Lead Gen Platform",
    description: "High-conversion lead generation platform for IT businesses integrating automated contact collection, mailing systems, and inquiry management.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    tech: ["JavaScript", "AI Tools", "Node.js", "Express"],
    icon: <Server className="w-6 h-6 text-teal-500" />
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            Real-world applications showcasing my technical capabilities in backend engineering, scalable architectures, and applied Artificial Intelligence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card group overflow-hidden flex flex-col h-full hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="p-2 bg-white/20 backdrop-blur-md rounded-lg">
                    {project.icon}
                  </div>
                  <h3 className="font-bold text-white text-lg tracking-wide">{project.title}</h3>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span key={i} className="px-3 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 rounded-full border border-slate-200 dark:border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto border-t border-slate-100 dark:border-slate-800 pt-4">
                  <a href="#" className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 transition-colors ml-auto">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
