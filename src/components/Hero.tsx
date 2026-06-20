import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  MoveRight
} from 'lucide-react';
import { MASTER_PORTFOLIO_URL, AGENCY_METADATA } from '../data';

interface HeroProps {
  onContactClick: () => void;
  onExploreServices: () => void;
}

export default function Hero({ onContactClick, onExploreServices }: HeroProps) {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-32 pb-24 bg-[#050505] text-white"
    >
      {/* ------------------------------------------------------------- */}
      {/* BACKGROUND VISUAL DEPTH LAYERS                                */}
      {/* ------------------------------------------------------------- */}
      
      {/* Dark Ambient Layer */}
      <div className="absolute inset-0 bg-neutral-950/40 pointer-events-none" />

      {/* 1. Technical Grid Plate Overlay using exact SVG definitions with soft radial mask */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
            </pattern>
            <radialGradient id="hero-fade" cx="50%" cy="40%" r="55%" fx="50%" fy="40%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="50%" stopColor="white" stopOpacity="0.8" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="hero-grid-mask">
              <rect width="100%" height="100%" fill="url(#hero-fade)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-grid)" mask="url(#hero-grid-mask)" />
        </svg>
      </div>

      {/* 2. Slow-drifting, ambient glow fields for depth (Indicates structural planes) */}
      <motion.div
        animate={{
          x: [0, 40, -30, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[12%] left-[15%] w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bg-indigo-500/[0.06] rounded-full blur-[130px] pointer-events-none"
      />

      <motion.div
        animate={{
          x: [0, -30, 40, 0],
          y: [0, 30, -40, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-[20%] right-[10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-teal-500/[0.05] rounded-full blur-[150px] pointer-events-none"
      />

      <motion.div
        animate={{
          opacity: [0.12, 0.22, 0.12],
          scale: [0.9, 1.1, 0.9],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[35%] left-[50%] -translate-x-1/2 w-[250px] sm:w-[450px] h-[300px] sm:h-[450px] bg-purple-500/[0.04] rounded-full blur-[110px] pointer-events-none"
      />

      {/* 4. Fine light line overlays and framing */}
      <div className="absolute top-[18%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent pointer-events-none" />
      <div className="absolute top-[75%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent pointer-events-none" />

      {/* ------------------------------------------------------------- */}
      {/* MAIN HERO CONTENT                                             */}
      {/* ------------------------------------------------------------- */}
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-12">
        
        {/* Clear Capsule Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-indigo-500/[0.06] border border-indigo-500/15 rounded-full text-[11px] font-mono uppercase tracking-widest text-indigo-300"
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span>Rapid Web Launch &bull; SMM Systems &bull; AI Optimization</span>
        </motion.div>

        {/* Dynamic & Clear Problem-Solution Heading */}
        <div className="space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.12]"
          >
            We Solve Your Digital Growth Bottlenecks.<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-200 via-teal-200 to-white font-semibold">
              Delivered and Automated in 7 Days.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto font-sans font-light leading-relaxed pt-2"
          >
            Tired of slow development, silent lead channels, and disappearing from search results? <strong className="text-white font-medium">{AGENCY_METADATA.name}</strong> builds lightning-speed React platforms, automated lead-capture routing pipelines, and structured search patterns designed to position your business directly inside modern AI answers (ChatGPT, Gemini).
          </motion.p>
        </div>

        {/* Secondary Navigation buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
        >
          <button
            onClick={onContactClick}
            id="audit-cta-btn"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg text-xs tracking-widest uppercase font-mono font-bold bg-white hover:bg-neutral-100 text-black active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xl shadow-white/5"
          >
            <span>Start Free Digital Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={onExploreServices}
            id="explore-cta-btn"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg text-xs tracking-widest uppercase font-mono font-bold border border-white/10 hover:border-white/20 text-gray-400 hover:text-white bg-white/[0.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            <span>Explore Custom Capabilities</span>
          </button>
        </motion.div>

        {/* ------------------------------------------------------------- */}
        {/* COMPREHENSIVE PROVEN STATS STRIP                              */}
        {/* ------------------------------------------------------------- */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="pt-12 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/[0.06] pt-10 text-left">
            <div className="space-y-1">
              <span className="block text-[11px] font-mono uppercase tracking-widest text-gray-500">Case Delivery</span>
              <span className="block text-lg font-display font-medium text-white">3 &bull; 7 Business Days</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] font-mono uppercase tracking-widest text-gray-500">SMM Automation</span>
              <span className="block text-lg font-display font-medium text-white">Zero Administration Delay</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] font-mono uppercase tracking-widest text-gray-500">Organic Growth</span>
              <span className="block text-lg font-display font-medium text-white">+240% Web Authority</span>
            </div>
            <div className="space-y-1">
              <span className="block text-[11px] font-mono uppercase tracking-widest text-gray-500">Industry Direct Link</span>
              <a 
                href={MASTER_PORTFOLIO_URL}
                target="_blank" 
                rel="noopener noreferrer" 
                id="master-portfolio-link"
                className="text-lg font-display font-medium text-white flex items-center gap-1 hover:text-indigo-300 transition-colors"
              >
                <span>Master Portfolio</span>
                <MoveRight className="w-3.5 h-3.5 text-gray-500" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Discrete bottom absolute strip */}
      <div className="absolute bottom-8 left-8 right-8 hidden md:flex justify-between items-center text-[10px] uppercase tracking-widest font-mono text-gray-600 pointer-events-none">
        <span>* Web timelines apply to initial scoped sprints.</span>
        <span>Hosted locally on {AGENCY_METADATA.domain}</span>
      </div>
    </section>
  );
}
