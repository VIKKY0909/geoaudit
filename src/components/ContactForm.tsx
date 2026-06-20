import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, User, Mail, Globe, Sparkles, Check, ArrowUpRight } from 'lucide-react';
import { SERVICES, MASTER_PORTFOLIO_URL } from '../data';
import { RevealContainer, RevealItem } from './ScrollReveal';

interface ContactFormProps {
  prefilledDomain: string;
  prefilledIssues: string[];
}

export default function ContactForm({ prefilledDomain, prefilledIssues }: ContactFormProps) {
  const [domain, setDomain] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  
  // Custom states
  const [estimatedCostRange, setEstimatedCostRange] = useState({ min: 0, max: 0 });
  const [estimatedDays, setEstimatedDays] = useState(0);

  // Sync inputs
  useEffect(() => {
    if (prefilledDomain) {
      setDomain(prefilledDomain);
    }
  }, [prefilledDomain]);

  useEffect(() => {
    if (prefilledIssues && prefilledIssues.length > 0) {
      const targetIds: string[] = [];
      prefilledIssues.forEach(issue => {
        if (issue.toLowerCase().includes('schema') || issue.toLowerCase().includes('aeo') || issue.toLowerCase().includes('seo')) {
          if (!targetIds.includes('seo-aeo')) targetIds.push('seo-aeo');
        }
        if (issue.toLowerCase().includes('speed') || issue.toLowerCase().includes('asset')) {
          if (!targetIds.includes('web-solutions')) targetIds.push('web-solutions');
        }
        if (issue.toLowerCase().includes('intake') || issue.toLowerCase().includes('social') || issue.toLowerCase().includes('automation')) {
          if (!targetIds.includes('digital-automation')) targetIds.push('digital-automation');
        }
      });
      if (targetIds.length > 0) {
        setSelectedServices(targetIds);
      }
    }
  }, [prefilledIssues]);

  // Pricing calculations
  useEffect(() => {
    let minCost = 0;
    let maxCost = 0;
    let maxDays = 0;

    selectedServices.forEach(srvId => {
      if (srvId === 'web-solutions') {
        minCost += 600;
        maxCost += 900;
        maxDays = Math.max(maxDays, 7);
      } else if (srvId === 'digital-automation') {
        minCost += 500;
        maxCost += 800;
        maxDays = Math.max(maxDays, 10);
      } else if (srvId === 'voice-agents') {
        minCost += 850;
        maxCost += 1200;
        maxDays = Math.max(maxDays, 10);
      } else if (srvId === 'seo-aeo') {
        minCost += 400;
        maxCost += 600;
        maxDays = Math.max(maxDays, 5);
      } else if (srvId === 'consultancy') {
        minCost += 500;
        maxCost += 500;
        maxDays = Math.max(maxDays, 3);
      }
    });

    setEstimatedCostRange({ min: minCost, max: maxCost });
    setEstimatedDays(selectedServices.length > 0 ? maxDays : 0);
  }, [selectedServices]);

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      setSelectedServices(selectedServices.filter(sId => sId !== id));
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 bg-[#050505] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Centered Section Header */}
        <RevealContainer 
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <RevealItem yOffset={15}>
            <span className="text-[11px] font-mono uppercase tracking-widest text-gray-500 block">
              Contact & Sizing
            </span>
          </RevealItem>
          <RevealItem yOffset={20}>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight">
              Architect Your Implementation
            </h2>
          </RevealItem>
          <RevealItem yOffset={25}>
            <p className="text-base text-gray-400 font-sans font-light leading-relaxed">
              Outline your scope parameters below to register your target parameters and receive structured delivery schedules.
            </p>
          </RevealItem>
        </RevealContainer>

        <div className="max-w-2xl mx-auto">
          {/* Form */}
          <RevealContainer className="w-full">
            <RevealItem
              yOffset={30}
              className="bg-[#070708] border border-white/[0.06] rounded-2xl p-8 sm:p-10 shadow-2xl relative"
            >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center max-w-md mx-auto space-y-6"
                >
                  <div className="w-12 h-12 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-medium text-white uppercase tracking-wider">Proposal Received</h3>
                    <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
                      Thank you, <span className="text-white font-normal">{clientName}</span>. Your target parameters for <code className="text-white font-mono text-[11px]">{domain || 'custom scope'}</code> are verified and queued for diagnostic staging.
                    </p>
                  </div>

                  <div className="bg-neutral-900/40 border border-white/[0.04] p-4 rounded-xl text-left font-mono text-[11px] text-gray-400 space-y-1.5">
                    <div><span className="text-gray-600 uppercase">Contact:</span> {email}</div>
                    <div><span className="text-gray-600 uppercase">Scope Units:</span> {selectedServices.join(', ') || 'Custom'}</div>
                    <div><span className="text-gray-600 uppercase">Estimated Cycle:</span> {estimatedDays} Days Maximum</div>
                  </div>

                  <p className="text-xs text-gray-500 leading-normal">
                    Our dynamic diagnostic queue syncs immediately. Inspect certified campaign metrics and live case studies on the{' '}
                    <a
                      href={MASTER_PORTFOLIO_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white underline"
                    >
                      Performance Dashboard
                    </a>.
                  </p>
                </motion.div>
              ) : (
                <motion.form onSubmit={handleSubmit} className="space-y-6 text-left">
                  <h3 className="text-base font-display font-medium text-white uppercase tracking-widest border-b border-white/[0.04] pb-4">
                    Inquiry Parameters
                  </h3>

                  {/* Basic rows */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">Client Identity *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <User className="w-4 h-4 text-gray-500" />
                        </div>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Full Name"
                          className="block w-full pl-9 pr-3 py-3 bg-neutral-950 border border-white/[0.04] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/10 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">Email Address *</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="w-4 h-4 text-gray-500" />
                        </div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="client@corporate.com"
                          className="block w-full pl-9 pr-3 py-3 bg-neutral-950 border border-white/[0.04] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/10 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Domain target */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">Brand Web Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Globe className="w-4 h-4 text-gray-500" />
                      </div>
                      <input
                        type="text"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        placeholder="yourbrandspace.com"
                        className="block w-full pl-9 pr-3 py-3 bg-neutral-950 border border-white/[0.04] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/10 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Multiselection services inside form */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">Scope Elements</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SERVICES.map(srv => {
                        const isSelected = selectedServices.includes(srv.id);
                        return (
                          <div
                            key={srv.id}
                            onClick={() => toggleService(srv.id)}
                            className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex items-center justify-between ${
                              isSelected
                                ? 'bg-white/[0.03] border-white/15 text-white'
                                : 'bg-neutral-950 border-white/[0.02] text-gray-400 hover:border-white/10'
                            }`}
                          >
                            <span className="text-xs font-sans font-light truncate">{srv.title}</span>
                            <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center flex-shrink-0 ml-2 ${
                              isSelected ? 'bg-white border-white text-black' : 'border-white/20'
                            }`}>
                              {isSelected && <Check className="w-2.5 h-2.5 text-black stroke-[3]" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Scope notes */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest">Technical details or Custom specifications</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={3}
                      placeholder="Identify any specialized processes—such as Print Outlines, automated SMM content calendars, or reservation filters."
                      className="block w-full p-4 bg-neutral-950 border border-white/[0.04] rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/10 transition-colors font-sans font-light leading-relaxed resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-lg bg-white hover:bg-neutral-200 text-black text-xs font-mono uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Register Technical Scope</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </RevealItem>
        </RevealContainer>

        </div>
      </div>
    </section>
  );
}
