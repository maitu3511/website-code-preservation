import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { PortfolioItem } from '../types';
import { ExternalLink, Sparkles, X, CheckCircle2, TrendingUp, Globe, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideRightToLeftText } from './AnimatedHeadings';

interface PortfolioProps {
  onSelectProjectForQuote: (projectTitle: string) => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ onSelectProjectForQuote }) => {
  const { portfolioItems } = useData();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Client Websites' },
    { id: 'branding', label: 'Logo Designs' },
    { id: 'visiting-card', label: 'Visiting Cards' },
    { id: 'brochure', label: 'Brochures' },
    { id: 'banners', label: 'Banners' },
    { id: 'social', label: 'Social Media Posts' },
    { id: 'video', label: 'Videos' },
    { id: 'seo', label: 'SEO & Growth' },
    { id: 'marketing', label: 'PPC & Ad Campaigns' },
  ];

  const getItemCount = (filterId: string) => {
    if (filterId === 'all') return portfolioItems.length;
    return portfolioItems.filter((item) => item.category === filterId).length;
  };

  const filteredItems = activeFilter === 'all'
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="relative py-24 sm:py-32 bg-white text-[#111111] overflow-hidden">
      {/* Ambient subtle glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#1E5FFF]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading: Centered Layout */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center flex flex-col items-center mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-4 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              Verified Portfolio & Production Work
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight text-center">
            Featured Work &{' '}
            <SlideRightToLeftText
              words={[
                'Live Client Portals',
                'Logo & Brand Systems',
                'Visiting Cards & Print',
                'Social Media Campaigns',
                'Rank-1 SEO Proof',
              ]}
              interval={2800}
              gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#06B6D4]"
            />
          </h2>
          <p className="mt-4 text-base text-[#555555] max-w-2xl mx-auto text-center">
            Explore our live production client websites, executive visiting cards, brand identities, high-impact banners, social media marketing creatives, and rank-1 SEO growth audits.
          </p>

          {/* Filter Chips with Gold/Dark Highlights and Dynamic Item Counts */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            {filters.map((f) => {
              const count = getItemCount(f.id);
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] ${
                    isActive
                      ? 'bg-[#0A0A0A] text-[#F5D97A] border border-[#D4AF37] shadow-sm'
                      : 'bg-slate-50 text-[#555555] hover:text-[#111111] hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-[#D4AF37] text-black'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Portfolio Showcase Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  data-portfolio-card="true"
                  data-portfolio-sample="true"
                  data-theme-frame="true"
                  layout
                  initial={{ opacity: 0, y: 28, x: isEven ? -10 : 10, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-30px' }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: Math.min((idx % 6) * 0.08, 0.4), ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActiveModalItem(item)}
                  className="portfolio-sample-card portfolio-card group relative rounded-3xl overflow-hidden bg-white cursor-pointer flex flex-col hover:-translate-y-1.5 transition-transform duration-300"
                >
                {/* Image Container with Hover-Zoom Effect */}
                <div data-theme-frame="true" className={`relative overflow-hidden bg-slate-100 ${item.category === 'branding' || item.category === 'visiting-card' ? 'aspect-square' : 'aspect-[16/10]'}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    width="600"
                    height="375"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/20 to-transparent opacity-75 group-hover:opacity-60 transition-opacity" />

                  {/* Category & Live Badge */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white bg-black/75 backdrop-blur-md border border-white/20">
                      {item.categoryLabel}
                    </span>

                    {item.liveUrl ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider text-emerald-900 bg-emerald-100/95 backdrop-blur-md border border-emerald-300 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>LIVE SITE</span>
                      </span>
                    ) : item.videoUrl ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white bg-red-600 shadow-md">
                        <Play className="w-2.5 h-2.5 fill-white" />
                        <span>Video Case</span>
                      </span>
                    ) : null}
                  </div>

                  {/* Result Metric Chip with Gold Accent */}
                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <div className="px-3 py-1.5 rounded-xl bg-[#0A0A0A]/90 backdrop-blur-md border border-[#D4AF37] text-xs font-extrabold text-[#F5D97A] flex items-center gap-1.5 shadow-md">
                      <TrendingUp className="w-3.5 h-3.5 text-[#F5D97A] shrink-0" />
                      <span className="truncate">{item.results}</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs text-[#888888] font-semibold">{item.client}</span>
                    <h3 className="mt-1 text-base sm:text-lg font-extrabold text-[#111111] group-hover:text-[#1E5FFF] transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#555555] line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Tech Tags & Action */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-2 items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 2).map((tag, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-[#555555]">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors"
                          title="Open live website in new tab"
                        >
                          <span>Visit Site</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <span className="text-xs text-[#1E5FFF] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>Details</span>
                        <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Deep-Dive Modal in Clean White */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveModalItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              data-portfolio-card="true"
              className="portfolio-sample-card relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-3xl shadow-2xl text-[#111111]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className={`relative w-full overflow-hidden bg-slate-900 ${activeModalItem.category === 'branding' || activeModalItem.category === 'visiting-card' ? 'aspect-square' : 'aspect-video'}`}>
                {activeModalItem.videoUrl ? (
                  <div className="w-full h-full relative">
                    {/\.(mp4|webm|mov)(\?|$)/i.test(activeModalItem.videoUrl) ? (
                      <video
                        src={activeModalItem.videoUrl}
                        poster={activeModalItem.image}
                        controls
                        autoPlay
                        loop
                        playsInline
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : (
                    <iframe
                      src={activeModalItem.videoUrl}
                      title={activeModalItem.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                    )}
                  </div>
                ) : (
                  <>
                    <img
                      src={activeModalItem.image}
                      alt={activeModalItem.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-12">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs uppercase font-extrabold text-[#F5D97A] tracking-wider">
                          {activeModalItem.categoryLabel}
                        </span>
                        {activeModalItem.liveUrl && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold text-emerald-300 bg-emerald-950/80 border border-emerald-500/40">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>LIVE PRODUCTION</span>
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                        {activeModalItem.title}
                      </h3>
                    </div>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                {/* Live URL Action Callout Banner if Available */}
                {activeModalItem.liveUrl && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-900 uppercase tracking-wider">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Active Client Web Portal</span>
                        </div>
                        <a
                          href={activeModalItem.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono font-bold text-emerald-700 hover:underline break-all"
                        >
                          {activeModalItem.liveUrl}
                        </a>
                      </div>
                    </div>
                    <a
                      href={activeModalItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition-all shadow-sm shrink-0"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <div>
                  <h4 className="text-xs uppercase font-extrabold text-[#888888] tracking-wider">The Solution & Architecture</h4>
                  <p className="mt-2 text-sm text-[#444444] leading-relaxed">
                    {activeModalItem.description} Built specifically for {activeModalItem.client} using tailored high-velocity digital blueprints by SMD Nexa Solution.
                  </p>
                </div>

                {/* Measurable Results with Gold Accent */}
                <div className="p-4 rounded-2xl bg-amber-50 border border-[#D4AF37]/50">
                  <div className="flex items-center gap-2 text-[#C59B27] font-extrabold text-xs uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4" />
                    <span>Verified Real-World Business Outcome</span>
                  </div>
                  <p className="mt-1 text-base font-extrabold text-[#111111]">
                    {activeModalItem.results}
                  </p>
                </div>

                {/* Tech Stack & Tags */}
                <div>
                  <h4 className="text-xs uppercase font-extrabold text-[#888888] tracking-wider mb-2">Technologies & Competencies</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeModalItem.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-[#111111]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal CTA */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalItem(null)}
                    className="text-xs font-bold text-[#666666] hover:text-[#111111] cursor-pointer text-center sm:text-left"
                  >
                    Close Window
                  </button>

                  <button
                    onClick={() => {
                      const title = activeModalItem.title;
                      setActiveModalItem(null);
                      onSelectProjectForQuote(title);
                    }}
                    className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-white bg-[#0A0A0A] hover:bg-[#1a1a1a] border border-[#D4AF37] shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all cursor-pointer text-center"
                  >
                    Build Similar Solution For My Brand
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
