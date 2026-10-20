import React from 'react';
import { Sparkles, Check, Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data';
import { useData } from '../context/DataContext';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FounderSpotlightProps {
  onOpenProposal?: () => void;
}

export const FounderSpotlight: React.FC<FounderSpotlightProps> = ({ onOpenProposal }) => {
  const { founderInfo } = useData();

  return (
    <section
      id="founder-spotlight"
      data-founder-spotlight="true"
      data-founder-box="true"
      data-no-particles="true"
      className="relative z-20 py-8 sm:py-10 bg-gradient-to-b from-[#f9fafc] to-white border-b border-slate-200/80 overflow-hidden"
    >
      {/* Soft Ambient Radial Accents */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[200px] bg-gradient-to-b from-[#7C3AED]/5 to-transparent blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[200px] bg-gradient-to-t from-[#1E5FFF]/5 to-transparent blur-3xl pointer-events-none z-0" />

      {/* Horizontally Wide Container (Side ki or lamba, niche ki or compact) */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full"
        data-founder-box="true"
        data-no-particles="true"
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          data-founder-card="true"
          data-founder-box="true"
          data-team-card="true"
          data-no-particles="true"
          className="founder-spotlight-card rounded-3xl bg-gradient-to-b from-[#0F1117] via-[#0A0C10] to-[#07080B] text-white p-5 sm:p-7 lg:p-8 border-2 border-purple-500/40 shadow-xl relative z-30 overflow-hidden w-full"
        >
          {/* Subtle Ambient Glow inside Card (Kept strictly in background at z-0) */}
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-gradient-to-br from-[#7C3AED]/15 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-gradient-to-tr from-[#1E5FFF]/15 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

          {/* Wide Horizontal Flex/Grid Layout - all content strictly layered in relative z-10 */}
          <div className="relative z-10 flex flex-col lg:flex-row items-center lg:items-center gap-6 sm:gap-8 lg:gap-10">
            {/* Left Column: Founder Photo (Compact vertical height, balanced width) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0 flex items-center justify-center"
            >
              <div className="relative w-44 sm:w-52 lg:w-60 aspect-[4/5] max-h-[300px] rounded-2xl p-[2.5px] bg-gradient-to-tr from-[#7C3AED] via-[#9333EA] to-[#06B6D4] shadow-[0_12px_36px_rgba(124,58,237,0.3)] shrink-0 overflow-hidden group">
                {founderInfo?.image ? (
                  <img
                    src={founderInfo.image}
                    alt={COMPANY_INFO.founder}
                    className="w-full h-full object-cover object-top rounded-[14px] transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full rounded-[14px] bg-gradient-to-b from-[#1f1638] to-[#0e0a1b] flex flex-col items-center justify-center font-black text-4xl text-[#C4B5FD]">
                    <span>MM</span>
                    <span className="text-[10px] font-semibold text-purple-300 mt-1 tracking-widest uppercase">Maitri Mehta</span>
                  </div>
                )}

                {/* Gradient Scrim at bottom of photo with Founder Name Badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none rounded-[14px]" />
                
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-center z-10 pointer-events-none">
                  <span className="px-3.5 py-1 rounded-full bg-black/80 backdrop-blur-md text-xs font-black text-white border border-white/20 shadow-md tracking-wide">
                    {COMPANY_INFO.founder}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Main Heading, Stacked Identity, Vision & Actions */}
            <div className="flex-1 flex flex-col justify-between space-y-3.5 w-full">
              {/* Main Large Heading: Animated from RIGHT to LEFT */}
              <motion.div
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
                    Founder Spotlight
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                    <Check className="w-3 h-3" />
                    <span>Verified Executive Leadership</span>
                  </span>
                </div>

                {/* Stacked Identity: Founder Name -> Founder & Managing Director -> Company Name */}
                <div className="space-y-0.5 mb-3 pt-1 border-t border-white/10">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {COMPANY_INFO.founder}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#C4B5FD]">
                    Founder & Managing Director
                  </p>
                  <p className="text-xs text-neutral-300 font-medium">
                    SMD Nexa Solution Pvt Ltd
                  </p>
                </div>

                {/* Credentials & Location Tags */}
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-white text-[11px] font-semibold border border-white/10">
                    10+ Yrs Track Record
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-white/10 text-white text-[11px] font-semibold border border-white/10">
                    1,100+ Delivered
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-purple-900/35 text-purple-200 text-[11px] font-semibold border border-purple-500/30">
                    Halol, Gujarat & Global Remote
                  </span>
                </div>

                {/* Main Leadership Subheading */}
                <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  "No Agency Fluff. Direct Strategic Leadership on Every Single Project."
                </h4>

                {/* Founder Philosophy Quote */}
                <blockquote className="mt-2.5 text-xs sm:text-sm text-neutral-200 leading-relaxed italic border-l-2 border-[#7C3AED] pl-3 py-1 bg-white/[0.03] rounded-r-xl">
                  "{founderInfo?.philosophy || "Our philosophy is simple: we eliminate agency fluff and build digital assets that act as high-velocity growth engines. Every website we launch and every campaign we manage is treated with the same precision and obsession as our own business."}"
                </blockquote>

                {/* Bio Narrative */}
                <p className="mt-2 text-xs sm:text-[13px] text-neutral-300 leading-relaxed">
                  {founderInfo?.bio || "Spearheading strategic architecture, brand transformation, and engineering velocity across all client projects worldwide. You get direct access to executive technical leadership without middle-tier communication barriers."}
                </p>
              </motion.div>

              {/* Action Buttons (Strictly clean without phone number in WhatsApp button) - Animate BOTTOM to TOP */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="pt-2.5 border-t border-neutral-800/80 flex flex-wrap items-center gap-2.5"
              >
                <a
                  href="https://wa.me/918460107287"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4.5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-extrabold text-xs sm:text-sm transition-all shadow-md cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-slate-950" />
                  <span>WhatsApp Maitri Mehta</span>
                </a>

                <a
                  href={`tel:${founderInfo?.phone || COMPANY_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 border border-purple-500/50 text-white font-extrabold text-xs sm:text-sm transition-all shadow-md cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Phone className="w-3.5 h-3.5 text-white" />
                  <span>Call Directly</span>
                </a>

                {onOpenProposal && (
                  <button
                    type="button"
                    onClick={onOpenProposal}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs sm:text-sm transition-all border border-white/20 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
