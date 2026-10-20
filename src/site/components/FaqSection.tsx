import React, { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqProps {
  onContactClick: () => void;
}

export const FaqSection: React.FC<FaqProps> = ({ onContactClick }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id || null);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-white text-[#111111] overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(#111111 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-4 shadow-2xs">
            <HelpCircle className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              Everything You Need To Know
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight">
            Frequently Asked{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37]">
              Questions
            </span>
          </h2>
          <p className="mt-4 text-base text-[#555555]">
            Have questions about our sprint timelines, technology stack, ad management, or pricing models?
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="mt-14 space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#D4AF37] shadow-[0_6px_25px_rgba(212,175,55,0.15)]'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-extrabold text-[#111111] leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-[#0A0A0A] text-[#F5D97A] border border-[#D4AF37]'
                        : 'bg-slate-100 text-[#555555]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#555555] leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 text-center p-6 sm:p-8 rounded-3xl bg-[#F7F8FA] border border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs"
        >
          <div className="text-left">
            <h4 className="text-sm sm:text-base font-extrabold text-[#111111] flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-[#C59B27]" />
              Still have a specific question about your project?
            </h4>
            <p className="text-xs sm:text-sm text-[#555555] mt-0.5">
              Talk directly with founder Maitri Mehta and receive a tailored growth analysis.
            </p>
          </div>
          <button
            onClick={onContactClick}
            className="px-6 py-3 rounded-xl text-xs font-extrabold text-white bg-[#0A0A0A] hover:bg-[#1a1a1a] border border-[#D4AF37] shadow-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all shrink-0 cursor-pointer"
          >
            Ask Founder Directly
          </button>
        </motion.div>
      </div>
    </section>
  );
};
