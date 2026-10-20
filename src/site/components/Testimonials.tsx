import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-scroll every 5 seconds continuously unless user is temporarily hovering
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section
      id="testimonials"
      className="relative py-20 sm:py-24 md:py-28 overflow-hidden text-white select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setTimeout(() => setIsPaused(false), 2000)}
    >
      {/* 1. Crystal-Clear Panoramic Tech & Digital Engineering Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="SMD Nexa Solution Web Engineering & Digital Collaboration"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
        />
        {/* Crisp Semi-Transparent Navy / Royal Tint Scrim (No blur, clear background visibility) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b19]/80 via-[#0b132b]/65 to-[#070b19]/80" />
        <div className="absolute inset-0 bg-[#0a1128]/40" />
        {/* Soft Ambient Corner Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-[#7C3AED]/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-[#1E5FFF]/20 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Header Eyebrow: Animate BOTTOM to TOP */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 mb-8 sm:mb-10 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-purple-200">
            Verified Client Reviews & Testimonials
          </span>
        </motion.div>

        {/* Carousel Slide Container */}
        <div className="relative min-h-[300px] sm:min-h-[330px] flex items-center justify-center">
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-0 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer group active:scale-95 shadow-lg"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5 text-white/90 group-hover:text-white transition-colors" />
          </button>

          {/* Testimonial Content (Centered Layout matching screenshot) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full flex flex-col items-center justify-center px-6 sm:px-12"
            >
              {/* 1. Client Photo / Image in Circular Frame Above Name */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative mb-3.5 group"
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-3 border-white/90 shadow-[0_10px_30px_rgba(0,0,0,0.6)] bg-gradient-to-tr from-[#6D28D9] to-[#9333EA] p-0.5 mx-auto group-hover:scale-105 transition-transform duration-300">
                  {current.avatar ? (
                    <img
                      src={current.avatar}
                      alt={current.name}
                      width="96"
                      height="96"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center rounded-full"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const fallback = e.currentTarget.parentElement?.querySelector('.avatar-fallback');
                        if (fallback) (fallback as HTMLElement).style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div
                    className={`avatar-fallback w-full h-full rounded-full bg-gradient-to-tr from-[#6D28D9] to-[#9333EA] text-white font-black text-2xl sm:text-3xl flex items-center justify-center uppercase ${
                      current.avatar ? 'hidden' : 'flex'
                    }`}
                  >
                    {current.name ? current.name.charAt(0) : 'C'}
                  </div>
                </div>
              </motion.div>

              {/* 2. Client Name in Bold White (Refined size) */}
              <h3 className="text-base sm:text-lg font-bold text-white tracking-wide text-center drop-shadow-sm">
                {current.name}
              </h3>

              {/* 3. Role / Designation in Italic / Subtle Font */}
              <p className="text-xs text-purple-200/90 italic font-medium mt-0.5 text-center drop-shadow-xs">
                {current.role} {current.company ? `• ${current.company}` : ''}
              </p>

              {/* 4. Five Golden Stars in Center with staggered entrance */}
              <div className="flex items-center justify-center gap-1.5 my-3.5 sm:my-4">
                {[...Array(current.rating || 5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, delay: 0.1 + i * 0.04 }}
                  >
                    <Star
                      className="w-4 h-4 sm:w-5 sm:h-5 text-[#F59E0B] fill-[#F59E0B] drop-shadow-[0_2px_8px_rgba(245,158,11,0.6)]"
                    />
                  </motion.div>
                ))}
              </div>

              {/* 5. Testimonial Quote surrounded by Quotation Marks */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="max-w-3xl mx-auto mt-1"
              >
                <p className="text-sm sm:text-base md:text-lg text-white/95 italic font-medium leading-relaxed text-center px-4 drop-shadow-sm">
                  <span className="text-xl sm:text-2xl text-purple-300 font-serif font-bold mr-1.5">“</span>
                  {current.content}
                  <span className="text-xl sm:text-2xl text-purple-300 font-serif font-bold ml-1.5">”</span>
                </p>
              </motion.div>

              {/* Client Highlight / Service Tag Pill */}
              {current.highlight && (
                <div className="mt-4">
                  <span className="inline-block px-3.5 py-1 rounded-full text-[11px] font-bold text-purple-100 bg-white/15 border border-white/25 backdrop-blur-sm shadow-sm">
                    {current.highlight}
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-0 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/50 hover:bg-black/80 border border-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-all cursor-pointer group active:scale-95 shadow-lg"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5 text-white/90 group-hover:text-white transition-colors" />
          </button>
        </div>

        {/* 6. Carousel Pagination Dots at Bottom */}
        <div className="mt-8 flex items-center justify-center gap-2.5">
          {TESTIMONIALS.map((_, idx) => {
            const isActive = currentIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  isActive
                    ? 'w-3 h-3 bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] scale-110'
                    : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
