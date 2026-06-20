import React from 'react';
import { Layers, Cpu, Zap, Database, Code, Shield, GitBranch, Sparkles } from 'lucide-react';
import { RevealContainer, RevealItem } from './ScrollReveal';

interface TechItem {
  id: string;
  name: string;
  category: string;
  icon: React.ComponentType<any>;
  description: string;
  pulseColor: string;
  specification: string;
}

export default function UnderTheHood() {
  const techStack: TechItem[] = [
    {
      id: 'react-vite',
      name: 'React 18 + Vite',
      category: 'Core Runtime',
      icon: Layers,
      description: 'Zero-latency dynamic render engines optimized for browser compilation speeds below 100ms.',
      pulseColor: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
      specification: 'SPA Hot-Reload'
    },
    {
      id: 'gemini',
      name: 'Gemini SDK',
      category: 'Model Layer',
      icon: Cpu,
      description: 'Server-side LLM inference matrices managing smart content matching, AEO generation, and diagnostics.',
      pulseColor: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
      specification: 'Private Contexts'
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      category: 'Design Tokens',
      icon: Sparkles,
      description: 'Utility-first presentation maps rendering fluent, responsive layouts on all client viewports.',
      pulseColor: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
      specification: 'Pure CSS Modules'
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'Compilation',
      icon: Code,
      description: 'Strict type contracts preventing runtime state degradation and ensuring solid software deliveries.',
      pulseColor: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
      specification: 'Type-Safe Routines'
    },
    {
      id: 'firestore',
      name: 'Firestore Database',
      category: 'Storage Storage',
      icon: Database,
      description: 'Cloud schema engines coordinating real-time updates and customer request queues synchronously.',
      pulseColor: 'bg-amber-500/10 border-amber-500/20 text-amber-400',
      specification: 'Low Latency Read/Write'
    },
    {
      id: 'motion',
      name: 'Framer Motion',
      category: 'Fluid Interactivity',
      icon: Zap,
      description: 'Staggered scroll trigger declarations delivering pristine high-end studio UI presentation sequences.',
      pulseColor: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
      specification: 'Layout Transitions'
    }
  ];

  return (
    <section id="under-the-hood" className="py-28 bg-[#050505] border-b border-white/[0.06] relative overflow-hidden">
      {/* Absolute faint graphic ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[250px] bg-indigo-500/[0.015] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[200px] bg-emerald-500/[0.012] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <RevealContainer 
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-20 gap-8"
        >
          <div className="text-left max-w-3xl space-y-4">
            <RevealItem yOffset={15}>
              <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-medium block flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                Machine Architecture
              </span>
            </RevealItem>
            <RevealItem yOffset={20}>
              <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight">
                Under the Hood of GeoAudit
              </h2>
            </RevealItem>
            <RevealItem yOffset={25}>
              <p className="text-base text-gray-400 font-sans font-light leading-relaxed">
                We employ strict, production-ready frameworks, minimizing reliance on heavy external libraries. This keeps loading metrics pristine and assures stable runtime indexes across physical and cloud clusters.
              </p>
            </RevealItem>
          </div>
          
          <RevealItem yOffset={15} className="shrink-0">
            <div className="text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 border-l border-white/10 pl-4 py-1">
              [SYS STATUS] Operational <br />
              <span>Telemetry verified locally</span>
            </div>
          </RevealItem>
        </RevealContainer>

        {/* Dynamic Glowing Grid */}
        <RevealContainer 
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {techStack.map((tech) => {
            const Icon = tech.icon;
            return (
              <RevealItem
                key={tech.id}
                whileHover={{ y: -4 }}
                yOffset={25}
                className="relative overflow-hidden group bg-gradient-to-b from-white/[0.015] to-transparent border border-white/[0.04] hover:border-white/[0.12] hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.06)] rounded-2xl p-8 text-left transition-all duration-500 ease-out"
              >
                {/* Glowing subtle ring element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] rounded-bl-full pointer-events-none group-hover:bg-white/[0.02] transition-colors duration-500" />

                {/* Technical Category Tag + Specification */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500 bg-white/[0.02] border border-white/[0.05] px-2.5 py-1 rounded">
                    {tech.category}
                  </span>
                  <span className="text-[9px] font-mono text-gray-400">
                    {tech.specification}
                  </span>
                </div>

                <div className="flex items-start gap-4 mb-5">
                  {/* Glowing Pulse Accent Box */}
                  <div className={`p-3 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:scale-105 ${tech.pulseColor}`}>
                    <Icon className="w-5 h-5 stroke-[1.5]" />
                  </div>

                  <div>
                    <h3 className="text-base font-display font-medium text-white tracking-tight group-hover:text-gray-350 transition-colors">
                      {tech.name}
                    </h3>
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-0.5">
                      Subsystem active
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-sans font-light text-gray-400 leading-relaxed">
                  {tech.description}
                </p>

                {/* Telemetry line */}
                <div className="mt-6 pt-5 border-t border-white/[0.04] flex items-center justify-between text-[9px] font-mono text-gray-600">
                  <span>SSL encrypted node</span>
                  <span className="font-semibold text-gray-500 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-emerald-500 inline-block" />
                    Secure
                  </span>
                </div>
              </RevealItem>
            );
          })}
        </RevealContainer>

      </div>
    </section>
  );
}
