import { motion } from "motion/react";
import { GraduationCap, MapPin, BookOpen, Code } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-zinc-950/50">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
             <div className="glass-card p-1">
                <img 
                  src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=800&auto=format&fit=crop" 
                  alt="Coding Setup" 
                  className="rounded-xl w-full object-cover h-[400px]"
                />
             </div>
             
             {/* Info overlay cards */}
             <div className="absolute -bottom-6 -right-6 glass-card p-5 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 dark:bg-indigo-900/50 rounded-lg text-indigo-600 dark:text-indigo-400">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">Location</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Balapur, Akola, India</p>
                  </div>
                </div>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
              Computer Science & Engineering Graduate
            </h3>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              I am a Computer Science and Engineering graduate from <strong>Sipna College of Engineering and Technology, Amravati</strong> (2022 – 2026). My technical journey has been driven by a deep fascination with how complex systems work under the hood.
            </p>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              My core interests encompass <strong>Java Development, Spring Boot, AI Applications, Machine Learning Integrations, Backend Systems, Full Stack Development, and Cloud Technologies</strong>. 
            </p>

            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              I thrive on building scalable software solutions, AI-powered applications, and modern web platforms that solve real-world problems. Whether it's architecting a microservice backend or integrating RAG (Retrieval-Augmented Generation) AI workflows, I focus on writing clean, maintainable, and efficient code.
            </p>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 mt-1">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Education</h4>
                  <p className="text-sm mt-1 text-slate-600 dark:text-slate-400">B.E. in Computer Science<br/>CGPA: 7.5</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 mt-1">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">Focus</h4>
                  <p className="text-sm mt-1 text-slate-600 dark:text-slate-400">Scalable Backend Systems & AI Integration</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
