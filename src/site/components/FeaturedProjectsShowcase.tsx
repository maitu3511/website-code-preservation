import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { PortfolioItem } from '../types';
import {
  ExternalLink,
  Sparkles,
  TrendingUp,
  Globe,
  ArrowRight,
  CheckCircle2,
  X,
  Layers,
  ArrowUpRight,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideRightToLeftText } from './AnimatedHeadings';

interface FeaturedProjectsShowcaseProps {
  onOpenProposal: (projectName?: string) => void;
  onNavigatePage: (page: string) => void;
}

export const FeaturedProjectsShowcase: React.FC<FeaturedProjectsShowcaseProps> = ({
  onOpenProposal,
  onNavigatePage
}) => {
  const { portfolioItems } = useData();
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | 'branding' | 'growth'>('all');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<PortfolioItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Featured' },
    { id: 'web', label: 'Live Client Websites' },
    { id: 'branding', label: 'Brand & Visual Systems' },
    { id: 'growth', label: 'SEO & Performance' }
  ] as const;

  const filteredItems = portfolioItems.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'web') return item.category === 'web' || Boolean(item.liveUrl);
    if (activeFilter === 'branding') return item.category === 'branding' || item.category === 'visiting-card' || item.category === 'brochure';
    if (activeFilter === 'growth') return item.category === 'seo' || item.category === 'marketing' || item.category === 'social';
    return true;
  }).slice(0, 6);

  return (
    <section
      id="featured-work"
      className="relative py-20 sm:py-28 bg-[#F8FAFC] text-[#111111] overflow-hidden border-t border-b border-slate-200/80"
    >
      {/* Ambient background soft glow */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#7C3AED]/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-[#1E5FFF]/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs mb-4"
            >
              <Sparkles className="w-4 h-4 text-[#7C3AED]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
                Proven Client Outcomes • Live Production Work
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111111] tracking-tight leading-tight"
            >
              Featured Case Studies &{' '}
              <SlideRightToLeftText
                words={[
                  'Live Client Websites',
                  'E-Commerce Engines',
                  'Brand Visual Systems',
                  'Performance Funnels'
                ]}
                interval={2800}
                gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#7C3AED] to-[#A855F7]"
              />
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-sm sm:text-base text-[#555555] leading-relaxed max-w-2xl"
            >
              Real production platforms, architectural design showcases, and conversion funnels engineered for ambitious businesses. Built for sub-second speeds, flawless mobile responsiveness, and measurable ROI.
            </motion.p>
          </div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200/90 rounded-2xl shadow-2xs self-start lg:self-end"
          >
            {filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-white shadow-sm'
                      : 'text-[#666666] hover:text-[#111111] hover:bg-slate-100/70'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* 6-Card Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((project, idx) => {
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 28, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-30px' }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min((idx % 6) * 0.08, 0.4),
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="group bg-white rounded-3xl border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-purple-300 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Media Frame with Zoom on Hover */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />

                    {/* Gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />

                    {/* Category & Live Badge Top Bar */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20">
                        {project.categoryLabel}
                      </span>

                      {project.liveUrl ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider text-emerald-950 bg-emerald-100/95 backdrop-blur-md border border-emerald-300 shadow-sm">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span>LIVE SITE</span>
                        </span>
                      ) : project.videoUrl ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white bg-red-600 shadow-md">
                          <Play className="w-2.5 h-2.5 fill-white" />
                          <span>Video Case</span>
                        </span>
                      ) : null}
                    </div>

                    {/* Bottom Metric Chip */}
                    <div className="absolute bottom-3.5 left-3.5 right-3.5">
                      <div className="px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-md border border-purple-400/40 text-xs font-bold text-purple-200 flex items-center gap-1.5 shadow-md">
                        <TrendingUp className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                        <span className="truncate">{project.results}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Client Name & Credit */}
                      <span className="text-xs font-semibold text-[#7C3AED] block mb-1">
                        {project.client}
                      </span>

                      {/* Project Title */}
                      <h3 className="text-base sm:text-lg font-extrabold text-[#111111] group-hover:text-[#7C3AED] transition-colors leading-snug line-clamp-2">
                        {project.title}
                      </h3>

                      {/* Brief description */}
                      <p className="mt-2 text-xs text-[#555555] line-clamp-2 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech & Strategy Tags */}
                      {project.tags && project.tags.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.tags.length > 3 && (
                            <span className="text-[10px] font-semibold text-slate-400 self-center">
                              +{project.tags.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Card Actions */}
                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedCaseStudy(project)}
                        className="text-xs font-bold text-[#111111] hover:text-[#7C3AED] transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Case Details</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#7C3AED] text-xs font-bold transition-all border border-purple-200/80 cursor-pointer"
                          title={`Open ${project.title} live in new tab`}
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Visit Live</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenProposal(project.title)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer"
                        >
                          <span>Get Quote</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom CTA Row: Direct Navigation to Full Portfolio or Quote */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-purple-500/20"
        >
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-purple-300 mb-1.5">
              <Layers className="w-4 h-4 text-[#C4B5FD]" />
              <span>Full Portfolio & Production Showcase</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              Want to see our full catalogue of 100+ client projects?
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-xl">
              Browse visiting cards, corporate brochures, 3D architecture portals, brand identity systems, and verified SEO audits.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePage('portfolio')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#111111] hover:bg-slate-100 text-xs sm:text-sm font-extrabold transition-all shadow-md hover:scale-103 active:scale-98 cursor-pointer"
            >
              <span>Explore Full Portfolio</span>
              <ArrowRight className="w-4 h-4 text-[#7C3AED]" />
            </button>

            <button
              type="button"
              onClick={() => onOpenProposal()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#1E5FFF] text-white text-xs sm:text-sm font-extrabold hover:opacity-95 transition-all shadow-md hover:scale-103 active:scale-98 cursor-pointer border border-white/20"
            >
              <Sparkles className="w-4 h-4 text-[#F5D97A]" />
              <span>Request Free Proposal</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedCaseStudy && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Header Image */}
              <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-slate-900 shrink-0">
                <img
                  src={selectedCaseStudy.image}
                  alt={selectedCaseStudy.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer border border-white/20"
                  aria-label="Close dialog"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Badges on Modal Image */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    {selectedCaseStudy.client}
                  </span>
                  <span className="text-xs font-extrabold text-[#F5D97A] bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]">
                    {selectedCaseStudy.results}
                  </span>
                </div>
              </div>

              {/* Scrollable Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                    {selectedCaseStudy.categoryLabel}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    {selectedCaseStudy.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedCaseStudy.description}
                </p>

                {/* Tags */}
                {selectedCaseStudy.tags && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Key Highlights & Architecture
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCaseStudy.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-lg bg-slate-100 text-slate-800"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer Actions */}
              <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedCaseStudy(null)}
                  className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Close
                </button>

                <div className="flex items-center gap-2">
                  {selectedCaseStudy.liveUrl && (
                    <a
                      href={selectedCaseStudy.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-purple-300 text-slate-800 text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer"
                    >
                      <Globe className="w-4 h-4 text-[#7C3AED]" />
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedCaseStudy.title;
                      setSelectedCaseStudy(null);
                      onOpenProposal(title);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#1E5FFF] text-white text-xs sm:text-sm font-bold hover:opacity-95 shadow-md transition-all cursor-pointer"
                  >
                    <span>Request Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
