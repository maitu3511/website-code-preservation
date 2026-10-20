import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Sparkles, Cpu, Lightbulb, Compass, Share2 } from 'lucide-react';

export const KnowledgeHeroVisual: React.FC = () => {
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
    <div className="relative w-full max-w-3xl mx-auto h-[240px] sm:h-[280px] flex items-center justify-center select-none overflow-visible mt-5">
      {/* Soft Ambient Radiance on White Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-52 bg-gradient-to-tr from-[#1E5FFF]/10 via-[#7C3AED]/12 to-[#D4AF37]/12 rounded-full blur-[85px] pointer-events-none" />

      {/* 3D Knowledge Sphere & AI-inspired Geometry */}
      <div
        className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out"
        style={{
          perspective: 1100,
          transform: `rotateY(${mousePos.x * 8}deg) rotateX(${-mousePos.y * 8}deg)`,
        }}
      >
        {/* Central Kinetic Knowledge Sphere & Brain-inspired Geometry */}
        <div className="relative w-48 sm:w-60 h-48 sm:h-60 flex items-center justify-center">
          {/* Geodesic Orbit Rings */}
          <div className="absolute inset-0 rounded-full border border-dashed border-[#7C3AED]/30 animate-[spin_50s_linear_infinite]" />
          <div className="absolute inset-3 rounded-full border border-dotted border-[#1E5FFF]/35 animate-[spin_35s_linear_infinite_reverse]" />
          <div className="absolute inset-7 rounded-full border border-[#D4AF37]/35 shadow-[0_0_25px_rgba(212,175,55,0.15)] animate-[spin_25s_linear_infinite]" />

          {/* SVG Neural Synapse Geometry */}
          <svg className="w-40 sm:w-48 h-40 sm:h-48" viewBox="0 0 160 160" fill="none">
            {/* Hexagonal Lattice */}
            <polygon
              points="80,15 136,47 136,113 80,145 24,113 24,47"
              stroke="#7C3AED"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              className="opacity-50"
            />
            <polygon
              points="80,35 119,57 119,103 80,125 41,103 41,57"
              stroke="#1E5FFF"
              strokeWidth="1.5"
              className="opacity-40"
            />

            {/* Neural Synapse Pathways */}
            <line x1="80" y1="15" x2="80" y2="145" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            <line x1="24" y1="47" x2="136" y2="113" stroke="#7C3AED" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
            <line x1="136" y1="47" x2="24" y2="113" stroke="#1E5FFF" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

            {/* Glowing Core with Golden/Violet center */}
            <circle cx="80" cy="80" r="14" fill="url(#coreGlowLight)" />
            <circle cx="80" cy="80" r="6" fill="#FFFFFF" />

            <defs>
              <radialGradient id="coreGlowLight" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="60%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#1E5FFF" stopOpacity="0.3" />
              </radialGradient>
            </defs>
          </svg>

          {/* Central Brain Icon Pill */}
          <div className="absolute w-8 h-8 rounded-full bg-white/95 backdrop-blur-md shadow-md border border-[#7C3AED]/30 flex items-center justify-center text-[#7C3AED] pointer-events-none">
            <Brain className="w-4 h-4" />
          </div>
        </div>

        {/* Floating Data Point 1 (Top-Right) */}
        <motion.div
          animate={{
            y: [-4, 4, -4],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute -top-1 sm:top-2 right-2 sm:right-6 px-3.5 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_25px_rgba(124,58,237,0.1)] flex items-center gap-2 text-xs font-bold text-[#111111]"
        >
          <div className="w-5 h-5 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center">
            <Cpu className="w-3 h-3" />
          </div>
          <span>AI & Neural Systems</span>
        </motion.div>

        {/* Floating Data Point 2 (Bottom-Left) */}
        <motion.div
          animate={{
            y: [4, -4, 4],
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.8,
          }}
          className="absolute -bottom-1 sm:bottom-2 left-2 sm:left-6 px-3.5 py-1.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_25px_rgba(30,95,255,0.1)] flex items-center gap-2 text-xs font-bold text-[#111111]"
        >
          <div className="w-5 h-5 rounded-lg bg-blue-50 text-[#1E5FFF] flex items-center justify-center">
            <Lightbulb className="w-3 h-3" />
          </div>
          <span>Continuous Mentorship</span>
        </motion.div>

        {/* Floating Data Point 3 (Top-Left) */}
        <motion.div
          animate={{
            y: [-3, 5, -3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1.4,
          }}
          className="hidden sm:flex absolute top-12 left-4 px-3 py-1 rounded-xl bg-white/90 backdrop-blur-xs border border-slate-200/80 shadow-2xs items-center gap-1.5 text-[10px] font-bold text-[#111111]"
        >
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          <span>Knowledge Synthesis</span>
        </motion.div>
      </div>
    </div>
  );
};
