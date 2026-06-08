import { motion } from "motion/react";
import { TypeAnimation } from "react-type-animation";
import { Download, Mail, ArrowRight } from "lucide-react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export const Hero = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  const stats = [
    { label: "Projects Completed", value: 15, suffix: "+" },
    { label: "Internships", value: 3, suffix: "" },
    { label: "Technologies Learned", value: 25, suffix: "+" },
    { label: "GitHub Contributions", value: 500, suffix: "+" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-10 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 z-10 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full glass-card border-indigo-500/30 w-max">
              <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                Available for New Opportunities
              </span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white">
              Hi, I'm <br />
              <span className="text-gradient">Shaikh Mujahid</span>
            </h1>

            <div className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 h-16">
              <TypeAnimation
                sequence={[
                  "Software Engineer",
                  2000,
                  "Java Backend Developer",
                  2000,
                  "Spring Boot Developer",
                  2000,
                  "AI Enthusiast",
                  2000,
                  "Full Stack Developer",
                  2000,
                  "AI Agent Builder",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-indigo-600 dark:text-indigo-400"
              />
            </div>

            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
              Passionate Computer Science Engineer focused on Backend Development, AI Applications, 
              Spring Boot, Microservices, and Full Stack Development. Building scalable systems, 
              intelligent AI solutions, and real-world software products.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a href="#projects" className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/20 group">
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="px-6 py-3 rounded-full glass border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-medium flex items-center gap-2 transition-all">
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="px-4 py-3 rounded-full text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium flex items-center gap-2 transition-colors">
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Image & Decorators */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              
              <div className="relative w-full h-full rounded-[2rem] overflow-hidden glass-card p-2 border-indigo-500/20 rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=800&h=800" 
                  alt="Shaikh Mujahid" 
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>

              {/* Floating Badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass-card px-4 py-3 flex items-center gap-3 z-20"
              >
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="Java" className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium whitespace-nowrap">Backend Specialist</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Java & Spring</p>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-8 -left-8 glass-card px-4 py-3 flex items-center gap-3 z-20"
              >
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium whitespace-nowrap">AI Solutions</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">LLMs & Agents</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div ref={ref} className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-6 text-center hover:-translate-y-1 transition-transform duration-300"
            >
              <h3 className="text-3xl md:text-4xl font-black text-indigo-600 dark:text-indigo-400 mb-2">
                {inView && <CountUp end={stat.value} duration={2.5} />}
                {stat.suffix}
              </h3>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
