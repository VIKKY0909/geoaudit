import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import UnderTheHood from './components/UnderTheHood';
import CustomCursor from './components/CustomCursor';
import Faq from './components/Faq';
import ContactForm from './components/ContactForm';
import { MASTER_PORTFOLIO_URL, AGENCY_METADATA } from './data';
import { ArrowUp, CornerDownRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [prefilledDomain, setPrefilledDomain] = useState('');
  const [prefilledIssues, setPrefilledIssues] = useState<string[]>([]);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scroll for nav menu tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'portfolio', 'under-the-hood', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      setShowBackToTop(window.scrollY > 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactScroller = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleServicesScroller = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServicePrefill = (serviceId: string) => {
    // Map selecting action to contact section
    setPrefilledIssues([serviceId]);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-gray-100 bg-[#050505] selection:bg-white selection:text-black antialiased">
      {/* Premium custom dynamic cursor */}
      <CustomCursor />

      {/* Premium Header */}
      <Navbar onNavigate={setActiveSection} activeSection={activeSection} />

      {/* Main Structural Layout */}
      <main>
        
        {/* Typographic Hero banner */}
        <Hero 
          onContactClick={handleContactScroller} 
          onExploreServices={handleServicesScroller} 
        />

        {/* Dynamic Studio capabilities bento grid */}
        <Services onSelectService={handleSelectServicePrefill} />

        {/* Selected Portfolio / Case Histories */}
        <Portfolio />

        {/* Technical architecture & framework metrics */}
        <UnderTheHood />

        {/* Strategic FAQ Framework */}
        <Faq />

        {/* Dynamic Budget configuration form */}
        <ContactForm 
          prefilledDomain={prefilledDomain} 
          prefilledIssues={prefilledIssues} 
        />

      </main>

      {/* High-End Enterprise Studio Footer */}
      <footer className="bg-[#050505] border-t border-white/[0.06] py-16 text-xs text-gray-500 font-sans relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-6 sm:px-8 space-y-12"
        >
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-white/[0.04] pb-10">
            <motion.div 
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2 text-left"
            >
              <span className="font-display font-semibold text-white uppercase tracking-wider text-sm">
                {AGENCY_METADATA.name}
              </span>
              <p className="text-gray-400 font-sans font-light max-w-sm text-xs leading-relaxed">
                Empowering brands with swift 3-7 day web products, optimized search engine entities (SEO/AEO), and high-throughput social management automations.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap gap-8 font-mono text-[11px] text-gray-400"
            >
              <div className="space-y-1 text-left">
                <span className="text-gray-600 block uppercase">Address Index</span>
                <span className="text-white font-medium">{AGENCY_METADATA.domain}</span>
              </div>
              <div className="space-y-1 text-left">
                <span className="text-gray-600 block uppercase">Partner Platform</span>
                <a 
                  href={MASTER_PORTFOLIO_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white hover:underline font-medium flex items-center gap-1"
                >
                  Performance Network
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase font-mono tracking-wider text-gray-600 pb-2"
          >
            <div>
              &copy; {new Date().getFullYear()} {AGENCY_METADATA.name} Studio. All rights reserved. Registered on {AGENCY_METADATA.domain}.
            </div>
            <div>
              Designed & Managed by{' '}
              <a 
                href={MASTER_PORTFOLIO_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-gray-400 hover:text-white transition-colors underline decoration-white/20"
              >
                Performance Partner Network
              </a>
            </div>
          </motion.div>

        </motion.div>
      </footer>

      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={handleBackToTop}
          className="fixed bottom-8 right-8 z-40 p-3 rounded-lg bg-[#070708] hover:bg-white/[0.04] border border-white/[0.06] text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
