import { useState } from "react";
import { 
  FolderGit2, 
  Github, 
  Eye, 
  Terminal, 
  Sparkles, 
  Compass, 
  ScrollText,
  Clock,
  ArrowRight
} from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { ProjectItem } from "../types";

export default function ProjectsSection() {
  const [filter, setFilter] = useState<"All" | "Academic" | "Personal" | "Research">("All");
  const [activeSimulatorProject, setActiveSimulatorProject] = useState<string | null>(null);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    if (filter === "All") return true;
    return proj.category === filter;
  });

  // Generates unique interactive simulations for each Computer Science project
  const triggerSimulation = (projectId: string) => {
    setIsSimulating(true);
    setSimulationLogs(["Initializing computation thread...", "Connecting dynamic local sockets..."]);
    setActiveSimulatorProject(projectId);

    if (projectId === "proj-1") { // AgriEye
      const logs = [
        "🧬 Loading TensorFlow inference model (Inception-V4 tiny payload)...",
        "📂 Reading leaf image tensor matrices (resolution 224x224)...",
        "⚙️ Executing local pipeline calculations (Convolution & Pooling)...",
        "✅ Classification results computed locally in 340ms!",
        "📊 Cassava Mosaic Disease identified with 98.4% confirmation confidence.",
        "💡 Action guide cached: Use dynamic copper-based crop sprayers immediately."
      ];
      simulateLogging(logs);
    } else if (projectId === "proj-2") { // MatatuExpress
      const logs = [
        "📡 Opening local Wi-Fi terminals (Mesh Host Discovery)...",
        "🔄 Reading vector clock deltas between node-3 and local router...",
        "🧩 Merging remote conflict-free logs (CRDT State Union completed)...",
        "⚡ Peer replication completed: 18 parcel dispatches synchronized.",
        "📊 No synchronization conflicts found. Mesh convergence = 100%."
      ];
      simulateLogging(logs);
    } else if (projectId === "proj-3") { // EdgeSync
      const logs = [
        "🧪 Synthesizing random low-speed mobile cellular latency (RTT = 1240ms)...",
        "⏳ Reducing sync schedule windows to prevent packet-flooding costs...",
        "🧮 Compiling atomic binary state deltas with Protobuf schemas...",
        "📈 State packet size reduced from 420kb payload down to 14.2kb delta!",
        "🏆 Delta reconcile complete with 96.6% client cellular bill savings!"
      ];
      simulateLogging(logs);
    }
  };

  const simulateLogging = (logs: string[]) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < logs.length) {
        setSimulationLogs(prev => [...prev, logs[index]]);
        index++;
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 700);
  };

  return (
    <section id="projects" className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold-400/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/5 pb-8 mb-12 gap-6">
          <div>
            <span className="text-gold-400 uppercase tracking-widest text-xs font-bold block mb-2">Technical Showcase</span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">
              Projects & Innovation
            </h2>
          </div>

          {/* Filter Categories */}
          <div className="flex flex-wrap gap-2.5">
            {(["All", "Academic", "Personal", "Research"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setActiveSimulatorProject(null); // Clear simulator
                }}
                className={`px-5 py-2 rounded-3xl text-xs uppercase tracking-widest font-bold border transition-all duration-300 ${
                  filter === cat
                    ? "bg-gradient-to-r from-gold-500 to-gold-600 border-gold-500 text-black shadow-lg shadow-gold-500/10"
                    : "bg-[#0f0f0f] border-white/5 text-gray-400 hover:text-white hover:border-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              className="flex flex-col justify-between rounded-3xl bg-white/5 border border-white/5 p-6 hover:border-[#C5A059]/40 hover:bg-[#C5A059]/5 transition-all duration-300 group hover:-translate-y-1 shadow-md shadow-black/10"
            >
              <div>
                {/* Card Title Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2.5 py-1 rounded-3xl text-[10px] sm:text-xs font-bold uppercase tracking-widest border ${
                    proj.category === "Research"
                      ? "bg-purple-500/10 border-purple-500/20 text-purple-400"
                      : proj.category === "Personal" 
                      ? "bg-blue-500/10 border-blue-500/20 text-blue-400"
                      : "bg-[#C5A059]/10 border-[#C5A059]/20 text-[#C5A059]"
                  }`}>
                    {proj.category}
                  </span>
                  
                  {proj.category === "Research" ? (
                    <ScrollText size={16} className="text-purple-400" />
                  ) : (
                    <FolderGit2 size={16} className="text-gold-400" />
                  )}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white group-hover:text-gold-300 transition-colors mb-3 leading-tight">
                  {proj.title}
                </h3>

                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                  {proj.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
                  {proj.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-3xl bg-white/5 text-gray-400 font-mono text-[10px] sm:text-xs tracking-wider border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Outcomes list */}
                <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">Key Metrics / Outcomes</span>
                  {proj.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs md:text-sm text-gray-300">
                      <Sparkles size={12} className="text-gold-500 shrink-0 mt-1" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>

                {/* Research Abstract if exists */}
                {proj.abstract && (
                  <div className="bg-purple-500/5 border border-purple-500/10 rounded-2xl p-3.5 mb-6">
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-1">Research Abstract</span>
                    <p className="text-xs text-purple-300/80 italic leading-relaxed line-clamp-3 hover:line-clamp-none transition-all cursor-pointer">
                      {proj.abstract}
                    </p>
                  </div>
                )}
              </div>

              {/* Action and Interactive Simulation buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                <div className="flex gap-3">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-gold-400 font-bold transition-colors"
                    >
                      <Github size={14} />
                      Codebase
                    </a>
                  )}
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-gold-400 font-bold transition-colors"
                    >
                      <Compass size={14} />
                      Live Demo
                    </a>
                  )}
                </div>

                <button
                  onClick={() => triggerSimulation(proj.id)}
                  className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-extrabold text-gold-400 hover:text-gold-300 transition cursor-pointer"
                >
                  <Terminal size={12} />
                  Debug Simulator
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Simulated Interactive Execution Terminal Sandbox drawer */}
        {activeSimulatorProject && (
          <div className="mt-12 p-6 rounded-3xl bg-[#0d0d0d] border border-gold-500/20 shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2 text-gold-400 font-mono text-sm">
                <Terminal size={16} />
                <span>CS-SIMULATOR://{PROJECTS_DATA.find(p => p.id === activeSimulatorProject)?.title.split(":")[0].toLowerCase().replace(/\s+/g, "-")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-yellow-500 animate-ping" />
                <span className="text-xs text-gray-500 font-mono">RECONCILIATION SANDBOX</span>
                <button 
                  onClick={() => setActiveSimulatorProject(null)}
                  className="text-xs text-gray-500 hover:text-white ml-4 font-mono uppercase bg-white/5 px-2.5 py-1 rounded-3xl border border-white/5 cursor-pointer"
                >
                  Clear Debugger
                </button>
              </div>
            </div>

            <div className="bg-black/40 rounded-2xl p-4 font-mono text-xs text-gray-300 min-h-48 max-h-64 overflow-y-auto space-y-2">
              <div className="text-gray-500">{"$ npm run start:simulated-binary-reconciler"}</div>
              {simulationLogs.map((log, index) => (
                <div key={index} className="flex items-start gap-2">
                  <span className="text-gold-500 select-none">&gt;</span>
                  <span className={log.startsWith("✅") || log.startsWith("📊") || log.startsWith("🏆") ? "text-green-400" : ""}>{log}</span>
                </div>
              ))}
              {isSimulating && (
                <div className="flex items-center gap-1.5 text-gold-500 italic animate-pulse">
                  <Clock size={12} className="animate-spin" />
                  Processing operations...
                </div>
              )}
            </div>
            
            <div className="mt-4 flex items-center justify-between text-[11px] text-gray-500 font-mono">
              <span>Host Node: Chemonges-Core-AWS-E2</span>
              <span>Memory Heap Status: Stable (12.4 MB)</span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
