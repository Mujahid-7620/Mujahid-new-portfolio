import { motion } from "motion/react";
import { Award, Star, CheckCircle } from "lucide-react";

export const Achievements = () => {
    const list = [
        "First-Class Computer Science Engineer graduate.",
        "Completed 3+ professional industry internships focusing on full-stack web and backend delivery.",
        "Architected and deployed production-ready AI applications integrating Google's Gemini SDK.",
        "Delivered a real-world client corporate web portal for Skywood Furniture Pvt Ltd organically.",
        "Contributed to empowering community education via structured Mathematics and Programming tutoring.",
        "Gained corporate exposure and technical readiness distinction through the Accenture Go For Gold program."
    ];

    return (
        <section id="achievements" className="py-24 relative overflow-hidden bg-indigo-600 dark:bg-indigo-900/20">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <div className="container mx-auto px-6 lg:px-12 max-w-5xl relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                        Key <span className="text-indigo-200">Achievements</span>
                    </h2>
                    <div className="w-24 h-1 bg-white/30 mx-auto rounded-full mb-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {list.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.4 }}
                            className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl hover:bg-white/20 transition-colors"
                        >
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 text-white">
                                {index % 2 === 0 ? <Award className="w-6 h-6" /> : <Star className="w-6 h-6" />}
                            </div>
                            <p className="text-indigo-50 font-medium leading-relaxed">
                                {item}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
            
            {/* Divider shape */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[50px]">
                    <path d="M1200 120L0 16.48 0 0 1200 0 1200 120z" className="fill-slate-50 dark:fill-[#09090b] rotate-180 origin-center"></path>
                </svg>
            </div>
        </section>
    );
};
