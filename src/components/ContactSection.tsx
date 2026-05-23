import React, { useState, useEffect } from "react";
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Twitter, 
  Download, 
  Send, 
  History, 
  CheckCircle,
  FileSpreadsheet
} from "lucide-react";
import { STUDENT_PROFILE } from "../data";
import { ContactMessage } from "../types";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentMessages, setSentMessages] = useState<ContactMessage[]>([]);
  const [success, setSuccess] = useState(false);

  // Load message logs from localStorage for persistence review
  useEffect(() => {
    const saved = localStorage.getItem("ronald_portfolio_msgs");
    if (saved) {
      try {
        setSentMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local portfolio messages.", e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please populate the obligatory Name, Email, and Message boxes.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const newMsg: ContactMessage = {
        id: `msg-${Date.now()}`,
        name,
        email,
        subject: subject || "No Subject Specified",
        message,
        timestamp: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        })
      };

      const updated = [newMsg, ...sentMessages];
      setSentMessages(updated);
      localStorage.setItem("ronald_portfolio_msgs", JSON.stringify(updated));
      
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setIsSubmitting(false);
      setSuccess(true);

      // Dismiss successes after delay
      setTimeout(() => setSuccess(false), 5000);
    }, 1200);
  };

  const clearMessages = () => {
    setSentMessages([]);
    localStorage.removeItem("ronald_portfolio_msgs");
  };

  return (
    <section id="contact" className="py-24 px-6 bg-[#0a0a0a] border-t border-gold-500/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Title Block */}
        <div className="border-b border-white/5 pb-8 mb-16">
          <span className="text-gold-400 uppercase tracking-widest text-xs font-bold block mb-2">Get In Touch</span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white animate-fade-in">
            Contact & Connections
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Block (col-span-5): Socials & Credentials */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <a
                href={`mailto:${STUDENT_PROFILE.email}`}
                className="flex items-center gap-4 p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-gold-500/20 hover:bg-gold-500/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/20 group-hover:bg-gold-500/25 transition-all">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">Primary Email Support</span>
                  <span className="text-sm md:text-base text-white group-hover:text-gold-300 transition-colors font-mono select-all">
                    {STUDENT_PROFILE.email}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${STUDENT_PROFILE.phone}`}
                className="flex items-center gap-4 p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-gold-500/20 hover:bg-gold-500/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-gold-500/10 text-gold-400 border border-gold-500/20 group-hover:bg-gold-500/25 transition-all">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">Direct Mobile Call</span>
                  <span className="text-sm md:text-base text-white group-hover:text-gold-300 transition-colors font-mono select-all">
                    {STUDENT_PROFILE.phone}
                  </span>
                </div>
              </a>
            </div>

            {/* Social profiles row */}
            <div>
              <h3 className="font-serif text-lg font-bold text-white mb-4">Professional Ecosystem</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={STUDENT_PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded bg-white/5 hover:bg-[#0a66c2]/10 border border-white/5 hover:border-[#0a66c2]/30 text-gray-300 hover:text-[#0a66c2] transition-all font-bold text-xs uppercase tracking-wider"
                >
                  <Linkedin size={14} />
                  LinkedIn
                </a>
                <a
                  href={STUDENT_PROFILE.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/30 text-gray-300 hover:text-white transition-all font-bold text-xs uppercase tracking-wider"
                >
                  <Github size={14} />
                  GitHub
                </a>
                <a
                  href={STUDENT_PROFILE.socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded bg-white/5 hover:bg-[#1da1f2]/10 border border-white/5 hover:border-[#1da1f2]/30 text-gray-300 hover:text-[#1da1f2] transition-all font-bold text-xs uppercase tracking-wider"
                >
                  <Twitter size={14} />
                  Twitter
                </a>
              </div>
            </div>

            {/* Resume CV Download Widget */}
            <div className="p-6 rounded-3xl bg-gold-500/5 border border-gold-500/20 relative group">
              <h3 className="font-serif text-lg font-bold text-white mb-2">Need a Physical Copy?</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-5">
                Download Chemonges Ronald's comprehensive single-page CV resume optimized for standard printer formats and ATS scanners under standard guidelines.
              </p>
              
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Triggering standardized CV Download... \n(In a Production setup, this triggers the direct download of 'Chemonges_Ronald_Academic_CV.pdf' from assets!)");
                }}
                className="inline-flex w-full items-center justify-center gap-2 px-4 py-3 bg-[#C5A059] hover:bg-[#aa8543] text-black font-extrabold text-xs uppercase tracking-widest rounded-3xl transition-all active:scale-95"
              >
                <Download size={14} />
                Download PDF Resume (160 KB)
              </a>
            </div>

            {/* Embedded Google Form Placeholders (Standard Iframe Requirement) */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <FileSpreadsheet size={16} className="text-[#C5A059]" />
                <h3 className="font-serif text-base font-bold text-white">Academic Survey</h3>
              </div>
              <p className="text-xs text-gray-500 mb-3 leading-normal">
                Alternatively, submit structural academic placement coordinates inside our integrated external Google Form questionnaire loop.
              </p>
              <div className="relative w-full h-44 rounded-3xl overflow-hidden border border-white/5 bg-white/5">
                {/* Visual placeholder mock representing embedded iframe cleanly */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-black/80">
                  <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono mb-2">[SECURE IFRAME CONTEXT]</span>
                  <p className="text-xs text-gold-300 font-semibold mb-3">Survey Form: Academic Collaboration Hub</p>
                  <button 
                    onClick={() => alert("Redirecting to Google Forms Survey Portal...")}
                    className="px-4 py-2 bg-white/5 border border-white/10 hover:border-gold-500 text-gray-200 text-[10px] font-bold uppercase tracking-wider rounded-3xl transition"
                  >
                    Load External Form in Dynamic Window
                  </button>
                </div>
                <iframe
                  title="Google Form Interface"
                  src="about:blank"
                  className="w-full h-full opacity-0 pointer-events-none"
                />
              </div>
            </div>

          </div>

          {/* Right Block (col-span-7): Custom Interactive Messaging Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 md:p-8 rounded-2xl bg-white/5 border border-white/5 shadow-xl">
              <h3 className="font-serif text-xl md:text-2xl font-bold text-white mb-1">
                Direct Communication Portal
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                Send a real-time message below. Submissions are instantly handled and locally logged!
              </p>

              {success && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-400 text-xs md:text-sm flex items-center gap-2.5 mb-6 animate-pulse">
                  <CheckCircle size={16} />
                  <span>Your profile dispatch query was successfully compiled and stored in Ronald's Sandbox logs!</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="name" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400">
                      Your Name <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Jane Smith"
                      className="w-full bg-[#111111] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition"
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="email" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400">
                      Your Email <span className="text-gold-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. placement@university.edu"
                      className="w-full bg-[#111111] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="subject" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Placement opportunity evaluation"
                    className="w-full bg-[#111111] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="message" className="block text-[10px] font-mono uppercase tracking-widest text-gray-400">
                    Detailed Message <span className="text-gold-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe collaboration terms or evaluations..."
                    className="w-full bg-[#111111] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-gold-500 transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 disabled:from-gold-800 disabled:to-gold-900 text-black font-extrabold uppercase tracking-widest text-xs rounded-3xl transition-all duration-300 shadow-md hover:shadow-gold-500/10 active:scale-95 cursor-pointer"
                >
                  <Send size={14} />
                  {isSubmitting ? "Transmitting..." : "Send Secure Message"}
                </button>
              </form>
            </div>

            {/* Local Storage Sent message tracking sandbox logs */}
            {sentMessages.length > 0 && (
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 shadow-lg animate-fade-in-up">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-gold-400 font-mono text-xs">
                    <History size={14} />
                    <span>YOUR TRANSMISSION REGISTRY ({sentMessages.length})</span>
                  </div>
                  <button
                    onClick={clearMessages}
                    className="text-[10px] text-gray-500 hover:text-red-400 transition uppercase font-mono"
                  >
                    Clear Registry
                  </button>
                </div>

                <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
                  {sentMessages.map((msg) => (
                    <div key={msg.id} className="p-5 rounded-3xl bg-[#0e0e0e] border border-white/5 space-y-1 font-sans text-xs">
                      <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                        <span>{msg.timestamp}</span>
                        <span className="text-emerald-500 tracking-wider">● LOGGED LOCALLY</span>
                      </div>
                      <p className="font-bold text-white text-sm">{msg.subject}</p>
                      <p className="text-gold-400 text-[11px] font-semibold">{msg.name} ({msg.email})</p>
                      <p className="text-gray-400 italic leading-relaxed pt-1.5 border-t border-white/5 mt-1.5 pl-2 border-l-2 border-gold-500/20">
                        "{msg.message}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
