import React, { useState, useEffect, useRef } from 'react';
import { STATS } from '../data';
import {
  HeartHandshake,
  CheckCircle2,
  Crown,
  Cpu,
  BarChart3,
  Rocket
} from 'lucide-react';
import { motion, useInView } from 'motion/react';
import { SlideUpText } from './AnimatedHeadings';

// 1 Single High-Quality Topic-Matched Background Image: Modern high-performance tech infrastructure & scalable engineering
const TOPIC_BACKGROUND_IMAGE =
  'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop';

export const WhyChooseUs: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: false, margin: '-40px' });

  // Unified synchronized progress (0 to 1) for all 4 stats
  const [progress, setProgress] = useState(0);
  const [isStopped, setIsStopped] = useState(false);

  useEffect(() => {
    if (!inView) {
      setProgress(0);
      setIsStopped(false);
      return;
    }

    let animFrame: number;
    let startTime: number | null = null;
    let restartTimer: NodeJS.Timeout | null = null;
    let isCancelled = false;

    // Both speed and duration are identical for all 4 numbers
    const countDuration = 1800; // 1.8 seconds to scroll/count up in perfect sync
    const stopDuration = 550;   // Brief stop, then restarts immediately

    const animateLoop = (timestamp: number) => {
      if (isCancelled) return;
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const raw = Math.min(elapsed / countDuration, 1);

      // Smooth ease-out momentum
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setProgress(eased);

      if (raw >= 1) {
        setIsStopped(true);
        restartTimer = setTimeout(() => {
          if (isCancelled) return;
          setIsStopped(false);
          startTime = null;
          setProgress(0);
          animFrame = requestAnimationFrame(animateLoop);
        }, stopDuration);
      } else {
        animFrame = requestAnimationFrame(animateLoop);
      }
    };

    animFrame = requestAnimationFrame(animateLoop);

    return () => {
      isCancelled = true;
      if (animFrame) cancelAnimationFrame(animFrame);
      if (restartTimer) clearTimeout(restartTimer);
    };
  }, [inView]);

  return (
    <section
      id="why-us"
      className="relative py-24 sm:py-32 bg-white text-[#111111] overflow-hidden"
    >
      {/* 1 Single High-Resolution Background Image tailored to the topic - clearly visible */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img
          src={TOPIC_BACKGROUND_IMAGE}
          alt="Engineered For Scalable Results - Modern High-Impact Tech Infrastructure"
          className="w-full h-full object-cover object-center filter saturate-110 contrast-105"
        />
        {/* Soft, clean scrim so photo is clearly visible while keeping text and cards crisp */}
        <div className="absolute inset-0 bg-white/45 sm:bg-white/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/90" />

        {/* Subtle Ambient Decorative Glows */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-[#1E5FFF]/5 rounded-full blur-[130px]" />
        <div className="absolute bottom-10 -right-48 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-[130px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Heading - Centered without any box */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50/95 border border-purple-200/80 mb-4 shadow-xs"
          >
            <HeartHandshake className="w-4 h-4 text-[#7C3AED]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
              Engineered For Scalable Results
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight text-center"
          >
            Why Visionary Leaders Choose{' '}
            <SlideUpText
              words={[
                'SMD Nexa Solution',
                'Measurable ROI & Speed',
                'High-Impact Engineering',
                'Founder-Led Execution',
              ]}
              interval={2600}
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-base sm:text-lg text-[#333333] leading-relaxed max-w-2xl mx-auto text-center font-medium"
          >
            We bridge the gap between world-class software engineering and performance digital marketing with direct leadership oversight from founder Maitri Mehta.
          </motion.p>
        </div>

        {/* 4 Core Strategic Value Pillars (Clean, elegant cards floating crisply above the background image) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-[#7C3AED] hover:bg-white hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-100/80 text-[#7C3AED] flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                  01
                </div>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center">
                  <Crown className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-[#7C3AED] transition-colors">
                Direct Founder Leadership
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#555555] leading-relaxed">
                Zero junior staff handoffs. Every strategic architectural decision and growth funnel is directly guided by founder Maitri Mehta.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-bold text-purple-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Direct Executive Access</span>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-[#1E5FFF] hover:bg-white hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100/80 text-[#1E5FFF] flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                  02
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1E5FFF] flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-[#1E5FFF] transition-colors">
                Unified Tech & High-ROAS Growth
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#555555] leading-relaxed">
                Sub-second React/Next.js platforms built alongside high-conversion Meta & Google Ads telemetry under one unified team.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-bold text-blue-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Full-Stack & Marketing Synced</span>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-emerald-500 hover:bg-white hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-600 flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                  03
                </div>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <BarChart3 className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-emerald-600 transition-colors">
                100% Attribution & Live Tracking
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#555555] leading-relaxed">
                Every rupee spent and converted is tracked via Google Analytics 4, Meta CAPI, and transparent weekly sprint audits.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Zero-Guesswork Telemetry</span>
            </div>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 hover:border-amber-500 hover:bg-white hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-100/80 text-amber-600 flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                  04
                </div>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Rocket className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-amber-600 transition-colors">
                Rapid 14-Day Delivery Sprints
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#555555] leading-relaxed">
                Fast execution without bloated agency meetings. High-velocity milestones delivered strictly on time or early.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-bold text-amber-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
              <span>Strict SLA Delivery Guarantee</span>
            </div>
          </motion.div>
        </div>

        {/* Section Subhead for Animated Stats - Centered without any box */}
        <div className="mt-16 sm:mt-20 text-center max-w-xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
            Verified Agency Track Record
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-[#111111] mt-1">
            Real Metrics Behind Our Client Growth
          </h3>
        </div>

        {/* Animated Stats Bar - All numbers scroll in exact 1 way, exact same speed, restarting immediately when stopped */}
        <div ref={containerRef} className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => {
            // Synchronized value calculation
            const currentValue = isStopped ? stat.value : Math.floor(progress * stat.value);

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-xs border border-purple-400/50 hover:border-[#06B6D4] hover:shadow-[0_16px_36px_rgba(6,182,212,0.22)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
              >
                {/* Corner Ambient Glow */}
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full bg-gradient-to-br from-[#1E5FFF] to-[#7C3AED] opacity-10 group-hover:opacity-30 blur-xl transition-opacity" />

                <div className="relative z-10 flex flex-col items-start">
                  {/* Synchronized Number Display */}
                  <span
                    className={`font-extrabold font-mono tracking-tight text-4xl sm:text-5xl lg:text-6xl text-[#111111] inline-flex items-baseline transition-transform duration-200 ${
                      isStopped ? 'scale-[1.02]' : 'scale-100'
                    }`}
                  >
                    <span>{currentValue}</span>
                    <span className="text-[#7C3AED] ml-0.5">{stat.suffix}</span>
                  </span>

                  {/* Indicator badge showing metric synced status */}
                  <div className="h-4 mt-1.5 flex items-center gap-1.5">
                    {isStopped ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/80">
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                        <span>Verified Metric</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
                        <span>Calculating in sync...</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-sm sm:text-base font-bold text-[#111111] group-hover:text-[#7C3AED] transition-colors">
                    {stat.label}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#555555] leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
