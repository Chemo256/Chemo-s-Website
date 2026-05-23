import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomeSection from "./components/HomeSection";
import CVSection from "./components/CVSection";
import ProjectsSection from "./components/ProjectsSection";
import ContactSection from "./components/ContactSection";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  // Multi-section scroll intersection tracking to auto-highlight sticky Navbar links
  useEffect(() => {
    const sections = ["home", "cv", "projects", "contact"];
    const observers = sections.map((secId) => {
      const el = document.getElementById(secId);
      if (!el) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(secId);
            }
          });
        },
        {
          rootMargin: "-20% 0px -60% 0px", // Focus offset trigger window
        }
      );

      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleScrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-gray-200 flex flex-col selection:bg-gold-500 selection:text-black">
      {/* Sticky Modular Navigation */}
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <main className="flex-grow">
        {/* Page 1: Home */}
        <HomeSection 
          onScrollToContact={() => handleScrollToSection("contact")} 
          onScrollToProjects={() => handleScrollToSection("projects")} 
        />

        {/* Page 2: Curriculum Vitae */}
        <CVSection />

        {/* Page 3: Projects Portfolio */}
        <ProjectsSection />

        {/* Page 4: Contact Form Grid */}
        <ContactSection />
      </main>

      {/* Structured Footer */}
      <footer className="py-12 bg-[#080b13] border-t border-white/5 text-center text-xs text-gray-500 font-mono tracking-wider">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Chemonges Ronald • Computer Science Portfolio.</p>
          <div className="flex gap-6 text-gray-600">
            <span>Built with React + Vite</span>
            <span>Structured Design</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
