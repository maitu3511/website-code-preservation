import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Search,
  TrendingUp,
  Target,
  Share2,
  Code2,
  Palette,
  FileText,
  Sparkles,
  Zap,
} from 'lucide-react';

/**
 * ServicesHeroAnimation - Connected Digital Services 3D Hero
 * A futuristic but clean white hero representing connected digital services:
 * - Connected 3D nodes & thin animated constellation lines
 * - Floating service modules representing: SEO, Digital Marketing, Ads, Social Media, Web Development, Branding, Content
 * - Nodes gently float and oscillate on individual smooth paths
 * - Minimal, sophisticated, 100% white/light aesthetic with pristine text readability
 */

interface ServiceNode {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  x: number; // percentage in view
  y: number;
  color: string;
  bgColor: string;
  borderColor: string;
  delay: number;
}

export const ServicesHeroAnimation: React.FC = () => {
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

  // 7 explicit services specified in instructions:
  // SEO, Digital Marketing, Ads, Social Media, Web Development, Branding, Content
  const serviceNodes: ServiceNode[] = [
    {
      id: 'web-dev',
      name: 'Web Development',
      icon: Code2,
      x: 18,
      y: 28,
      color: 'text-[#1E5FFF]',
      bgColor: 'bg-blue-50/90',
      borderColor: 'border-blue-200/80',
      delay: 0,
    },
    {
      id: 'seo',
      name: 'SEO & Search',
      icon: Search,
      x: 82,
      y: 26,
      color: 'text-[#7C3AED]',
      bgColor: 'bg-purple-50/90',
      borderColor: 'border-purple-200/80',
      delay: 0.4,
    },
    {
      id: 'marketing',
      name: 'Digital Marketing',
      icon: TrendingUp,
      x: 12,
      y: 70,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50/90',
      borderColor: 'border-emerald-200/80',
      delay: 0.8,
    },
    {
      id: 'ads',
      name: 'Paid Ads (PPC)',
      icon: Target,
      x: 85,
      y: 68,
      color: 'text-[#D4AF37]',
      bgColor: 'bg-amber-50/90',
      borderColor: 'border-amber-200/80',
      delay: 1.2,
    },
    {
      id: 'branding',
      name: 'Branding & UI/UX',
      icon: Palette,
      x: 28,
      y: 84,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50/90',
      borderColor: 'border-pink-200/80',
      delay: 1.6,
    },
    {
      id: 'social',
      name: 'Social Media',
      icon: Share2,
      x: 72,
      y: 84,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50/90',
      borderColor: 'border-indigo-200/80',
      delay: 2.0,
    },
    {
      id: 'content',
      name: 'Content & Copy',
      icon: FileText,
      x: 50,
      y: 16,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50/90',
      borderColor: 'border-cyan-200/80',
      delay: 2.4,
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Soft Luminous Ambient Glow Spots on Light Background */}
      <div className="absolute top-1/4 left-1/4 w-[480px] h-[480px] rounded-full bg-[#1E5FFF]/6 blur-[110px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-[#D4AF37]/7 blur-[110px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#7C3AED]/5 blur-[90px]" />

      {/* Subtle Micro-Dot Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(#1E5FFF 1.2px, transparent 1.2px)`,
          backgroundSize: '30px 30px',
        }}
      />

      {/* 3D Network Layer with Parallax */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 12}px, ${mousePos.y * 10}px, 0)`,
        }}
      >
        {/* Animated Connected Constellation Lines (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <defs>
            <linearGradient id="svcLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E5FFF" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.4" />
            </linearGradient>
            <radialGradient id="pulseGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Central Orbit Anchor Ring */}
          <circle cx="500" cy="300" r="160" stroke="#1E5FFF" strokeWidth="1" strokeDasharray="6 6" opacity="0.15" />
          <circle cx="500" cy="300" r="260" stroke="#7C3AED" strokeWidth="1" strokeDasharray="4 8" opacity="0.12" />

          {/* Connected Lines to Central Hub */}
          <line x1="180" y1="170" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
          <line x1="820" y1="160" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
          <line x1="120" y1="420" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.4" />
          <line x1="850" y1="410" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.4" />
          <line x1="280" y1="500" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.4" />
          <line x1="720" y1="500" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.4" />
          <line x1="500" y1="100" x2="500" y2="300" stroke="url(#svcLineGrad)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.45" />

          {/* Cross-Service Interconnections */}
          <line x1="180" y1="170" x2="500" y2="100" stroke="#1E5FFF" strokeWidth="1" strokeDasharray="2 4" opacity="0.3" />
          <line x1="500" y1="100" x2="820" y2="160" stroke="#7C3AED" strokeWidth="1" strokeDasharray="2 4" opacity="0.3" />
          <line x1="180" y1="170" x2="120" y2="420" stroke="#1E5FFF" strokeWidth="1" strokeDasharray="2 4" opacity="0.25" />
          <line x1="820" y1="160" x2="850" y2="410" stroke="#D4AF37" strokeWidth="1" strokeDasharray="2 4" opacity="0.25" />
          <line x1="120" y1="420" x2="280" y2="500" stroke="#10B981" strokeWidth="1" strokeDasharray="2 4" opacity="0.25" />
          <line x1="850" y1="410" x2="720" y2="500" stroke="#6366F1" strokeWidth="1" strokeDasharray="2 4" opacity="0.25" />
        </svg>

        {/* ====================================================================
            7 FLOATING CONNECTED DIGITAL SERVICE MODULES (Desktops & Tablets)
            ==================================================================== */}
        <div className="hidden md:block">
          {serviceNodes.map((node) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                animate={{
                  y: [-5, 5, -5],
                  rotate: [0, 1.2, 0],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: node.delay,
                }}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className={`absolute z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl ${node.bgColor} backdrop-blur-md border ${node.borderColor} shadow-[0_6px_20px_rgba(0,0,0,0.04)]`}
              >
                <div className={`w-6 h-6 rounded-lg bg-white shadow-2xs flex items-center justify-center ${node.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-bold text-[#111111] whitespace-nowrap">
                  {node.name}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-40 animate-pulse" />
              </motion.div>
            );
          })}
        </div>

        {/* Small floating connection particles */}
        <div className="absolute top-1/3 left-1/3 w-2 h-2 rounded-full bg-[#1E5FFF]/50 animate-pulse" />
        <div className="absolute top-1/2 right-1/3 w-2 h-2 rounded-full bg-[#7C3AED]/50 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/2 w-2 h-2 rounded-full bg-[#D4AF37]/50 animate-pulse" />
      </div>

      {/* Smooth bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-[#F7F8FA] to-transparent pointer-events-none" />
    </div>
  );
};
