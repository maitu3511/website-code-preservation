import React from 'react';
import { KnowledgeHeroVisual } from '../components/KnowledgeHeroVisual';
import { Sparkles, BookOpen, Cpu, Brain, ArrowRight, CheckCircle2, Award } from 'lucide-react';
import { SlideLeftToRightText } from '../components/AnimatedHeadings';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { HeroZoomBackground } from '../components/HeroZoomBackground';

interface EducationPageProps {
  onContactClick?: () => void;
}

export const EducationPage: React.FC<EducationPageProps> = ({ onContactClick }) => {
  const modules = [
    {
      title: 'AEO & Generative Engine Optimization (GEO)',
      desc: 'Mastering algorithmic indexing across Perplexity, ChatGPT, and Google Gemini search results.',
      tags: ['AI Search', 'Prompt Engineering', 'Schema 3.0'],
    },
    {
      title: 'Sub-Second React & Next.js Core Web Vitals',
      desc: 'Architecting ultra-low latency web experiences that score 99+ on Google Lighthouse.',
      tags: ['Next.js 15', 'Edge Caching', 'Hydration Tuning'],
    },
    {
      title: 'Full-Funnel High-ROAS Performance Engineering',
      desc: 'Building programmatic ad funnels that maximize conversion velocity and reduce customer acquisition costs.',
      tags: ['Meta Ads', 'Google Performance Max', 'Attribution'],
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-white">
      <SEO {...PAGE_SEO.education} />

      {/* 5. EDUCATION PAGE — KNOWLEDGE / AI VISUAL HERO */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-12 sm:py-16 overflow-hidden bg-white border-b border-slate-200/80">
        {/* Topic-matched Zoom In & Zoom Out Background Image */}
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop"
          alt="SMD Nexa AI and Advanced Knowledge Research Hub"
          overlayOpacity="bg-white/60 sm:bg-white/55"
        />

        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E5FFF]/6 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/6 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 mb-4 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              Knowledge & AI Research Hub
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight">
            Advancing the Frontier of{' '}
            <SlideLeftToRightText
              words={[
                'AI & Generative Search',
                'High-Performance Web',
                'Algorithmic Marketing',
                'Digital Strategy',
              ]}
              interval={2700}
            />
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#555555] max-w-2xl mx-auto leading-relaxed">
            Practical frameworks, architecture deep-dives, and AI-first engineering patterns curated by the SMD Nexa Solution team for digital founders and technical leaders.
          </p>

          {/* 3D Knowledge Sphere & AI-inspired Geometry Visual */}
          <KnowledgeHeroVisual />
        </div>
      </section>

      {/* Educational Curricula & Modules */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">Curated Knowledge Tracks</h2>
          <p className="mt-2 text-sm text-slate-500">Free, battle-tested operational frameworks developed in-house.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modules.map((m) => (
            <div
              key={m.title}
              className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-[#1E5FFF]/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {m.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-lg font-bold text-[#111111] mb-2">{m.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1E5FFF]">
                <span>Read Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
