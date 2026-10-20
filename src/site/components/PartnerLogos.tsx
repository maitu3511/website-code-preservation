import React from 'react';
import { PARTNER_BRANDS } from '../data';
import { Shield, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const PartnerLogos: React.FC = () => {
  // Duplicate 4x for a perfectly seamless 50% loop with 0 stutter
  const marqueeList = [
    ...PARTNER_BRANDS,
    ...PARTNER_BRANDS,
    ...PARTNER_BRANDS,
    ...PARTNER_BRANDS
  ];

  return (
    <section className="relative py-10 bg-[#F7F8FA] border-y border-slate-200/80 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6"
      >
        <div className="flex flex-col items-center justify-center text-center gap-2">
          <div className="inline-flex items-center justify-center gap-2 text-center">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <span className="text-xs sm:text-sm uppercase tracking-widest text-[#111111] font-bold">
              Powering Visionary Brands & High-Growth Enterprises
            </span>
          </div>
          <div className="inline-flex items-center justify-center gap-1.5 text-xs text-[#555555]">
            <Shield className="w-3.5 h-3.5 text-[#1E5FFF]" />
            <span>Trusted Across 12+ Industry Sectors Globally</span>
          </div>
        </div>
      </motion.div>

      {/* Marquee Wrapper with soft fade edges - guaranteed cross-browser support */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)'
        }}
      >
        <div className="animate-marquee flex items-center gap-6 py-2">
          {marqueeList.map((brand, idx) => (
            <div
              key={`${brand.name}-${idx}`}
              className="flex items-center gap-3.5 px-6 py-3 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-[#7C3AED] hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group cursor-default shrink-0"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[#1E5FFF] to-[#7C3AED] group-hover:scale-125 transition-transform" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-[#111111] group-hover:text-[#1E5FFF] tracking-tight transition-colors">
                  {brand.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#555555] font-semibold">
                  {brand.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
