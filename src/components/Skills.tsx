import { motion } from "motion/react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: "💻",
    skills: [
      { name: "Java", level: 90 },
      { name: "Python", level: 85 },
      { name: "C Programming", level: 80 },
      { name: "SQL", level: 85 },
    ]
  },
  {
    title: "Backend Technologies",
    icon: "⚙️",
    skills: [
      { name: "Spring Boot", level: 85 },
      { name: "Spring Security", level: 80 },
      { name: "REST APIs", level: 90 },
      { name: "Microservices", level: 70 },
      { name: "Hibernate/JPA", level: 85 },
      { name: "Spring AI", level: 75 },
    ]
  },
  {
    title: "AI & LLM",
    icon: "🤖",
    skills: [
      { name: "OpenAI API", level: 85 },
      { name: "Gemini API", level: 90 },
      { name: "Ollama", level: 80 },
      { name: "RAG Applications", level: 80 },
      { name: "AI Agents", level: 75 },
    ]
  },
  {
    title: "Databases & DevOps",
    icon: "🗄️",
    skills: [
      { name: "MySQL", level: 90 },
      { name: "MongoDB", level: 80 },
      { name: "Git/GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "AWS", level: 65 },
    ]
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "React", level: 75 },
    ]
  },
  {
    title: "Core CS",
    icon: "🧠",
    skills: [
      { name: "OOP", level: 95 },
      { name: "Data Structures", level: 85 },
      { name: "Algorithms", level: 80 },
      { name: "DBMS", level: 90 },
    ]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            A comprehensive overview of my technical toolkit, ranging from core Java development tools to modern AI integration capabilities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-slate-200 dark:border-slate-800 pb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-5">
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {skill.name}
                      </span>
                      <span className="text-sm font-medium text-slate-500 dark:text-slate-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + (sIndex * 0.1) }}
                        className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
