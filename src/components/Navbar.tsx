import { useState, useEffect } from "react";
import { Menu, X, Terminal, ArrowRight } from "lucide-react";
import { STUDENT_PROFILE } from "../data";

interface NavbarProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "cv", label: "Curriculum Vitae" },
    { id: "projects", label: "Projects & Research" },
    { id: "contact", label: "Contact & Connections" },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/90 border-b border-gold-500/10 backdrop-blur-md py-4 shadow-lg shadow-black/30"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo/Core Branding */}
        <button
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-2.5 font-serif text-lg md:text-xl font-bold tracking-tight text-white hover:text-gold-400 transition-colors"
        >
          <div className="p-1.5 rounded-lg bg-gold-500/10 border border-gold-500/20 text-gold-400 group-hover:bg-gold-500/25 group-hover:border-gold-500/40 transition-all duration-300">
            <Terminal size={18} />
          </div>
          <span className="bg-gradient-to-r from-white via-gold-200 to-gold-400 bg-clip-text text-transparent">
            {STUDENT_PROFILE.name}
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-sm tracking-wide font-medium transition-all py-1.5 px-1 ${
                    activeSection === item.id
                      ? "text-gold-400 font-semibold"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gold-500 to-gold-300 rounded-full" />
                  )}
                </button>
              </li>
            ))}
          </ul>
          
          <button
            onClick={() => handleNavClick("contact")}
            className="flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest font-bold border border-gold-500/30 text-gold-400 rounded hover:bg-gold-500/10 active:scale-95 transition-all duration-200"
          >
            Hire Candidate
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white focus:outline-none p-1.5"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0a0a0a] border-b border-gold-500/20 shadow-xl py-6 px-6 flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-200">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left text-base font-medium py-2 rounded transition-all flex items-center justify-between ${
                    activeSection === item.id
                      ? "text-gold-400 pl-2 border-l-2 border-gold-500 bg-gold-500/5 font-semibold"
                      : "text-gray-300 hover:text-white hover:pl-2"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleNavClick("contact")}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm tracking-widest uppercase font-bold bg-gold-500 text-black hover:bg-gold-400 rounded transition"
          >
            Hire Candidate
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </nav>
  );
}
