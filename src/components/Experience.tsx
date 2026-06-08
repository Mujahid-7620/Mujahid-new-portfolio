import { motion } from "motion/react";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Soham Global Pvt Ltd",
    role: "Software Engineering Intern",
    type: "Paid Internship",
    duration: "2024",
    highlights: [
      "Worked on real-world software development tasks",
      "Collaborated tightly with senior engineers in a fast-paced team environment",
      "Gained robust backend development exposure using Spring Boot and Java"
    ]
  },
  {
    company: "CodeElevate",
    role: "Web Development Intern",
    duration: "2023",
    highlights: [
      "Developed responsive modern website interfaces",
      "Integrated frontend components with robust backend APIs",
      "Acquired practical project experience delivering full-stack features"
    ]
  },
  {
    company: "Accenture",
    role: "Technology Trainee (Go For Gold Program)",
    duration: "2023",
    highlights: [
      "Enhanced industry readiness through intensive technology bootcamps",
      "Developed advanced problem-solving techniques and algorithmic thinking",
      "Cultivated corporate communication and professional skill development"
    ]
  },
  {
    company: "Khan Academy",
    role: "Programming & Mathematics Instructor",
    type: "Teaching Experience",
    duration: "2022 - 2023",
    highlights: [
      "Taught core Programming Concepts to eager learners",
      "Provided foundational Mathematics Training",
      "Mentored students to achieve conceptual clarity and practical application"
    ]
  },
  {
    company: "Eros Furniture Pvt Ltd",
    role: "Back Office Executive",
    duration: "2 Months",
    highlights: [
      "Utilized Tally ERP and SAP Basics for financial tracking",
      "Managed incident resolution using ServiceNow and Jira",
      "Handled corporate documentation and structured business operations"
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-zinc-950/50">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full mb-6"></div>
        </motion.div>

        <div className="relative border-l-2 border-indigo-200 dark:border-indigo-900/50 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 space-y-12 pb-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative group">
              <div className="hidden md:block absolute left-1/2 -translate-x-[50%] -translate-y-4 top-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-50 dark:border-zinc-950 z-10 group-hover:scale-150 transition-transform duration-300"></div>
              
              <div className="md:hidden absolute -left-[21px] top-6 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-50 dark:border-zinc-950 z-10 group-hover:scale-150 transition-transform duration-300"></div>

              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="md:w-1/2 px-6 lg:px-12">
                  <div className="glass-card p-6 md:p-8 hover:-translate-y-1 transition-transform duration-300 shadow-xl shadow-indigo-900/5">
                    <div className="flex flex-col gap-2 mb-4">
                      {exp.type && (
                        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          {exp.type}
                        </span>
                      )}
                      <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                        {actRoleName(exp.role)}
                      </h3>
                      <div className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-4">
                        <span className="flex items-center gap-1"><Briefcase className="w-4 h-4"/> {exp.company}</span>
                        {exp.duration && <span className="flex items-center gap-1"><Calendar className="w-4 h-4"/> {exp.duration}</span>}
                      </div>
                    </div>
                    
                    <ul className="space-y-2 mt-4">
                      {exp.highlights.map((highlight, hIndex) => (
                        <li key={hIndex} className="text-slate-600 dark:text-slate-400 flex items-start gap-2">
                          <span className="text-indigo-500 mt-1.5 shadow-sm">•</span>
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper inside component to avoid unused variable warnings if any
function actRoleName(text:string){
    return text;
}
