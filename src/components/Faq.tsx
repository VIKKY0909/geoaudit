import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { RevealContainer, RevealItem } from './ScrollReveal';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-28 bg-[#070708] border-b border-white/[0.06] relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <RevealContainer 
          className="text-center mb-16 space-y-4"
        >
          <RevealItem yOffset={15}>
            <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 block">
              Methodology & FAQ
            </span>
          </RevealItem>
          <RevealItem yOffset={20}>
            <h2 className="text-3xl font-display font-medium text-white tracking-tight">
              Consultation Blueprint
            </h2>
          </RevealItem>
          <RevealItem yOffset={25}>
            <p className="text-base text-gray-400 font-sans font-light leading-relaxed max-w-2xl mx-auto">
              Direct, factual insights regarding our quick-delivery SLA parameters, custom manufacturing code architectures, and optimization setups.
            </p>
          </RevealItem>
        </RevealContainer>

        {/* Faq Items */}
        <RevealContainer staggerDelay={0.06} className="space-y-4 text-left">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <RevealItem
                key={idx}
                yOffset={20}
                className="bg-[#050505] border border-white/[0.04] rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.01] transition-colors focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase tracking-widest text-gray-400 bg-white/[0.03] border border-white/[0.05] shrink-0">
                      {faq.category}
                    </span>
                    <span className="font-sans font-medium text-sm sm:text-base text-gray-200">
                      {faq.question}
                    </span>
                  </div>
                  <div className="shrink-0 ml-4">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-white" />
                    ) : (
                      <Plus className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed border-t border-white/[0.03]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </RevealItem>
            );
          })}
        </RevealContainer>

        {/* Quick Help box */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-500 font-mono">
            Specific custom integration or reservation criteria? Specify inside our{' '}
            <a
              href="#contact"
              className="text-white hover:underline decoration-white/30"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Project Configurator
            </a>.
          </p>
        </div>

      </div>
    </section>
  );
}
