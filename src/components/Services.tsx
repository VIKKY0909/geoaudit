import React from 'react';
import { SERVICES } from '../data';
import * as Icons from 'lucide-react';
import { RevealContainer, RevealItem } from './ScrollReveal';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  // Safe icon rendering helper
  const renderIcon = (name: string, className: string) => {
    const IconComponent = (Icons as any)[name];
    if (!IconComponent) return <Icons.Globe className={className} />;
    return <IconComponent className={className} />;
  };

  return (
    <section id="services" className="py-28 border-y border-white/[0.06] bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Modern Section Header */}
        <RevealContainer 
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-20 gap-8"
        >
          <div className="text-left max-w-3xl space-y-4">
            <RevealItem yOffset={15}>
              <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 block">
                Capabilities
              </span>
            </RevealItem>
            <RevealItem yOffset={20}>
              <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight">
                A modern, full-stack digital blueprint.
              </h2>
            </RevealItem>
            <RevealItem yOffset={25}>
              <p className="text-base text-gray-400 font-sans font-light leading-relaxed">
                We focus on building functional digital value. No filler, no bloated teams, no delays. Just high-throughput engineering ready in 3 to 7 days, fully integrated into your target systems on <span className="text-white font-medium">geoaudit.in</span>.
              </p>
            </RevealItem>
          </div>
          
          <RevealItem yOffset={15} className="shrink-0">
            <div className="text-left font-mono text-[10px] uppercase tracking-widest text-gray-500 border-l border-white/10 pl-4 py-1">
              [*] Execution Guarantee <br />
              <span>3 to 7 Days SLA Sprints</span>
            </div>
          </RevealItem>
        </RevealContainer>

        {/* High-end Bento Grid or simple sleek cards */}
        <RevealContainer 
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((srv) => (
            <RevealItem
              key={srv.id}
              whileHover={{ y: -4 }}
              yOffset={25}
              className="relative overflow-hidden bg-gradient-to-br from-white/[0.03] to-white/[0.005] hover:from-white/[0.09] hover:to-white/[0.02] backdrop-blur-md rounded-2xl p-8 border border-white/[0.05] hover:border-white/[0.18] hover:shadow-[0_0_35px_-5px_rgba(255,255,255,0.07)] transition-all duration-500 ease-out flex flex-col justify-between text-left group"
            >
              <div>
                {/* Identifier block */}
                <div className="flex items-center justify-between mb-8">
                  <div className="text-gray-400 group-hover:text-white transition-colors">
                    {renderIcon(srv.iconName, 'w-5 h-5 stroke-[1.5]')}
                  </div>
                  {srv.badge && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#a1a1aa] px-2 py-0.5 rounded border border-white/10 bg-white/[0.02]">
                      {srv.badge}
                    </span>
                  )}
                </div>

                {/* Scope */}
                <h3 className="text-lg font-display text-white tracking-tight uppercase group-hover:text-gray-300 transition-colors">
                  {srv.title}
                </h3>
                
                {/* Estimate details */}
                <div className="mt-3 flex items-center gap-3 text-[11px] font-mono text-gray-500">
                  <span className="text-gray-300 bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                    {srv.duration}
                  </span>
                  <span>•</span>
                  <span>{srv.pricingEstimate}</span>
                </div>

                <p className="mt-5 text-sm font-sans font-light text-gray-400 leading-relaxed">
                  {srv.description}
                </p>

                {/* Solid core list */}
                <ul className="mt-6 space-y-3 pt-6 border-t border-white/[0.04]">
                  {srv.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs text-gray-400">
                      <Icons.Check className="w-4 h-4 text-white/50 shrink-0 mt-0.5" />
                      <span className="leading-snug font-sans">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealContainer>
      </div>
    </section>
  );
}
