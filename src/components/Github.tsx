import { motion } from "motion/react";
import { Github, GitPullRequest, GitCommit, GitMerge } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export const GithubSection = () => {
    const { theme } = useTheme();
    const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    
    // Using github-readme-stats URLs dynamically based on theme state
    const username = "Mujahid-7620";
    const bgTheme = isDark ? "rdark" : "default";
    const graphTheme = isDark ? "react-dark" : "react";

    return (
        <section id="github" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 flex flex-col items-center"
                >
                    <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full mb-4 inline-block">
                        <Github className="w-10 h-10 text-slate-900 dark:text-white" />
                    </div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
                        GitHub <span className="text-gradient">Activity</span>
                    </h2>
                    <div className="w-24 h-1 bg-indigo-500 mx-auto rounded-full mb-6"></div>
                    <a 
                      href={`https://github.com/${username}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block font-mono text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                        @{username}
                    </a>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-6 border border-slate-200 dark:border-slate-800 w-full overflow-hidden flex items-center justify-center"
                    >
                        <img 
                            src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${bgTheme}&hide_border=true&bg_color=00000000`} 
                            alt="GitHub Stats" 
                            className="w-full max-w-[450px]"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-card p-6 border border-slate-200 dark:border-slate-800 w-full overflow-hidden flex items-center justify-center"
                    >
                        <img 
                            src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${bgTheme}&hide_border=true&bg_color=00000000`} 
                            alt="Top Languages" 
                            className="w-full max-w-[400px]"
                        />
                    </motion.div>
                </div>
                
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-8 glass-card p-4 border border-slate-200 dark:border-slate-800 w-full overflow-hidden overflow-x-auto flex items-center justify-center"
                >
                    <img 
                        src={`https://github-readme-activity-graph.vercel.app/graph?username=${username}&bg_color=transparent&hide_border=true&theme=${graphTheme}`} 
                        alt="GitHub Activity Graph" 
                        className="min-w-[800px] w-full"
                    />
                </motion.div>
            </div>
        </section>
    );
};
