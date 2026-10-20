import React, { useState } from 'react';
import {
  FileText,
  Search,
  ExternalLink,
  Sparkles,
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Globe2,
  BookOpen,
  DollarSign,
  Briefcase,
  Layers,
  MapPin,
  Lock,
  PhoneCall
} from 'lucide-react';
import { motion } from 'motion/react';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { SERVICES } from '../data';
import { SERVICE_AREA_CATEGORIES } from '../data/areasData';
import { BLOG_POSTS } from '../data/blogData';
import { HeroZoomBackground } from '../components/HeroZoomBackground';

interface SitemapPageProps {
  onNavigate: (page: string) => void;
  onNavigateToService?: (serviceId: string) => void;
}

export const SitemapPage: React.FC<SitemapPageProps> = ({
  onNavigate,
  onNavigateToService,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const corePages = [
    { id: 'home', title: 'Home Page', desc: 'Main landing page, executive hero, client trust standards & core pillars' },
    { id: 'about', title: 'About Us', desc: 'Agency background, leadership by Founder Maitri Mehta & digital velocity' },
    { id: 'services', title: 'Services Catalog', desc: '16 full-spectrum digital engineering, SEO, AI and marketing solutions' },
    { id: 'pricing', title: 'Pricing & Rate Cards', desc: 'Transparent milestone pricing starting ₹5,000+ with 100% IP ownership' },
    { id: 'portfolio', title: 'Case Studies & Portfolio', desc: 'Verified client outcomes, production web platforms & ROAS metrics' },
    { id: 'blog', title: 'Research & Insights Blog', desc: 'Technical architecture, AI workflows, and digital growth playbooks' },
    { id: 'education', title: 'Knowledge & AI Hub', desc: 'Generative Engine Optimization (GEO) & Next.js architecture academy' },
    { id: 'areas-we-serve', title: 'Areas We Serve', desc: 'Regional commercial corridors across India and international tech hubs' },
    { id: 'career', title: 'Careers & Hiring', desc: 'Engineering, design, performance marketing, and remote-first roles' },
    { id: 'contact', title: 'Contact Us', desc: 'Free 30-min growth consultation, direct phone, WhatsApp & email' },
    { id: 'privacy', title: 'Privacy Policy', desc: 'Official client confidentiality, data handling, and privacy standards' },
    { id: 'terms', title: 'Terms & Conditions', desc: 'Client terms, milestone deliverables, refund policy, and legal rights' },
  ];

  const filteredCorePages = corePages.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredServices = SERVICES.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredArticles = BLOG_POSTS.filter(a =>
    a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.summary.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pt-16 sm:pt-20 pb-24 bg-white text-slate-900 min-h-screen">
      {/* Search Engine Optimization for Sitemap */}
      <SEO {...PAGE_SEO.sitemap} />

      {/* Header Section */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-12 sm:py-16 mb-12 overflow-hidden border-b border-slate-200/80">
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop"
          alt="SMD Nexa Solution Public Sitemap and Directory"
          overlayOpacity="bg-white/65 sm:bg-white/60"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-xs font-bold text-[#7C3AED] uppercase tracking-wider mb-4 shadow-2xs">
            <Compass className="w-3.5 h-3.5" />
            <span>Official Website Sitemap & Search Directory</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Comprehensive Website Sitemap
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Easily locate and navigate every page, service specification, regional corridor, and research publication across SMD Nexa Solution.
          </p>

          {/* Quick Raw Machine Sitemaps */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:text-[#7C3AED] hover:border-[#7C3AED] shadow-2xs transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Raw XML Sitemap (`sitemap.xml`)</span>
              <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
            </a>

            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-800 hover:text-[#1E5FFF] hover:border-[#1E5FFF] shadow-2xs transition-all"
            >
              <Lock className="w-3.5 h-3.5 text-[#1E5FFF]" />
              <span>Robot Directives (`robots.txt`)</span>
              <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
            </a>
          </div>

          {/* Search Filter Box */}
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pages, services, locations..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-slate-300 focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 text-sm font-medium shadow-sm transition-all outline-none"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section 1: Main Pages */}
        <div>
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-200">
            <Compass className="w-5 h-5 text-[#7C3AED]" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Primary Navigational Pages ({filteredCorePages.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCorePages.map((page) => (
              <motion.div
                key={page.id}
                whileHover={{ y: -2 }}
                onClick={() => onNavigate(page.id)}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#7C3AED] hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-base text-slate-900 group-hover:text-[#7C3AED] transition-colors">
                      {page.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#7C3AED] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {page.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-purple-600">
                  <span>/#{page.id}</span>
                  <span className="font-sans font-semibold text-slate-400 group-hover:text-[#7C3AED]">Explore →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 2: 16 Full-Spectrum Services */}
        <div>
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-200">
            <Code2 className="w-5 h-5 text-[#1E5FFF]" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Full-Spectrum Technical Services ({filteredServices.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredServices.map((service) => (
              <motion.div
                key={service.id}
                whileHover={{ y: -2 }}
                onClick={() => {
                  if (onNavigateToService) {
                    onNavigateToService(service.id);
                  } else {
                    onNavigate('services');
                  }
                }}
                className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/90 hover:border-[#1E5FFF] hover:bg-white hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-[#1E5FFF] transition-colors leading-snug mb-1">
                    {service.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] font-semibold text-slate-600">
                  <span className="text-emerald-700 font-bold">{service.startingPrice}</span>
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform">Scope →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section 3: Regional Corridors (Areas We Serve) */}
        <div>
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-200">
            <MapPin className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Geographic Service Locations & Corridors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_AREA_CATEGORIES.map((category) => (
              <div key={category.id} className="p-5 rounded-2xl bg-white border border-slate-200/90">
                <h3 className="font-bold text-sm text-slate-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{category.categoryTitle}</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((loc) => (
                    <span
                      key={loc.name}
                      onClick={() => onNavigate('areas-we-serve')}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-[11px] font-medium text-slate-700 transition-colors cursor-pointer"
                    >
                      {loc.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Blog Articles & Research */}
        <div>
          <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-200">
            <BookOpen className="w-5 h-5 text-amber-600" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Research Publications & Engineering Playbooks ({filteredArticles.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredArticles.map((article) => (
              <motion.div
                key={article.id}
                whileHover={{ y: -2 }}
                onClick={() => onNavigate('blog')}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-amber-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1 block">
                    {article.categoryLabel}
                  </span>
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {article.summary}
                  </p>
                </div>
                <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{article.readTime}</span>
                  <span className="font-semibold text-amber-700 group-hover:translate-x-0.5 transition-transform">Read Publication →</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Block */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold">Need a Custom Scope or Rapid Project Proposal?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Discuss your project directly with founder Maitri Mehta and receive a milestone breakdown within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-6 py-3.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 cursor-pointer flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact SMD Nexa</span>
          </button>
        </div>
      </div>
    </div>
  );
};
