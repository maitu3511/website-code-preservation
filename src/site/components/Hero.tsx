import React from 'react';
import {
  Send,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Zap,
  Code2
} from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { motion } from 'motion/react';
import { TypewriterText } from './TypewriterText';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroProps {
  onOpenProposal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenProposal }) => {
  return (
    <section id="home" data-hero-section="true" data-no-particles="true" className="page-hero-section relative pt-16 pb-12 md:pt-20 md:pb-16 overflow-hidden bg-white">
      {/* Background Ambience & Soft Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft Radial Gradients matching Logo: Electric Blue, Cyan & Magenta */}
        <div className="absolute -top-40 right-1/4 w-[750px] h-[500px] rounded-full bg-gradient-to-b from-[#0052FF]/12 via-[#7C3AED]/8 to-transparent blur-[120px]" />
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-[#00D2FF]/10 blur-[130px]" />
        <div className="absolute top-2/3 -right-40 w-[500px] h-[500px] rounded-full bg-[#D900FF]/10 blur-[130px]" />
        {/* Subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `radial-gradient(#0052FF 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        {/* Floating Telemetry Badges with Smooth Floating Motion (Hidden on mobile to preserve ergonomics) */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.3 },
            x: { duration: 0.6, delay: 0.3 },
            y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[#0052FF]/30 shadow-[0_8px_24px_rgba(0,82,255,0.15)] absolute -left-8 top-12 pointer-events-none z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0052FF] flex items-center justify-center font-bold">
            <Zap className="w-4 h-4 text-[#0052FF]" />
          </div>
          <div className="text-left">
            <span className="block text-[11px] font-bold text-[#060A1E] leading-tight font-heading">99.4% CSAT</span>
            <span className="block text-[9px] text-slate-500 font-medium">Verified Delivery</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0, y: [0, 9, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.4 },
            x: { duration: 0.6, delay: 0.4 },
            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }
          }}
          className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[#00D2FF]/40 shadow-[0_8px_24px_rgba(0,210,255,0.15)] absolute -right-8 top-16 pointer-events-none z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-cyan-50 text-[#00D2FF] flex items-center justify-center font-bold">
            <TrendingUp className="w-4 h-4 text-[#0052FF]" />
          </div>
          <div className="text-left">
            <span className="block text-[11px] font-bold text-[#060A1E] leading-tight font-heading">10x ROAS Funnels</span>
            <span className="block text-[9px] text-slate-500 font-medium">Targeted Growth</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.5 },
            x: { duration: 0.6, delay: 0.5 },
            y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 1 }
          }}
          className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-200/90 shadow-[0_8px_24px_rgba(16,185,129,0.12)] absolute -left-6 top-64 pointer-events-none z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-left">
            <span className="block text-[11px] font-bold text-[#060A1E] leading-tight font-heading">100% IP Handover</span>
            <span className="block text-[9px] text-slate-500 font-medium">Zero Lock-In</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.6 },
            x: { duration: 0.6, delay: 0.6 },
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }
          }}
          className="hidden xl:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-[#D900FF]/30 shadow-[0_8px_24px_rgba(217,0,255,0.15)] absolute -right-6 top-68 pointer-events-none z-20"
        >
          <div className="w-8 h-8 rounded-xl bg-purple-50 text-[#D900FF] flex items-center justify-center font-bold">
            <Code2 className="w-4 h-4 text-[#D900FF]" />
          </div>
          <div className="text-left">
            <span className="block text-[11px] font-bold text-[#060A1E] leading-tight font-heading">Sub-Second Code</span>
            <span className="block text-[9px] text-slate-500 font-medium">React & Next.js Core</span>
          </div>
        </motion.div>

        {/* =========================================================================
            STAGE 1: DIGITAL GROWTH HERO (Centered Layout)
            ========================================================================= */}
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          {/* Subheading / Recognition Badge (Animate from RIGHT to LEFT) */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-[#0052FF]/30 shadow-xs mb-5 hover:border-[#00D2FF] hover:scale-[1.02] transition-all cursor-default"
          >
            <Sparkles className="w-4 h-4 text-[#0052FF]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#060A1E] uppercase">
              Your Trusted Digital Growth Partner For
            </span>
          </motion.div>

          {/* Main Headline with Typewriter Animation (Dedicated 2-line layout prevents layout shifts) */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#060A1E] tracking-tight leading-[1.2] text-center"
          >
            <span className="block font-black">Digital Marketing &</span>
            <span className="block font-black bg-clip-text text-transparent bg-gradient-to-r from-[#00D2FF] via-[#0052FF] to-[#D900FF] mt-1 sm:mt-2 h-[1.3em] min-h-[1.3em] flex items-center justify-center">
              <span className="inline-block whitespace-nowrap">
                <TypewriterText
                  words={[
                    'Web Design',
                    'Mobile Apps',
                    'Brand Strategy',
                    'SEO & Growth',
                    'AI Automation'
                  ]}
                  typingSpeed={70}
                  deletingSpeed={40}
                  pauseDuration={2000}
                  cursorClassName="text-[#0052FF]"
                />
              </span>
            </span>
          </motion.h1>

          {/* Lead Paragraph (Animate BOTTOM to TOP) */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg md:text-xl text-[#444C66] max-w-3xl mx-auto leading-relaxed font-normal text-center"
          >
            Driven by quality craftsmanship and measurable business results,{' '}
            <strong className="text-[#060A1E] font-bold">{COMPANY_INFO.name}</strong> is a high-growth
            web design, software development, and performance digital marketing agency
            providing scalable, high-conversion solutions tailored for ambitious brands and business owners.
          </motion.p>

          {/* Dual Action Contact Capsule with "OR" (Compact Original Design) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex justify-center items-center w-full"
          >
            <div className="relative inline-flex flex-col sm:flex-row items-stretch sm:items-center bg-white p-1 rounded-3xl sm:rounded-full border border-slate-200/90 shadow-[0_8px_24px_rgba(0,82,255,0.08)] mx-auto hover:shadow-[0_10px_28px_rgba(0,82,255,0.15)] transition-shadow">
              {/* Left: Request Proposal Button (Logo Gradient) */}
              <button
                type="button"
                onClick={onOpenProposal}
                className="flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#0052FF] via-[#0D6EFD] to-[#7C3AED] hover:from-[#0042D9] hover:to-[#6D28D9] hover:scale-[1.02] active:scale-[0.98] text-white font-bold text-xs sm:text-sm transition-all duration-200 shadow-sm hover:shadow-[0_4px_16px_rgba(0,82,255,0.4)] cursor-pointer group"
              >
                <Send className="w-3.5 h-3.5 text-[#00F2FE] group-hover:translate-x-0.5 transition-transform" />
                <span>Request Proposal</span>
              </button>

              {/* Center: "OR" Badge Divider */}
              <div className="my-1 sm:my-0 sm:mx-1.5 flex items-center justify-center">
                <span className="w-6 h-6 rounded-full bg-[#f4f7ff] border border-blue-100 text-[10px] font-black text-[#0052FF] flex items-center justify-center select-none">
                  OR
                </span>
              </div>

              {/* Right: Chat with Us WhatsApp Button */}
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#060A1E] hover:bg-[#0A1035] hover:scale-[1.02] active:scale-[0.98] text-white font-bold text-xs sm:text-sm transition-all duration-200 border border-[#0052FF]/30 shadow-sm hover:shadow-[0_4px_16px_rgba(0,82,255,0.25)] group"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>Chat with Us</span>
              </a>
            </div>
          </motion.div>

          {/* Accreditation Badges Row (Subtle Scale + Fade-In Reveal) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full max-w-2xl mx-auto"
          >
            {/* Badge 1: Quality Driven & Modern Web */}
            <div className="bg-white/90 border border-purple-300/60 hover:border-[#06B6D4] rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:-translate-y-1 transition-all duration-200 cursor-default group">
              <div className="w-7 h-7 rounded-full bg-[#6b2e88]/10 text-[#6b2e88] flex items-center justify-center mb-1 font-black text-xs group-hover:scale-110 transition-transform">
                <Code2 className="w-4 h-4 text-[#6b2e88]" />
              </div>
              <div className="text-[9px] font-extrabold uppercase text-[#6b2e88] tracking-wider">Quality Driven</div>
              <div className="text-[11px] font-bold text-[#2a245c] mt-0.5">Modern Web</div>
            </div>

            {/* Badge 2: Google Partner */}
            <div className="bg-white/90 border border-purple-300/60 hover:border-[#06B6D4] rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:-translate-y-1 transition-all duration-200 cursor-default group">
              <div className="w-7 h-7 rounded-full bg-[#1E5FFF]/10 text-[#1E5FFF] flex items-center justify-center mb-1 font-black text-xs group-hover:scale-110 transition-transform">
                <span className="font-sans font-black text-xs">G</span>
              </div>
              <div className="text-[9px] font-extrabold uppercase text-[#1E5FFF] tracking-wider">Google Partner</div>
              <div className="text-[11px] font-bold text-[#2a245c] mt-0.5">Certified</div>
            </div>

            {/* Badge 3: Full-Service Digital */}
            <div className="bg-white/90 border border-purple-300/60 hover:border-[#06B6D4] rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:-translate-y-1 transition-all duration-200 cursor-default group">
              <div className="w-7 h-7 rounded-full bg-[#7C3AED]/15 text-[#7C3AED] flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                <Zap className="w-4 h-4 text-[#7C3AED]" />
              </div>
              <div className="text-[9px] font-extrabold uppercase text-[#7C3AED] tracking-wider">Full-Service</div>
              <div className="text-[11px] font-bold text-[#2a245c] mt-0.5">End-to-End</div>
            </div>

            {/* Badge 4: Top SEO 2026 */}
            <div className="bg-white/90 border border-purple-300/60 hover:border-[#06B6D4] rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:-translate-y-1 transition-all duration-200 cursor-default group">
              <div className="w-7 h-7 rounded-full bg-purple-50 text-[#6b2e88] flex items-center justify-center mb-1 font-bold group-hover:scale-110 transition-transform">
                <TrendingUp className="w-4 h-4 text-[#6b2e88]" />
              </div>
              <div className="text-[9px] font-extrabold uppercase text-[#6b2e88] tracking-wider">Top SEO</div>
              <div className="text-[11px] font-bold text-[#2a245c] mt-0.5">AEO Ready</div>
            </div>

            {/* Badge 5: 5.0 Rating */}
            <div className="col-span-2 sm:col-span-1 bg-white/90 border border-purple-300/60 hover:border-[#06B6D4] rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-2xs hover:shadow-[0_4px_16px_rgba(6,182,212,0.25)] hover:-translate-y-1 transition-all duration-200 cursor-default group">
              <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1 font-black text-xs group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-[9px] font-extrabold uppercase text-emerald-600 tracking-wider">5.0 Rating</div>
              <div className="text-[11px] font-bold text-[#2a245c] mt-0.5">Verified Reviews</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
