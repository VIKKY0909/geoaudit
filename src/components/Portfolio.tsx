import React from 'react';
import { motion } from 'motion/react';
import { CASE_STUDIES, MASTER_PORTFOLIO_URL, AGENCY_METADATA } from '../data';
import { ExternalLink, Check, Laptop, Cog, Database, MoveRight, ArrowUpRight } from 'lucide-react';
import { RevealContainer, RevealItem } from './ScrollReveal';

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-28 border-b border-white/[0.06] bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <RevealContainer 
          className="max-w-3xl mx-auto text-center mb-20 space-y-4 flex flex-col items-center"
        >
          <RevealItem yOffset={15}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 mb-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Verified Ledger Metrics • Absolute Accuracy
            </div>
          </RevealItem>
          <RevealItem yOffset={15}>
            <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 block">
              Case Studies
            </span>
          </RevealItem>
          <RevealItem yOffset={20}>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight">
              Verified Digital Implementations
            </h2>
          </RevealItem>
          <RevealItem yOffset={25}>
            <p className="text-base text-gray-400 font-sans font-light leading-relaxed max-w-2xl">
              A precise audit of digital products, conversion setups, and proprietary manufacturing assets. All key performance indicators are exact values recorded in active legal and promotional ledgers.
            </p>
          </RevealItem>
        </RevealContainer>

        {/* Case Studies Display Layout */}
        <RevealContainer staggerDelay={0.15} className="space-y-16">
          {CASE_STUDIES.map((study, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <RevealItem
                key={study.id}
                yOffset={35}
                className="grid grid-cols-12 gap-6 md:gap-8 bg-gradient-to-b from-white/[0.015] to-transparent border border-white/[0.04] hover:border-white/[0.12] rounded-2xl p-5 sm:p-8 relative overflow-hidden transition-all duration-550 group"
              >
                {/* Visual Image Panel */}
                <div className={`col-span-12 md:col-span-5 lg:col-span-4 overflow-hidden rounded-xl border border-white/[0.06] relative aspect-[16/9] sm:aspect-[4/3] w-full order-1 ${
                  isEven ? 'lg:order-1' : 'lg:order-3'
                }`}>
                  {study.imageUrl ? (
                    <motion.img
                      src={study.imageUrl}
                      alt={study.clientName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-neutral-900/60 flex items-center justify-center">
                      <Laptop className="w-8 h-8 text-white/20" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/10 to-transparent pointer-events-none" />
                </div>

                {/* Identity, Type, Metrics Panel */}
                <div className={`col-span-12 md:col-span-7 lg:col-span-4 text-left flex flex-col justify-between space-y-6 order-2 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                        {study.industry}
                      </span>
                      {study.isCustomSolution && (
                        <span className="text-[9px] font-mono uppercase tracking-widest text-[#a1a1aa] px-1.5 py-0.5 border border-white/12 bg-white/[0.02] rounded">
                          Custom Build
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-display font-semibold text-white tracking-tight">
                      {study.clientName}
                    </h3>
                    
                    <p className="text-xs text-gray-400 font-sans font-light italic leading-relaxed">
                      "{study.tagline}"
                    </p>
                  </div>

                  {/* Clean stats metrics */}
                  <div className="grid grid-cols-2 gap-3">
                    {study.metrics.map((metric, mIdx) => (
                      <div key={mIdx} className="bg-neutral-900/45 border border-white/[0.03] p-3 rounded-xl hover:bg-neutral-900/80 transition-colors">
                        <span className="block text-base sm:text-lg font-display font-semibold text-white">
                          {metric.value}
                        </span>
                        <span className="block text-[8px] uppercase font-mono text-gray-500 mt-0.5 tracking-wider leading-snug">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Core Services listing */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {study.servicesProvided.map((service, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.05] text-[9px] font-mono text-gray-400">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Narrative Details Panel */}
                <div className={`col-span-12 lg:col-span-4 text-left space-y-5 flex flex-col justify-center order-3 ${
                  isEven ? 'lg:order-3' : 'lg:order-2'
                }`}>
                  {/* Context Block */}
                  <div className="space-y-1.5 border-l border-white/5 pl-4">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-gray-500 block">
                      Context & Friction points
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                      {study.challenge}
                    </p>
                  </div>

                  {/* Solution Block */}
                  <div className="space-y-1.5 border-l border-white/5 pl-4">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-gray-500 block">
                      Engineered Mitigation
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans font-light">
                      {study.solution}
                    </p>
                  </div>

                  {/* Custom Industrial Outline automation system for Zenith Saga */}
                  {study.automationFeature && (
                    <div className="p-3 bg-white/[0.015] border border-white/[0.04] rounded-lg space-y-1">
                      <span className="text-[10px] font-mono font-medium text-white flex items-center gap-1.5 leading-none uppercase">
                        <Cog className="w-3 h-3 text-white/70" />
                        Tracer Highlight
                      </span>
                      <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                        {study.automationFeature.description}
                      </p>
                    </div>
                  )}

                  {/* External Links */}
                  <div className="pt-3 flex flex-wrap gap-4 items-center justify-between border-t border-white/[0.04] text-[11px] font-mono">
                    <a
                      href={study.domainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                    >
                      <span>Web Experience</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>

                    <a
                      href={MASTER_PORTFOLIO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors"
                    >
                      <span>Performance Log</span>
                      <ArrowUpRight className="w-3 h-3 text-gray-500" />
                    </a>
                  </div>
                </div>

              </RevealItem>
            );
          })}
        </RevealContainer>

        {/* Global Performance deck CTA */}
        <RevealContainer 
          className="mt-20 bg-white/[0.01] border border-white/[0.04] rounded-2xl p-8 sm:p-12 text-left flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="space-y-2 max-w-2xl">
            <RevealItem yOffset={15}>
              <h4 className="text-xl font-display font-medium text-white tracking-tight">
                Backed by Our Verified Performance Portfolio
              </h4>
            </RevealItem>
            <RevealItem yOffset={20}>
              <p className="text-sm text-gray-400 font-sans font-light leading-relaxed">
                Our web delivery capabilities are back-tested using high-conversion data, extensive media campaigns, and custom software systems designed by elite engineering partners. Click the master link to check certified production metrics.
              </p>
            </RevealItem>
          </div>
          
          <RevealItem yOffset={15} className="w-full md:w-auto shrink-0 animate-none">
            <a
              href={MASTER_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto block px-6 py-4 rounded-lg bg-white hover:bg-neutral-250 text-black text-xs font-mono uppercase tracking-widest font-bold text-center transition-all cursor-pointer"
            >
              Visit Performance Deck
            </a>
          </RevealItem>
        </RevealContainer>

      </div>
    </section>
  );
}
