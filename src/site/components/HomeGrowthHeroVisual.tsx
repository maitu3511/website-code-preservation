import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Sparkles,
  Zap,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  BarChart3,
  Search,
  Code2
} from 'lucide-react';

export const HomeGrowthHeroVisual: React.FC = () => {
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
    <div className="relative w-full max-w-[540px] mx-auto lg:max-w-none h-[400px] sm:h-[460px] flex items-center justify-center select-none">
      {/* Soft Multi-Layered Radial Ambient Glows */}
      <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-[#1E5FFF]/15 via-[#7C3AED]/12 to-[#D4AF37]/10 blur-[90px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-blue-400/10 blur-[80px] pointer-events-none" />

      {/* 3D Isometric Interactive Canvas Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          perspective: 1100,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Tilting Parallax Base Frame */}
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out"
          style={{
            transform: `rotateY(${mousePos.x * 9}deg) rotateX(${-mousePos.y * 9}deg)`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Circular Ground Telemetry Grid Rings */}
          <div className="absolute w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full border border-dashed border-[#1E5FFF]/20 animate-[spin_60s_linear_infinite]" />
          <div className="absolute w-[240px] sm:w-[310px] h-[240px] sm:h-[310px] rounded-full border border-dotted border-[#7C3AED]/25 animate-[spin_40s_linear_infinite_reverse]" />
          <div className="absolute w-[160px] sm:w-[200px] h-[160px] sm:h-[200px] rounded-full border border-[#D4AF37]/20" />

          {/* Connected Thin Vector Constellation Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 540 460" fill="none">
            {/* Ambient Growth Baseline Curve */}
            <path
              d="M 90 340 C 180 320, 240 260, 310 190 C 370 130, 420 100, 460 70"
              stroke="url(#growthGradient)"
              strokeWidth="3"
              strokeDasharray="6 4"
              className="opacity-75"
            />
            {/* Shimmering Linear Area Fill */}
            <path
              d="M 90 340 C 180 320, 240 260, 310 190 C 370 130, 420 100, 460 70 L 460 380 L 90 380 Z"
              fill="url(#growthAreaGradient)"
              className="opacity-30"
            />
            {/* Dynamic Connection Beams Between Metric Nodes */}
            <line x1="140" y1="280" x2="270" y2="210" stroke="#7C3AED" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
            <line x1="270" y1="210" x2="410" y2="120" stroke="#1E5FFF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
            <line x1="270" y1="210" x2="360" y2="310" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />

            <defs>
              <linearGradient id="growthGradient" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E5FFF" />
                <stop offset="50%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#D4AF37" />
              </linearGradient>
              <linearGradient id="growthAreaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1E5FFF" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.0" />
              </linearGradient>
            </defs>
          </svg>

          {/* =========================================================
              CENTRAL 3D ISOMETRIC GROWTH CHART & DATA BARS
              ========================================================= */}
          <div
            className="relative z-10 w-64 sm:w-80 h-52 sm:h-64 p-4 rounded-3xl bg-white/85 backdrop-blur-xl border border-slate-200/90 shadow-[0_20px_50px_rgba(30,95,255,0.12)] transition-transform duration-300"
            style={{
              transform: 'translateZ(30px)',
            }}
          >
            {/* Card Header with Live Telemetry Pill */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="text-[11px] font-bold text-[#111111] uppercase tracking-wider">
                  Live Growth Engine
                </span>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +340% ROAS
              </span>
            </div>

            {/* Layered 3D Upward Growth Graph Bars */}
            <div className="flex items-end justify-between h-28 sm:h-36 pt-2 px-1 gap-2.5">
              {[
                { label: 'Q1', height: '35%', color: 'from-blue-200 to-blue-400' },
                { label: 'Q2', height: '52%', color: 'from-blue-400 to-indigo-500' },
                { label: 'Q3', height: '74%', color: 'from-indigo-500 to-purple-600' },
                { label: 'Q4', height: '94%', color: 'from-purple-600 to-[#D4AF37]' },
              ].map((bar, i) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <div className="w-full relative group">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: bar.height }}
                      transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease: 'easeOut' }}
                      className={`w-full rounded-xl bg-gradient-to-t ${bar.color} shadow-sm relative overflow-hidden`}
                    >
                      {/* Top Highlight Shimmer */}
                      <div className="absolute top-0 inset-x-0 h-1.5 bg-white/70 rounded-t-xl" />
                    </motion.div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400">{bar.label}</span>
                </div>
              ))}
            </div>

            {/* Bottom Status Metric */}
            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-[#1E5FFF]" /> Sub-second Velocity
              </span>
              <span className="font-bold text-[#1E5FFF]">99.4% CSAT</span>
            </div>
          </div>

          {/* =========================================================
              FLOATING GLASS ANALYTICS ELEMENT 1 (Top-Right)
              ========================================================= */}
          <motion.div
            animate={{
              y: [-6, 6, -6],
              rotate: [0, 1.5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-4 sm:top-2 -right-4 sm:-right-6 z-20 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_32px_rgba(124,58,237,0.14)] flex items-center gap-2.5"
            style={{
              transform: 'translateZ(60px)',
            }}
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center text-white shadow-xs">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Scale Multiple</div>
              <div className="text-xs sm:text-sm font-extrabold text-[#111111] flex items-center gap-1">
                4.8x Multiplier <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              </div>
            </div>
          </motion.div>

          {/* =========================================================
              FLOATING GLASS ANALYTICS ELEMENT 2 (Bottom-Left)
              ========================================================= */}
          <motion.div
            animate={{
              y: [6, -6, 6],
              rotate: [0, -1.5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.6,
            }}
            className="absolute -bottom-4 sm:bottom-4 -left-4 sm:-left-6 z-20 px-3.5 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_12px_32px_rgba(30,95,255,0.14)] flex items-center gap-2.5"
            style={{
              transform: 'translateZ(50px)',
            }}
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#1E5FFF] to-cyan-500 flex items-center justify-center text-white shadow-xs">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-slate-400">Site Speed Score</div>
              <div className="text-xs sm:text-sm font-extrabold text-[#111111]">
                99/100 Lighthouse
              </div>
            </div>
          </motion.div>

          {/* =========================================================
              FLOATING DATA NODE 3: Organic Traffic Node (Top-Left)
              ========================================================= */}
          <motion.div
            animate={{
              y: [-4, 5, -4],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
            className="absolute top-10 sm:top-12 left-0 sm:left-2 z-10 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-1.5 text-[11px] font-bold text-[#111111]"
            style={{ transform: 'translateZ(40px)' }}
          >
            <Search className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>AI Search Visibility</span>
          </motion.div>

          {/* =========================================================
              FLOATING DATA NODE 4: Modern Web Stack (Bottom-Right)
              ========================================================= */}
          <motion.div
            animate={{
              y: [5, -5, 5],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.5,
            }}
            className="absolute bottom-10 sm:bottom-12 right-0 sm:right-2 z-10 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-1.5 text-[11px] font-bold text-[#111111]"
            style={{ transform: 'translateZ(45px)' }}
          >
            <Code2 className="w-3.5 h-3.5 text-[#1E5FFF]" />
            <span>Next.js • React • TS</span>
          </motion.div>

          {/* Small Floating Luminous Particles */}
          <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-[#1E5FFF]/60 blur-[1px] animate-pulse" />
          <div className="absolute bottom-1/3 right-1/4 w-2.5 h-2.5 rounded-full bg-[#7C3AED]/60 blur-[1px] animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 rounded-full bg-[#D4AF37]/70 blur-[1px] animate-pulse" />
          <div className="absolute bottom-1/4 left-1/3 w-2 h-2 rounded-full bg-cyan-400/60 blur-[1px] animate-pulse" />
        </div>
      </motion.div>
    </div>
  );
};
