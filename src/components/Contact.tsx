import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, Github, Linkedin, ArrowUp } from "lucide-react";

export const Contact = () => {
    return (
        <section id="contact" className="pt-24 relative overflow-hidden bg-slate-50 dark:bg-zinc-950/50">
            <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full mb-6"></div>
                    <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                        I'm currently available for full-time opportunities or exciting project collaborations. Reach out to discuss how my backend and AI skills can elevate your tech team.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
                    {/* Contact Info */}
                    <div className="lg:col-span-5 space-y-8">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-8"
                        >
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Contact Information</h3>
                            
                            <div className="space-y-6">
                                <a href="tel:+917620449472" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex justify-center items-center group-hover:scale-110 transition-transform">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Phone</p>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">+91 7620449472</p>
                                    </div>
                                </a>
                                
                                <a href="mailto:skmujahid7620@gmail.com" className="flex items-center gap-4 group">
                                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex justify-center items-center group-hover:scale-110 transition-transform">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Email</p>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200 break-all">skmujahid7620@gmail.com</p>
                                    </div>
                                </a>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex justify-center items-center">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">Balapur, Akola, Maharashtra</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-8"
                        >
                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                                        <input 
                                            type="text" 
                                            id="name" 
                                            placeholder="John Doe"
                                            className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-900 dark:text-white"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                                        <input 
                                            type="email" 
                                            id="email" 
                                            placeholder="john@example.com"
                                            className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-900 dark:text-white"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                                    <input 
                                        type="text" 
                                        id="subject" 
                                        placeholder="Project Inquiry"
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-900 dark:text-white"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                                    <textarea 
                                        id="message" 
                                        rows={5}
                                        placeholder="How can we help you?"
                                        className="w-full px-4 py-3 rounded-lg bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none text-slate-900 dark:text-white"
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full py-4 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-600/20">
                                    Send Message <Send className="w-5 h-5" />
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-slate-200 dark:border-slate-800 py-12 relative bg-white dark:bg-zinc-950">
                <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center md:items-start tracking-tighter">
                        <span className="text-2xl font-bold">
                            <span className="text-gradient">SM</span>ujahid
                        </span>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">© {new Date().getFullYear()} Shaikh Mujahid. All Rights Reserved.</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <a href="https://github.com/Mujahid-7620" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="https://www.linkedin.com/in/shaikh-mujahid-433659318" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400">
                            <Linkedin className="w-5 h-5" />
                        </a>
                    </div>
                </div>

                {/* Back to top absolute */}
                <a href="#home" className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-xl hover:-translate-y-2 transition-transform">
                    <ArrowUp className="w-6 h-6" />
                </a>
            </footer>
        </section>
    );
};
