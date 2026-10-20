import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Check, ShieldCheck, Zap, Crown, ArrowUpRight } from 'lucide-react';

export const PricingGlassHeroVisual: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[260px] sm:h-[300px] flex items-center justify-center select-none overflow-visible mt-6">
      {/* Soft Ambient Gold & Blue Refraction Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-48 bg-gradient-to-tr from-[#1E5FFF]/12 via-[#7C3AED]/8 to-[#D4AF37]/15 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1 inset-x-20 h-10 bg-gradient-to-t from-slate-200/40 to-transparent blur-lg rounded-full pointer-events-none" />

      {/* 3D Perspective Stage */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out"
        style={{
          perspective: 1100,
          transformStyle: 'preserve-3d',
          transform: `rotateY(${mousePos.x * 7}deg) rotateX(${-mousePos.y * 7}deg)`,
        }}
      >
        {/* =================================================================
            LEFT GLASS CARD (Starter Tier - Slightly angled & offset)
            ================================================================= */}
        <motion.div
          animate={{
            y: [-4, 4, -4],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="hidden sm:block absolute left-4 md:left-12 z-10 w-52 p-4 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_16px_40px_rgba(30,95,255,0.08)] text-left"
          style={{
            transform: 'translateZ(-20px) rotateY(12deg)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Essential</span>
            <Zap className="w-3.5 h-3.5 text-[#1E5FFF]" />
          </div>
          <div className="text-xl font-black text-[#111111]">$499<span className="text-xs font-medium text-slate-400">/mo</span></div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">High-Converting Launch</div>
          <div className="mt-3 pt-2.5 border-t border-slate-100/80 space-y-1 text-[10px] text-slate-600">
            <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-500" /> Core Web Speed</div>
            <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-500" /> 100% Code Ownership</div>
          </div>
        </motion.div>

        {/* =================================================================
            CENTER GLASS CARD (Growth / Pro Tier - Primary Elevated Hero)
            ================================================================= */}
        <motion.div
          animate={{
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.2,
          }}
          className="relative z-30 w-64 sm:w-72 p-5 rounded-3xl bg-gradient-to-b from-white/95 via-white/85 to-white/95 backdrop-blur-2xl border-2 border-[#D4AF37]/40 shadow-[0_25px_60px_rgba(212,175,55,0.18)] text-left overflow-hidden"
          style={{
            transform: 'translateZ(40px)',
          }}
        >
          {/* Shimmer / Gleam Effect passing across glass surface */}
          <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/40 to-transparent rotate-45 animate-[shimmer_7s_infinite] pointer-events-none" />

          {/* Top Badge */}
          <div className="flex items-center justify-between mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#D4AF37]/20 to-[#F59E0B]/20 text-[#B45309] border border-[#D4AF37]/30 text-[10px] font-extrabold flex items-center gap-1">
              <Crown className="w-3 h-3 text-[#D4AF37]" /> Most Popular
            </span>
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Zero Hidden Fees
            </span>
          </div>

          <div className="text-2xl sm:text-3xl font-black text-[#111111] tracking-tight">
            $1,299<span className="text-xs font-semibold text-slate-400">/mo</span>
          </div>
          <div className="text-xs font-bold text-[#1E5FFF] mt-0.5">Scale & Velocity Growth</div>
          <div className="text-[11px] text-slate-500 mt-1">Full-stack web, SEO domination & AI search visibility</div>

          <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-1.5 text-[11px] font-medium text-slate-700">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </div>
              <span>Custom Web Architecture</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </div>
              <span>End-to-End AEO / GEO Ranking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Check className="w-2.5 h-2.5" />
              </div>
              <span>Dedicated Senior Dev & Strategist</span>
            </div>
          </div>
        </motion.div>

        {/* =================================================================
            RIGHT GLASS CARD (Enterprise Tier - Slightly angled & offset)
            ================================================================= */}
        <motion.div
          animate={{
            y: [4, -4, 4],
          }}
          transition={{
            duration: 5.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          }}
          className="hidden sm:block absolute right-4 md:right-12 z-10 w-52 p-4 rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_16px_40px_rgba(124,58,237,0.08)] text-left"
          style={{
            transform: 'translateZ(-20px) rotateY(-12deg)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Enterprise</span>
            <ShieldCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
          </div>
          <div className="text-xl font-black text-[#111111]">$2,999<span className="text-xs font-medium text-slate-400">/mo</span></div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">Dedicated Digital Squad</div>
          <div className="mt-3 pt-2.5 border-t border-slate-100/80 space-y-1 text-[10px] text-slate-600">
            <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-500" /> Sub-second SLAs</div>
            <div className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-500" /> Direct Executive Access</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
