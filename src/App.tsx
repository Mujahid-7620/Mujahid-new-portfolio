import { ThemeProvider } from "./components/ThemeProvider";
import { ParticleBackground } from "./components/ParticleBackground";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Achievements } from "./components/Achievements";
import { GithubSection } from "./components/Github";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme-v1">
      <div className="relative min-h-screen bg-transparent selection:bg-indigo-500/30">
        <ParticleBackground />
        
        <Navbar />
        
        <main className="flex flex-col relative z-10 w-full overflow-hidden">
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Achievements />
          <GithubSection />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  );
}
