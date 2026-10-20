import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Sparkles,
  TrendingUp,
  Cpu,
  Brain,
  Zap,
  Target,
  Compass,
  Layers,
  Code2,
  Share2,
} from 'lucide-react';

/**
 * AboutHeroCanvas - Animated 3D Knowledge & Creative Agency Hero Background
 *
 * Visual Direction based on Concept 5:
 * - 3D Knowledge Sphere & AI/Brain-inspired geometry with concentric orbital rings
 * - Smooth multi-layered floating elements with subtle continuous parallax
 * - Marketing & engineering shapes (data nodes, velocity glyphs, creative facets, floating particles)
 * - Slow, elegant, continuous looping without sudden jumps
 * - Predominantly white/light background preserving crystal-clear negative space around text
 * - Responsive & lightweight with full prefers-reduced-motion support
 */

export const AboutHeroCanvas: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Smooth mouse parallax listener
  useEffect(() => {
    if (prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      targetX = (e.clientX / innerWidth - 0.5) * 2;
      targetY = (e.clientY / innerHeight - 0.5) * 2;
    };

    const updateParallax = () => {
      // Smooth lerp for buttery parallax
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      setMousePos({ x: currentX, y: currentY });
      animFrameId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animFrameId = requestAnimationFrame(updateParallax);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animFrameId);
    };
  }, [prefersReducedMotion]);

  // Subtle organic canvas wave & floating ambient particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 1200);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Ambient floating dust particles
    interface Particle {
      x: number;
      y: number;
      radius: number;
      baseAlpha: number;
      speedY: number;
      amplitudeX: number;
      frequency: number;
      color: string;
      phase: number;
    }

    const colors = [
      'rgba(30, 95, 255, ',   // Brand Blue
      'rgba(139, 47, 232, ',  // Brand Purple
      'rgba(212, 175, 55, ',  // Subtle Gold
      'rgba(148, 163, 184, ', // Soft Slate
    ];

    const particles: Particle[] = Array.from({ length: 24 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.8 + 0.8,
      baseAlpha: Math.random() * 0.25 + 0.1,
      speedY: -(Math.random() * 0.35 + 0.15),
      amplitudeX: Math.random() * 18 + 8,
      frequency: Math.random() * 0.008 + 0.004,
      color: colors[i % colors.length],
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;

    const render = () => {
      time += 0.006;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle undulating wave bands across the lower section
      if (!prefersReducedMotion) {
        const ribbons = [
          {
            startY: height * 0.72,
            amp: 20,
            freq: 0.002,
            speed: 0.8,
            color1: 'rgba(30, 95, 255, 0.035)',
            color2: 'rgba(139, 47, 232, 0.015)',
          },
          {
            startY: height * 0.82,
            amp: 26,
            freq: 0.0016,
            speed: 1.1,
            color1: 'rgba(139, 47, 232, 0.025)',
            color2: 'rgba(212, 175, 55, 0.02)',
          },
        ];

        ribbons.forEach((ribbon) => {
          ctx.beginPath();
          ctx.moveTo(0, ribbon.startY);

          for (let x = 0; x <= width; x += 20) {
            const y =
              ribbon.startY +
              Math.sin(x * ribbon.freq + time * ribbon.speed) * ribbon.amp +
              Math.cos(x * 0.001 - time * 0.4) * (ribbon.amp * 0.5);
            ctx.lineTo(x, y);
          }

          ctx.lineTo(width, height);
          ctx.lineTo(0, height);
          ctx.closePath();

          const grad = ctx.createLinearGradient(0, ribbon.startY - ribbon.amp, width, height);
          grad.addColorStop(0, ribbon.color1);
          grad.addColorStop(1, ribbon.color2);
          ctx.fillStyle = grad;
          ctx.fill();
        });
      }

      // Draw drifting particles
      particles.forEach((p) => {
        if (!prefersReducedMotion) {
          p.y += p.speedY;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          }
        }

        const currentX = p.x + Math.sin(time * 60 * p.frequency + p.phase) * p.amplitudeX;
        ctx.beginPath();
        ctx.arc(currentX, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.baseAlpha})`;
        ctx.fill();
      });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* 1. Predominantly White/Light Ambient Radiance */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[420px] bg-gradient-to-r from-[#1E5FFF]/5 via-[#8B2FE8]/4 to-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* 2. Delicate Radial Atmospheric Glows behind flanks */}
      <div className="absolute -top-12 -left-12 w-96 h-96 bg-[#1E5FFF]/6 rounded-full blur-3xl" />
      <div className="absolute -bottom-16 -right-12 w-[420px] h-[420px] bg-[#D4AF37]/6 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-[#8B2FE8]/4 rounded-full blur-3xl" />

      {/* 3. Subtle Animated Canvas for Ambient Wave & Dust Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />

      {/* 4. LEFT FLANK: 3D Isometric Creative Geometry & Growth Velocity */}
      <div
        className="hidden md:block absolute top-1/2 left-4 lg:left-12 xl:left-20 -translate-y-1/2 transition-transform duration-700 ease-out"
        style={{
          transform: prefersReducedMotion
            ? 'translateY(-50%)'
            : `translate3d(${mousePos.x * -16}px, calc(-50% + ${mousePos.y * -12}px), 0)`,
          perspective: 1000,
        }}
      >
        <div className="relative w-56 lg:w-72 h-56 lg:h-72 flex items-center justify-center">
          {/* Subtle Outer Dashed Track */}
          <div
            className={`absolute inset-0 rounded-full border border-dashed border-[#1E5FFF]/20 ${
              prefersReducedMotion ? '' : 'animate-[spin_60s_linear_infinite]'
            }`}
          />

          {/* 3D Geometric Facet / Crystal Shape */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    rotateY: [0, 180, 360],
                    rotateX: [-8, 8, -8],
                    y: [-6, 6, -6],
                  }
            }
            transition={{
              rotateY: { duration: 32, repeat: Infinity, ease: 'linear' },
              rotateX: { duration: 12, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative w-36 lg:w-44 h-36 lg:h-44"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <svg className="w-full h-full drop-shadow-[0_12px_24px_rgba(30,95,255,0.08)]" viewBox="0 0 120 120" fill="none">
              {/* Outer Hex Prism */}
              <polygon
                points="60,10 105,35 105,85 60,110 15,85 15,35"
                fill="url(#leftPrismGrad)"
                stroke="#1E5FFF"
                strokeWidth="1.2"
                strokeOpacity="0.4"
              />
              {/* Inner Facet Lines */}
              <line x1="60" y1="10" x2="60" y2="110" stroke="#8B2FE8" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 3" />
              <line x1="15" y1="35" x2="105" y2="85" stroke="#1E5FFF" strokeWidth="1" strokeOpacity="0.25" />
              <line x1="15" y1="85" x2="105" y2="35" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.3" />

              {/* Core Node with Gold Accent */}
              <circle cx="60" cy="60" r="10" fill="url(#coreGoldGrad)" />
              <circle cx="60" cy="60" r="4" fill="#FFFFFF" />

              <defs>
                <linearGradient id="leftPrismGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="50%" stopColor="#F0F4FF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#E9D5FF" stopOpacity="0.4" />
                </linearGradient>
                <radialGradient id="coreGoldGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#D4AF37" />
                  <stop offset="70%" stopColor="#8B2FE8" />
                  <stop offset="100%" stopColor="#1E5FFF" stopOpacity="0.2" />
                </radialGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Floating Synergy Pill 1: Digital Velocity */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [-5, 7, -5],
                    rotate: [-1, 2, -1],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-3 -right-6 lg:-right-10 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_20px_rgba(30,95,255,0.08)] flex items-center gap-2 text-[11px] font-bold text-[#111111]"
          >
            <div className="w-5 h-5 rounded-full bg-blue-50 text-[#1E5FFF] flex items-center justify-center">
              <Zap className="w-3 h-3" />
            </div>
            <span>Digital Velocity</span>
          </motion.div>

          {/* Floating Synergy Pill 2: Empirical ROI */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [6, -6, 6],
                    rotate: [1, -1.5, 1],
                  }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.8,
            }}
            className="absolute -bottom-4 -left-2 lg:-left-6 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_20px_rgba(212,175,55,0.08)] flex items-center gap-2 text-[11px] font-bold text-[#111111]"
          >
            <div className="w-5 h-5 rounded-full bg-amber-50 text-[#D4AF37] flex items-center justify-center">
              <TrendingUp className="w-3 h-3" />
            </div>
            <span>Empirical Growth</span>
          </motion.div>

          {/* Geometric Drift Marker (Diamond) */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [-4, 6, -4],
                    rotate: [0, 90, 180, 270, 360],
                  }
            }
            transition={{
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
            }}
            className="absolute bottom-6 right-2 w-3.5 h-3.5 border border-[#D4AF37]/50 rotate-45 bg-white/60 shadow-xs"
          />
        </div>
      </div>

      {/* 5. RIGHT FLANK: 3D Knowledge Sphere & AI-Inspired Geodesic Rings (Concept 5) */}
      <div
        className="hidden md:block absolute top-1/2 right-4 lg:right-12 xl:right-20 -translate-y-1/2 transition-transform duration-700 ease-out"
        style={{
          transform: prefersReducedMotion
            ? 'translateY(-50%)'
            : `translate3d(${mousePos.x * 18}px, calc(-50% + ${mousePos.y * 14}px), 0)`,
          perspective: 1000,
        }}
      >
        <div className="relative w-64 lg:w-80 h-64 lg:h-80 flex items-center justify-center">
          {/* Outer Orbital Ring with Subtle Gold Accent */}
          <div
            className={`absolute inset-0 rounded-full border border-dashed border-[#D4AF37]/35 shadow-[0_0_25px_rgba(212,175,55,0.08)] ${
              prefersReducedMotion ? '' : 'animate-[spin_48s_linear_infinite]'
            }`}
          />

          {/* Middle Dotted Neural Ring */}
          <div
            className={`absolute inset-6 rounded-full border border-dotted border-[#8B2FE8]/30 ${
              prefersReducedMotion ? '' : 'animate-[spin_32s_linear_infinite_reverse]'
            }`}
          />

          {/* Inner Solid Tech Ring */}
          <div
            className={`absolute inset-12 rounded-full border border-[#1E5FFF]/25 ${
              prefersReducedMotion ? '' : 'animate-[spin_20s_linear_infinite]'
            }`}
          />

          {/* 3D Knowledge Sphere & Neural Geodesic Mesh */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    rotateZ: [0, 360],
                    scale: [0.98, 1.02, 0.98],
                  }
            }
            transition={{
              rotateZ: { duration: 40, repeat: Infinity, ease: 'linear' },
              scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative w-40 lg:w-52 h-40 lg:h-52"
          >
            <svg className="w-full h-full drop-shadow-[0_12px_28px_rgba(139,47,232,0.1)]" viewBox="0 0 160 160" fill="none">
              {/* Geodesic Hexagram Net */}
              <polygon
                points="80,14 137,47 137,113 80,146 23,113 23,47"
                stroke="#8B2FE8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                className="opacity-60"
              />
              <polygon
                points="80,32 121,56 121,104 80,128 39,104 39,56"
                stroke="#1E5FFF"
                strokeWidth="1.2"
                className="opacity-45"
              />

              {/* Neural Synapse Links */}
              <line x1="80" y1="14" x2="80" y2="146" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />
              <line x1="23" y1="47" x2="137" y2="113" stroke="#8B2FE8" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />
              <line x1="137" y1="47" x2="23" y2="113" stroke="#1E5FFF" strokeWidth="1" strokeDasharray="3 3" opacity="0.45" />

              {/* Glowing Core Sphere */}
              <circle cx="80" cy="80" r="18" fill="url(#coreGlowLightAbout)" />
              <circle cx="80" cy="80" r="7" fill="#FFFFFF" />

              <defs>
                <radialGradient id="coreGlowLightAbout" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#D4AF37" />
                  <stop offset="70%" stopColor="#8B2FE8" />
                  <stop offset="100%" stopColor="#1E5FFF" stopOpacity="0.2" />
                </radialGradient>
              </defs>
            </svg>

            {/* Central Brain/AI Glyph Pill */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md shadow-md border border-[#8B2FE8]/30 flex items-center justify-center text-[#8B2FE8] pointer-events-none">
              <Brain className="w-4 h-4" />
            </div>
          </motion.div>

          {/* Floating Data Pill 3: Creative Synthesis */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [-6, 6, -6],
                    rotate: [1, -1.5, 1],
                  }
            }
            transition={{
              duration: 5.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-3 -left-4 lg:-left-8 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_20px_rgba(139,47,232,0.08)] flex items-center gap-2 text-[11px] font-bold text-[#111111]"
          >
            <div className="w-5 h-5 rounded-full bg-purple-50 text-[#8B2FE8] flex items-center justify-center">
              <Cpu className="w-3 h-3" />
            </div>
            <span>AI & Engineering</span>
          </motion.div>

          {/* Floating Data Pill 4: Pure Craftsmanship */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [5, -7, 5],
                    rotate: [-1, 2, -1],
                  }
            }
            transition={{
              duration: 6.4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.1,
            }}
            className="absolute -bottom-4 -right-2 lg:-right-6 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-[0_8px_20px_rgba(30,95,255,0.08)] flex items-center gap-2 text-[11px] font-bold text-[#111111]"
          >
            <div className="w-5 h-5 rounded-full bg-slate-50 text-[#111111] flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            </div>
            <span>Pure Craftsmanship</span>
          </motion.div>

          {/* Floating Golden Plus Accent */}
          <motion.div
            animate={
              prefersReducedMotion
                ? {}
                : {
                    y: [4, -5, 4],
                    rotate: [0, 180, 360],
                  }
            }
            transition={{
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
            }}
            className="absolute top-8 left-2 w-3.5 h-3.5 text-[#D4AF37] font-bold text-xs flex items-center justify-center opacity-70"
          >
            +
          </motion.div>
        </div>
      </div>

      {/* 6. MOBILE FALLBACK: Lightweight, Centered Subtle Orbit */}
      <div className="block md:hidden absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-30 pointer-events-none">
        <div className="w-64 h-64 mx-auto rounded-full border border-dashed border-[#1E5FFF]/30 animate-[spin_60s_linear_infinite] flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-dotted border-[#D4AF37]/30 animate-[spin_40s_linear_infinite_reverse]" />
        </div>
      </div>

      {/* 7. Subtle Clean Gradient Edge Fade (Ensures crisp transition into content below) */}
      <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#F7F8FA] to-transparent pointer-events-none" />
    </div>
  );
};
