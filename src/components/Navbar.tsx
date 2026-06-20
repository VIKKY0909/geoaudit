import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Menu, X, ArrowUpRight } from 'lucide-react';
import { MASTER_PORTFOLIO_URL, AGENCY_METADATA } from '../data';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Services', id: 'services' },
    { label: 'Case Studies', id: 'portfolio' },
    { label: 'Methodology', id: 'faq' }
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.06] transition-all">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Meta */}
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center space-x-4 cursor-pointer" 
            onClick={() => handleNavClick('hero')}
          >
            <span className="font-display font-semibold text-lg tracking-wider text-white uppercase">
              {AGENCY_METADATA.name}
            </span>
            <div className="hidden sm:inline-block px-2 py-0.5 border border-white/10 rounded text-[10px] uppercase tracking-widest font-mono text-gray-500 bg-white/[0.02]">
              {AGENCY_METADATA.domain}
            </div>
          </motion.div>

          {/* Nav Items */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item, i) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 * i }}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-[13px] font-medium tracking-wide uppercase transition-colors hover:text-white cursor-pointer ${
                  activeSection === item.id ? 'text-white font-semibold' : 'text-gray-400'
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Master Portfolio Callout */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.a
              href={MASTER_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-mono text-gray-300 hover:text-white bg-white/[0.04] border border-white/[0.08] px-4 py-2 rounded-lg hover:bg-white/[0.08] transition-all"
            >
              Master Portfolio
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
            </motion.a>
            <motion.button
              onClick={() => handleNavClick('contact')}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              className="inline-flex items-center text-xs uppercase tracking-wider font-mono font-medium text-black bg-white hover:bg-gray-100 px-4 py-2 rounded-lg transition-all cursor-pointer"
            >
              Get in Touch
            </motion.button>
          </div>

          {/* Mobile menu trigger */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="md:hidden flex items-center space-x-3"
          >
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </motion.div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-[#070708] border-b border-white/[0.06] overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id 
                      ? 'bg-white/[0.04] text-white' 
                      : 'text-gray-400 hover:bg-white/[0.02]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/[0.06] flex flex-col gap-2.5 px-3">
                <a
                  href={MASTER_PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-[#a1a1aa] bg-white/[0.04] border border-white/[0.08] py-3 rounded-lg"
                >
                  Master Portfolio
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full inline-flex items-center justify-center text-xs font-mono uppercase tracking-widest text-black bg-white py-3 rounded-lg font-medium"
                >
                  Get in Touch
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
