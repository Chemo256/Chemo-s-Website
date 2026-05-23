import { ArrowDown, Mail, Github, Linkedin, Sparkles, BookOpen, GraduationCap } from "lucide-react";
import { STUDENT_PROFILE } from "../data";

interface HomeSectionProps {
  onScrollToContact: () => void;
  onScrollToProjects: () => void;
}

export default function HomeSection({ onScrollToContact, onScrollToProjects }: HomeSectionProps) {
  // Stats summary for desktop bento layout highlights
  const statusHighlights = [
    { label: "Current GPA", value: "4.82 / 5.0", desc: "First Class Honors track", icon: GraduationCap },
    { label: "Active Research", value: "EdgeSync Mesh", desc: "Peer gossiping systems", icon: BookOpen },
    { label: "Work Philosophy", value: "Offline-First", desc: "Low-overhead, zero-waste", icon: Sparkles },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 md:pt-32 pb-16 px-6 overflow-hidden bg-gradient-to-b from-[#0e0e0e] via-[#0a0a0a] to-[#0f0f0f]"
    >
      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gold-400-[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Visual Identity Left-Pane (Circular Portrait) */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
          <div className="relative group">
            {/* Outer golden breathing ring */}
            <div className="absolute -inset-2.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-700 rounded-full opacity-60 group-hover:opacity-100 blur-md transition duration-500 animate-pulse" />
            
            {/* Inner golden border border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full" />
            
            {/* Portrait Image frame */}
            <div className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden bg-[#121212] border-4 border-[#0a0a0a]">
              <img
                src={STUDENT_PROFILE.profilePhoto}
                alt={STUDENT_PROFILE.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Micro pill status */}
            <div className="absolute bottom-1 right-1 bg-[#10b981] border-2 border-[#0a0a0a] text-black font-bold text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-lg shadow-black/50">
              Active Placement
            </div>
          </div>

          <div className="mt-8 flex gap-4 items-center justify-center">
            <a
              href={STUDENT_PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-2.5 bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-gray-300 hover:text-gold-400 rounded-full transition-all duration-300"
              title="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={STUDENT_PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 sm:p-2.5 bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-gray-300 hover:text-gold-400 rounded-full transition-all duration-300"
              title="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${STUDENT_PROFILE.email}`}
              className="p-2 sm:p-2.5 bg-white/5 border border-white/10 hover:border-gold-500/50 hover:bg-gold-500/10 text-gray-300 hover:text-gold-400 rounded-full transition-all duration-300"
              title="Email Contact"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Introduction Text Right-Pane */}
        <div className="lg:col-span-8 flex flex-col justify-center text-left">
          {/* Welcome Tag */}
          <div className="inline-flex items-center gap-1.5 self-start bg-gold-500/10 border border-gold-500/20 text-gold-400 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-6">
            <Sparkles size={12} />
            University Scholar & Developer
          </div>

          {/* Core Headings */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-tight">
            Greetings. I am <br />
            <span className="bg-gradient-to-r from-gold-500 via-gold-300 to-gold-600 bg-clip-text text-transparent text-glow">
              {STUDENT_PROFILE.name}
            </span>
          </h1>

          <p className="font-serif text-lg sm:text-xl text-gold-400 italic mb-6 tracking-wide">
            {STUDENT_PROFILE.title}
          </p>

          {/* Description statement (3-4 sentences about goals & values) */}
          <p className="text-gray-350 text-base sm:text-lg leading-relaxed mb-8 max-w-3xl">
            {STUDENT_PROFILE.statement}
          </p>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-12">
            <button
              onClick={onScrollToContact}
              className="px-6 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-black font-extrabold uppercase tracking-widest text-xs sm:text-sm rounded-3xl transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/20 active:scale-95"
            >
              Contact Chemonges
            </button>
            <button
              onClick={onScrollToProjects}
              className="px-6 py-3.5 bg-white/5 border border-white/10 hover:border-gold-500 hover:bg-gold-500/5 text-white font-extrabold uppercase tracking-widest text-xs sm:text-sm rounded-3xl transition-all duration-300 active:scale-95"
            >
              View Research Work
            </button>
          </div>

          {/* Metric Highlights (Bento Chips) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 xl:gap-6 pt-6 border-t border-white/5">
            {statusHighlights.map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={index}
                  className="p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-gold-500/20 hover:bg-[#C5A059]/5 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-2.5 mb-1 text-gold-400">
                    <IconComp size={16} className="group-hover:scale-110 transition-transform text-gold-500" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-white font-semibold text-lg">{item.value}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Down arrow marker */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center">
        <span className="text-[10px] text-gray-500 uppercase tracking-widest mb-1.5">Scroll Down</span>
        <ArrowDown size={14} className="text-gold-500" />
      </div>
    </section>
  );
}
