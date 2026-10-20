import React from 'react';
import { Rocket, Sparkles, Phone, ArrowRight, Clock, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import digitalAccelerationBg from '../assets/images/digital_acceleration_bg_1788414664827.jpg';
import { SlideUpText } from './AnimatedHeadings';
import { motion } from 'motion/react';

interface CtaBannerProps {
  onRequestProposal: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onRequestProposal }) => {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0A0A]">
      {/* Background Digital Acceleration Graphic Asset */}
      <motion.div
        initial={{ opacity: 0.2, scale: 0.96 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src={digitalAccelerationBg}
          alt="Digital Acceleration Warp Speed Streams"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/75 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
      </motion.div>

      {/* Ambient Lighting Orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#1E5FFF]/20 rounded-full blur-[130px] pointer-events-none animate-pulse-glow" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-[130px] pointer-events-none animate-pulse-glow" />

      {/* Subtle Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#D4AF37 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 sm:p-14 rounded-3xl bg-[#0F1118]/90 backdrop-blur-md border-2 border-[#D4AF37]/60 shadow-[0_25px_65px_rgba(0,0,0,0.9)] relative overflow-hidden"
        >
          {/* Internal card background texture */}
          <div className="absolute inset-0 pointer-events-none -z-10 opacity-30">
            <img
              src={digitalAccelerationBg}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent" />
          </div>

          {/* Subtle gold corner accent line */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl from-[#D4AF37]/30 to-transparent pointer-events-none" />

          <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">
            {/* Centered Heading */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/80 border border-[#D4AF37]/60 mb-4 shadow-sm">
                <Rocket className="w-4 h-4 text-[#F5D97A]" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#F5D97A]">
                  Launch Your Digital Acceleration
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight text-center">
                Ready to Outpace the Competition with{' '}
                <SlideUpText
                  words={[
                    'SMD Nexa Solution?',
                    'Speed & Modern Tech?',
                    'Sub-Second Web Speed?',
                    'Unstoppable ROI?',
                  ]}
                  interval={2600}
                  gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#F5D97A] via-[#D4AF37] to-white"
                />
              </h2>
            </motion.div>

            {/* Supporting Text Centered */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed text-center">
                Whether you need a complete web application overhaul, an aggressive SEO takeover,
                or a scalable multi-channel ad engine, we engineer every solution for measurable profit.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F5D97A]" />
                  <span>Proposal delivered within 24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#F5D97A]" />
                  <span>Complimentary Technical & SEO Audit</span>
                </div>
              </div>
            </motion.div>

            {/* Centered Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
            >
              <motion.button
                id="cta-request-proposal-btn"
                onClick={onRequestProposal}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto group relative overflow-hidden px-8 py-4 rounded-2xl font-extrabold text-sm sm:text-base text-[#0A0A0A] bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] animate-shimmer hover:brightness-105 transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.45)] cursor-pointer text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#0A0A0A]" />
                  <span>Schedule Discovery Call</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </span>
              </motion.button>

              <motion.a
                href={`tel:${COMPANY_INFO.phone}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl font-bold text-sm sm:text-base text-white text-center bg-[#0A0A0A]/90 hover:bg-black border border-[#D4AF37]/50 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Phone className="w-4 h-4 text-[#F5D97A]" />
                <span>Call Founder Directly: {COMPANY_INFO.phone}</span>
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
