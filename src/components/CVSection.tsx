import { useState } from "react";
import { 
  Briefcase, 
  GraduationCap, 
  Check, 
  Award, 
  Users, 
  ChevronRight, 
  SlidersHorizontal, 
  Eye, 
  Mail, 
  Phone, 
  ExternalLink 
} from "lucide-react";
import { 
  EDUCATION_DATA, 
  SKILLS_DATA, 
  WORK_DATA, 
  CERTIFICATIONS_DATA, 
  REFEREES_DATA 
} from "../data";

export default function CVSection() {
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<"All" | "Technical" | "Languages & Tools" | "Soft Skills">("All");
  const [isCompactView, setIsCompactView] = useState(false);
  const [revealedReferrals, setRevealedReferrals] = useState<Record<string, boolean>>({});

  const filteredSkills = SKILLS_DATA.filter(skill => {
    if (selectedSkillCategory === "All") return true;
    return skill.category === selectedSkillCategory;
  });

  const toggleRefereeInfo = (id: string) => {
    setRevealedReferrals(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="cv" className="py-24 px-6 bg-[#0a0a0a] border-y border-gold-500/5 relative">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gold-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* CV Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/5 pb-8 mb-16 gap-6">
          <div>
            <span className="text-gold-400 uppercase tracking-widest text-xs font-bold block mb-2">Academic & Career Profile</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
              Curriculum Vitae
            </h2>
          </div>
          
          {/* Timeline View Toggler */}
          <button
            onClick={() => setIsCompactView(!isCompactView)}
            className="flex items-center gap-2 px-6 py-2.5 bg-white/5 border border-white/10 hover:border-gold-500 text-gray-300 hover:text-white rounded-3xl text-xs uppercase tracking-widest font-bold transition-all duration-300"
          >
            <SlidersHorizontal size={14} className="text-gold-500" />
            {isCompactView ? "Show Timeline" : "Compact List View"}
          </button>
        </div>

        {/* Outer CV Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Block (col-span-8): Professional History */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Work Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059]">
                  <Briefcase size={20} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Work Experience</h3>
              </div>

              {isCompactView ? (
                // Compact style
                <div className="space-y-4">
                  {WORK_DATA.map((work) => (
                    <div key={work.id} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-gold-500/20 transition-all">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-serif text-lg font-bold text-white">{work.role}</h4>
                          <p className="text-gold-400 text-sm font-medium">{work.company}</p>
                        </div>
                        <span className="text-xs text-gray-500 bg-white/5 px-2.5 py-1 rounded-3xl">{work.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Timeline Layout style
                <div className="relative border-l border-gold-500/20 pl-6 sm:pl-8 ml-3 space-y-12">
                  {WORK_DATA.map((work) => (
                    <div key={work.id} className="relative group">
                      {/* Circle node on timeline */}
                      <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-gold-500 border-4 border-[#0a0a0a] group-hover:scale-125 transition-transform duration-300" />
                      
                      {/* Timeline Card */}
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/5 group-hover:border-gold-500/20 hover:bg-gold-500/5 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div>
                            <h4 className="font-serif text-lg md:text-xl font-bold text-white group-hover:text-gold-300 transition-colors">
                              {work.role}
                            </h4>
                            <p className="text-gold-400 font-medium text-sm">
                              {work.company}
                            </p>
                          </div>
                          <div className="text-right sm:text-right text-xs text-gray-500">
                            <span className="block font-semibold bg-white/10 px-3 py-1.5 rounded-3xl inline-block">
                              {work.period}
                            </span>
                            <span className="block mt-1">{work.location}</span>
                          </div>
                        </div>

                        {/* Bullets */}
                        <ul className="space-y-2.5 text-gray-300 text-sm md:text-base">
                          {work.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-gold-500" />
                              <span className="leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Education Background */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/20 text-[#C5A059]">
                  <GraduationCap size={20} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white">Education</h3>
              </div>

              {isCompactView ? (
                <div className="space-y-4">
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-gold-500/20 transition-all">
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <h4 className="font-serif text-base md:text-lg font-bold text-white">{edu.degree}</h4>
                          <p className="text-gold-400 text-sm font-medium">{edu.institution} • <span className="text-gray-400">{edu.grade}</span></p>
                        </div>
                        <span className="text-xs text-gray-500 bg-white/5 px-2.5 py-1 rounded-3xl">{edu.period}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="relative border-l border-gold-500/20 pl-6 sm:pl-8 ml-3 space-y-12">
                  {EDUCATION_DATA.map((edu) => (
                    <div key={edu.id} className="relative group">
                      {/* Timeline circle */}
                      <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#C5A059] border-4 border-[#0a0a0a] group-hover:scale-125 transition-transform duration-300" />
                      
                      {/* Timeline Card */}
                      <div className="p-6 rounded-3xl bg-white/5 border border-white/5 group-hover:border-gold-400/20 hover:bg-[#C5A059]/5 transition-all duration-300">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <div>
                            <h4 className="font-serif text-lg md:text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                              {edu.degree}
                            </h4>
                            <p className="text-gold-400 font-medium text-sm">
                              {edu.institution}
                            </p>
                          </div>
                          <div className="text-right sm:text-right text-xs text-gray-400">
                            <span className="block font-bold text-gold-300 bg-gold-500/10 border border-gold-500/20 px-3 py-1.5 rounded-3xl inline-block">
                              {edu.period}
                            </span>
                            <span className="block mt-1">{edu.location}</span>
                          </div>
                        </div>

                        <p className="text-sm font-semibold text-white mb-2">{edu.grade}</p>
                        <ul className="space-y-2 text-gray-300 text-sm">
                          {edu.achievements.map((ach, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <Check size={14} className="text-gold-500 shrink-0 mt-1" />
                              <span className="leading-relaxed">{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Block (col-span-4): Skills & Credentials */}
          <div className="lg:col-span-4 space-y-16">
            
            {/* Skills Dashboard Section */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <SlidersHorizontal size={20} className="text-[#C5A059]" />
                <h3 className="font-serif text-2xl font-bold text-white">Skills Inventory</h3>
              </div>

              {/* Category Filters */}
              <div className="flex flex-wrap gap-2 mb-6">
                {(["All", "Technical", "Languages & Tools", "Soft Skills"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedSkillCategory(cat)}
                    className={`px-3 py-1.5 rounded-3xl text-xs uppercase tracking-wider font-bold border transition-all duration-200 ${
                      selectedSkillCategory === cat
                        ? "bg-[#C5A059] text-black border-[#C5A059]"
                        : "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Skills Progress list */}
              <div className="space-y-5">
                {filteredSkills.map((skill, index) => (
                  <div key={index} className="space-y-1.5 group">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-200 group-hover:text-gold-400 transition-colors uppercase tracking-wider text-[11px]">
                        {skill.name}
                      </span>
                      <span className="font-mono text-gold-500 font-bold">{skill.level}%</span>
                    </div>
                    {/* Progress tracking line */}
                    <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Block */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Award size={20} className="text-[#C5A059]" />
                <h3 className="font-serif text-2xl font-bold text-white">Certifications</h3>
              </div>

              <div className="space-y-4">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-5 rounded-3xl border border-white/5 bg-white/5 hover:border-gold-500/20 hover:bg-[#C5A059]/5 transition-all duration-300 flex items-start gap-3 group"
                  >
                    <div className="p-2.5 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/10 text-[#C5A059]">
                      <Award size={16} />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm text-white group-hover:text-gold-400 leading-snug">
                        {cert.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 font-mono">
                        {cert.issuer} • {cert.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Referees Block */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Users size={20} className="text-[#C5A059]" />
                <h3 className="font-serif text-2xl font-bold text-white">Academic Referees</h3>
              </div>

              <div className="space-y-4">
                {REFEREES_DATA.map((ref) => {
                  const isRevealed = !!revealedReferrals[ref.id];
                  return (
                    <div
                      key={ref.id}
                      className="p-5 rounded-3xl border border-white/5 bg-white/5 hover:border-gold-500/20 transition-all duration-300"
                    >
                      <h4 className="font-serif text-base font-bold text-white">
                        {ref.name}
                      </h4>
                      <p className="text-xs text-[#C5A059] font-medium">
                        {ref.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 leading-snug">
                        {ref.organization}
                      </p>

                      <div className="mt-4 pt-4 border-t border-white/5">
                        {isRevealed ? (
                          <div className="space-y-2 text-xs text-gray-305 font-mono animate-fade-in">
                            <a
                              href={`mailto:${ref.email}`}
                              className="flex items-center gap-2 hover:text-[#C5A059] transition-colors"
                            >
                              <Mail size={12} className="text-[#C5A059]" />
                              {ref.email}
                            </a>
                            <a
                              href={`tel:${ref.phone}`}
                              className="flex items-center gap-2 hover:text-[#C5A059] transition-colors"
                            >
                              <Phone size={12} className="text-[#C5A059]" />
                              {ref.phone}
                            </a>
                          </div>
                        ) : (
                          <button
                            onClick={() => toggleRefereeInfo(ref.id)}
                            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-gold-500/10 border border-gold-500/10 hover:border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-wider rounded-3xl transition-all duration-200 cursor-pointer"
                          >
                            <Eye size={12} />
                            Reveal Contacts
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
