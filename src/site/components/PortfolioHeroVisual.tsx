import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ExternalLink,
  Laptop,
  Smartphone,
  TrendingUp,
  Award,
  Layers,
  Sparkles,
  CheckCircle,
} from 'lucide-react';

export const PortfolioHeroVisual: React.FC = () => {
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
    <div className="relative w-full max-w-5xl mx-auto h-[320px] sm:h-[380px] lg:h-[420px] flex items-center justify-center select-none overflow-visible mt-6 sm:mt-8">
      {/* Soft Ambient Under-Glow & Floor Reflection */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-56 bg-gradient-to-tr from-[#1E5FFF]/20 via-[#7C3AED]/20 to-[#D4AF37]/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-2 inset-x-12 h-16 bg-gradient-to-t from-[#7C3AED]/20 via-[#1E5FFF]/15 to-transparent blur-xl rounded-full pointer-events-none" />

      {/* 3D Interactive Stage Container */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out"
        style={{
          perspective: 1200,
          transformStyle: 'preserve-3d',
          transform: `rotateY(${mousePos.x * 6}deg) rotateX(${-mousePos.y * 6}deg)`,
        }}
      >
        {/* =================================================================
            CENTRAL DESKTOP BROWSER MOCKUP (Center layer)
            ================================================================= */}
        <motion.div
          animate={{
            y: [-6, 6, -6],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative z-20 w-[300px] sm:w-[460px] md:w-[560px] rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_25px_60px_rgba(30,95,255,0.12)] overflow-hidden"
          style={{
            transform: 'translateZ(20px)',
          }}
        >
          {/* Browser Window Bar */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-2.5 bg-slate-50 border-b border-slate-200/80">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="px-3 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] text-slate-500 font-mono flex items-center gap-1">
              <span>https://</span>
              <span className="text-slate-800 font-medium">client-enterprise.io</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <Laptop className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Browser Inner Wireframe / Visual */}
          <div className="p-3 sm:p-5 bg-gradient-to-b from-white to-slate-50/50">
            <div className="flex items-center justify-between mb-3">
              <div className="space-y-1">
                <div className="h-2.5 w-24 bg-[#1E5FFF]/30 rounded-sm" />
                <div className="h-1.5 w-36 bg-slate-200 rounded-sm" />
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 text-[10px] font-bold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Live Production
              </span>
            </div>

            {/* Dashboard Mockup Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-3">
              <div className="p-2 sm:p-3 rounded-xl bg-white border border-slate-100 shadow-2xs">
                <div className="text-[9px] text-slate-400 font-semibold uppercase">Organic Lift</div>
                <div className="text-xs sm:text-base font-black text-[#1E5FFF]">+380%</div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white border border-slate-100 shadow-2xs">
                <div className="text-[9px] text-slate-400 font-semibold uppercase">Page Speed</div>
                <div className="text-xs sm:text-base font-black text-emerald-600">0.8s LCP</div>
              </div>
              <div className="p-2 sm:p-3 rounded-xl bg-white border border-slate-100 shadow-2xs">
                <div className="text-[9px] text-slate-400 font-semibold uppercase">Conversion</div>
                <div className="text-xs sm:text-base font-black text-[#7C3AED]">5.4x Avg</div>
              </div>
            </div>

            {/* Visual Spline Wave Line */}
            <div className="h-12 sm:h-16 w-full rounded-xl bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 p-2 flex items-end">
              <svg className="w-full h-full" viewBox="0 0 400 60" fill="none">
                <path
                  d="M 0 50 C 70 45, 120 20, 180 35 C 240 50, 300 10, 400 5"
                  stroke="#1E5FFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* =================================================================
            FLOATING MOBILE DEVICE MOCKUP (Left layer, deeper Z)
            ================================================================= */}
        <motion.div
          animate={{
            y: [8, -8, 8],
            rotate: [-4, -1, -4],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
          className="absolute -left-2 sm:left-4 lg:left-12 bottom-4 sm:bottom-6 z-30 w-36 sm:w-44 rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_20px_45px_rgba(124,58,237,0.18)] p-2"
          style={{
            transform: 'translateZ(70px)',
          }}
        >
          {/* Mobile Speaker & Camera Notch */}
          <div className="w-10 h-2 rounded-full bg-slate-200 mx-auto mb-2" />
          <div className="rounded-2xl bg-gradient-to-b from-indigo-50 to-white p-2.5 border border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <Smartphone className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span className="text-[9px] font-bold text-slate-400">App 2.0</span>
            </div>
            <div className="h-2 w-16 bg-[#7C3AED]/40 rounded-sm mb-1" />
            <div className="h-1.5 w-20 bg-slate-200 rounded-sm mb-2" />
            <div className="h-10 rounded-lg bg-gradient-to-tr from-[#7C3AED] to-[#A855F7] text-white p-1.5 flex flex-col justify-end">
              <span className="text-[8px] opacity-80">Mobile ROAS</span>
              <span className="text-xs font-black">+420%</span>
            </div>
          </div>
        </motion.div>

        {/* =================================================================
            FLOATING REPUTATION / ROI GLASS BADGE (Right layer)
            ================================================================= */}
        <motion.div
          animate={{
            y: [-8, 8, -8],
            rotate: [2, -2, 2],
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
          className="absolute -right-2 sm:right-4 lg:right-12 top-4 sm:top-8 z-30 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_20px_45px_rgba(212,175,55,0.18)] flex items-center gap-3"
          style={{
            transform: 'translateZ(60px)',
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#F59E0B] text-white flex items-center justify-center shadow-sm">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" /> Verified Results
            </div>
            <div className="text-sm sm:text-base font-extrabold text-[#111111]">
              $2.4M+ ARR Generated
            </div>
          </div>
        </motion.div>

        {/* =================================================================
            FLOATING GLASS LAYER CARD (Bottom-Right layer)
            ================================================================= */}
        <motion.div
          animate={{
            y: [5, -7, 5],
          }}
          transition={{
            duration: 5.8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.6,
          }}
          className="absolute right-8 sm:right-20 -bottom-3 sm:bottom-0 z-20 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-xs flex items-center gap-2 text-xs font-bold text-[#111111]"
          style={{
            transform: 'translateZ(35px)',
          }}
        >
          <Layers className="w-3.5 h-3.5 text-[#1E5FFF]" />
          <span>Multi-Device Responsive Design</span>
        </motion.div>
      </div>
    </div>
  );
};
