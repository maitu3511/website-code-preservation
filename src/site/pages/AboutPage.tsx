import React from 'react';
import { COMPANY_INFO } from '../data';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';
import { TeamSection } from '../components/TeamSection';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import {
  Sparkles,
  ShieldCheck,
  Rocket,
  Award,
  Target,
  ArrowRight,
  Phone,
  CheckCircle2,
  Code2,
  HeartHandshake,
  Building2,
  Cpu,
  Layers,
  Globe2,
  Quote,
  Zap,
  Check
} from 'lucide-react';
import { motion } from 'motion/react';
import { SlideLeftToRightText } from '../components/AnimatedHeadings';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useData } from '../context/DataContext';
import { HeroZoomBackground } from '../components/HeroZoomBackground';
import companyTechOfficeImg from '../assets/images/company_tech_office_1788583196086.jpg';

interface AboutPageProps {
  onContactClick: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onContactClick }) => {
  const { founderInfo, coFounderInfo } = useData();
  const coreValues = [
    {
      title: 'Digital Velocity',
      description: 'We reject sluggish agency timelines. Every web application and ad campaign is engineered in rapid, transparent agile sprints.',
      icon: <Rocket className="w-5 h-5 text-[#1E5FFF]" />
    },
    {
      title: 'Empirical ROI Focus',
      description: 'We discard vanity impressions. We optimize for revenue, pipeline velocity, cost-per-acquisition, and measurable business growth.',
      icon: <Target className="w-5 h-5 text-[#8B2FE8]" />
    },
    {
      title: 'Founder-Led Direct Accountability',
      description: 'Founder Maitri Mehta personally reviews every client strategy, architecture, and milestone delivery. No junior runarounds.',
      icon: <Award className="w-5 h-5 text-[#C59B27]" />
    },
    {
      title: '100% Client Ownership',
      description: 'You retain full intellectual property ownership of all source code, Figma design files, repositories, and ad accounts forever.',
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />
    }
  ];

  return (
    <div className="pt-16 pb-20 bg-white">
      {/* Search Engine Optimization for About */}
      <SEO {...PAGE_SEO.about} />

      {/* Hero Section with Bespoke Kinetic Neural Vector Canvas */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-white border-b border-slate-200/80">
        {/* Topic-matched Zoom In & Zoom Out Background Image */}
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop"
          alt="SMD Nexa Solution Enterprise Tech Headquarters and Strategy Center"
          overlayOpacity="bg-white/60 sm:bg-white/55"
        />

        {/* Subtle Ambient Radial Glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#1E5FFF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pointer-events-none">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 mb-5 shadow-xs pointer-events-auto">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
                About SMD Nexa Solution
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E5FFF] animate-ping" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight leading-[1.12]">
              Engineering Digital Velocity for the{' '}
              <SlideLeftToRightText
                words={[
                  'Next Era of Business',
                  'Modern Digital Economy',
                  'Future of Tech Scaling',
                ]}
                interval={2900}
                gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#06B6D4]"
              />
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl mx-auto font-medium">
              Founded by <strong className="text-[#0F172A] font-bold">Maitri Mehta</strong>, SMD Nexa Solution was established to bridge the divide between
              cutting-edge web engineering and high-performance digital marketing. We help ambitious brands
              scale with precision, speed, and undeniable commercial impact.
            </p>
          </div>
        </div>
      </section>

      {/* SPECIAL SECTION 1: SMD NEXA SOLUTION COMPANY CONCEPT & IMAGE */}
      <section className="py-20 lg:py-28 bg-white border-b border-slate-200/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Concept Description - Animate LEFT to RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-[#1E5FFF] text-xs font-bold uppercase tracking-wider border border-blue-200/60">
                <Building2 className="w-3.5 h-3.5" />
                <span>The SMD Nexa Ecosystem</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight leading-tight">
                Where High-Performance Engineering Meets{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37]">
                  Predictable Commercial Growth
                </span>
              </h2>

              <p className="text-base text-[#555555] leading-relaxed">
                <strong className="text-[#111111]">SMD Nexa Solution</strong> is a next-generation digital technology and growth powerhouse. We were founded on a singular realization: conventional web agencies deliver pretty designs that don’t sell, while traditional marketing firms lack the deep technical acumen to engineer sub-second web platforms.
              </p>

              <p className="text-base text-[#555555] leading-relaxed">
                By synthesizing full-stack software development, modern UI/UX design systems, and data-backed performance advertising under one synchronized roof, SMD Nexa Solution empowers startups, established enterprises, and visionary brands to scale with speed and certainty.
              </p>

              {/* 3 Core Operating Pillars */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#1E5FFF] flex items-center justify-center shrink-0">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Full-Stack Technical Precision</h4>
                    <p className="text-xs text-[#555555] mt-0.5">
                      Modern React, Next.js, Node.js, and cloud architectures built for speed, SEO, and 99.9% uptime reliability.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-[#8B2FE8] flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">16+ Synchronized Digital Disciplines</h4>
                    <p className="text-xs text-[#555555] mt-0.5">
                      From custom UI/UX and mobile apps to Meta/Google Ads and AI automation, all solutions speak the same strategic language.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-[#F7F8FA] border border-slate-200/80">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-[#C59B27] flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#111111]">Agile Sprint Velocity</h4>
                    <p className="text-xs text-[#555555] mt-0.5">
                      Rapid 10-14 day release cycles with zero agency red tape, giving your brand competitive market velocity.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Specs Strip */}
              <div className="pt-4 grid grid-cols-3 gap-3 border-t border-slate-200">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#111111]">&lt; 1.2s</div>
                  <div className="text-[11px] font-semibold text-[#666666] uppercase tracking-wider">Page Load Speed</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#1E5FFF]">16+</div>
                  <div className="text-[11px] font-semibold text-[#666666] uppercase tracking-wider">Services In-House</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#C59B27]">100%</div>
                  <div className="text-[11px] font-semibold text-[#666666] uppercase tracking-wider">IP Ownership</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Company Image Showcase - Animate RIGHT to LEFT with subtle scale */}
            <motion.div
              initial={{ opacity: 0, x: 35, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
              data-team-box="true"
              data-no-particles="true"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-200 group">
                <img
                  src={companyTechOfficeImg}
                  alt="SMD Nexa Solution Digital Headquarters & Technology Studio"
                  className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Ambient Top Tag */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>SMD Nexa Innovation Hub</span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 z-10 p-4 sm:p-5 rounded-2xl bg-black/80 backdrop-blur-md border border-white/15 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#F5D97A]">
                        SMD Nexa Solution
                      </div>
                      <div className="text-sm sm:text-base font-extrabold text-white mt-0.5">
                        Modern Tech Lab & Digital Growth Studio
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-1 text-[11px] font-semibold text-slate-300 bg-white/10 px-2.5 py-1 rounded-lg">
                      <Globe2 className="w-3.5 h-3.5 text-[#F5D97A]" />
                      <span>Global Delivery</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2">
                    Equipped with advanced development environments, design systems testing laboratories, and real-time campaign attribution dashboards.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SPECIAL SECTION 2: FOUNDER MAITRI MEHTA CONCEPT & IMAGE */}
      <section className="founder-section py-20 lg:py-28 bg-[#0A0A0A] text-white relative z-10 overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#1E5FFF]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Founder Image Showcase - Animate LEFT to RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: -35, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 order-2 lg:order-1"
              data-founder-card="true"
              data-team-box="true"
            >
              <div className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37]/60 shadow-[0_0_35px_rgba(212,175,55,0.25)] group" data-team-image="true">
                <img
                  src={founderInfo.image}
                  alt={`${founderInfo.name} - ${founderInfo.role}, SMD Nexa Solution`}
                  className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-[#D4AF37]/40 text-[#F5D97A] text-xs font-bold tracking-wider">
                  <Award className="w-3.5 h-3.5 text-[#F5D97A]" />
                  <span>{founderInfo.role}</span>
                </div>

                {/* Bottom Card on Image */}
                <div className="absolute bottom-4 left-4 right-4 z-10 p-4 sm:p-5 rounded-2xl bg-[#0A0A0A]/90 backdrop-blur-md border border-white/15 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-white">{founderInfo.name}</h3>
                      <p className="text-xs text-[#F5D97A] font-medium mt-0.5">Direct Strategic Lead & Quality Assurance</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D97A]">
                      <Check className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-300">Direct Founder Access</span>
                    <a
                      href={`tel:${founderInfo.phone || COMPANY_INFO.phone}`}
                      className="text-[#F5D97A] font-bold hover:underline flex items-center gap-1"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{founderInfo.phone || COMPANY_INFO.formattedPhone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Founder Vision & Philosophy Concept - Animate RIGHT to LEFT */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1c1c1c] text-[#F5D97A] text-xs font-bold uppercase tracking-wider border border-[#D4AF37]/30">
                <Sparkles className="w-3.5 h-3.5 text-[#F5D97A]" />
                <span>Leadership Vision • Founder Spotlight</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {founderInfo.name}{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-white">
                  — Driving Digital Transformation With Personal Accountability
                </span>
              </h2>

              {/* Founder's Personal Quote */}
              <div className="relative p-6 rounded-2xl bg-white/5 border-l-4 border-[#D4AF37] border-y border-r border-white/10 backdrop-blur-xs">
                <Quote className="w-8 h-8 text-[#D4AF37]/30 absolute top-4 right-4" />
                <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed">
                  "{founderInfo.philosophy}"
                </p>
                <div className="mt-3 text-xs font-bold text-[#F5D97A] uppercase tracking-wider">
                  — {founderInfo.name}, {founderInfo.role}
                </div>
              </div>

              <p className="text-base text-slate-300 leading-relaxed">
                {founderInfo.bio}
              </p>

              {/* 3 Core Leadership Principles */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center text-[#F5D97A] mb-2.5">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Zero Red Tape</h4>
                  <p className="text-[11px] text-slate-300 mt-1">Direct review of every architecture and marketing blueprint.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-[#1E5FFF]/20 flex items-center justify-center text-[#1E5FFF] mb-2.5">
                    <Target className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Empirical Focus</h4>
                  <p className="text-[11px] text-slate-300 mt-1">Real conversions and revenue growth over vanity metrics.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2.5">
                    <HeartHandshake className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Lifetime Partnership</h4>
                  <p className="text-[11px] text-slate-300 mt-1">Long-term advisory and support that grows with your business.</p>
                </div>
              </div>

              {/* Call to action buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={onContactClick}
                  className="px-6 py-3.5 rounded-xl font-extrabold text-sm text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] via-[#D4AF37] to-[#C59B27] hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  <span>Connect With Founder</span>
                  <ArrowRight className="w-4 h-4 text-[#0A0A0A]" />
                </button>

                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-emerald-500/20 border border-white/20 hover:border-emerald-500/40 transition-all flex items-center gap-2.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Maitri Mehta</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CO-FOUNDER SPOTLIGHT (ONLY VISIBLE WHEN PUBLISHED FROM ADMIN) */}
      {coFounderInfo?.isPublished && (
        <section className="founder-section py-20 lg:py-28 bg-[#111111] text-white relative z-10 overflow-hidden border-t border-white/10">
          {/* Decorative ambient gradients */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-[#1E5FFF]/15 to-transparent rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#D4AF37]/15 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column: Co-Founder Philosophy & Details */}
              <div className="lg:col-span-7 order-1 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1c1c1c] text-[#93C5FD] text-xs font-bold uppercase tracking-wider border border-[#1E5FFF]/30">
                  <Sparkles className="w-3.5 h-3.5 text-[#1E5FFF]" />
                  <span>Executive Leadership • Co-Founder Spotlight</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  {coFounderInfo.name}{' '}
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#93C5FD] via-[#60A5FA] to-white">
                    — {coFounderInfo.role}
                  </span>
                </h2>

                {/* Co-Founder's Quote */}
                {coFounderInfo.philosophy && (
                  <div className="relative p-6 rounded-2xl bg-white/5 border-l-4 border-[#1E5FFF] border-y border-r border-white/10 backdrop-blur-xs">
                    <Quote className="w-8 h-8 text-[#1E5FFF]/30 absolute top-4 right-4" />
                    <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed">
                      "{coFounderInfo.philosophy}"
                    </p>
                    <div className="mt-3 text-xs font-bold text-[#93C5FD] uppercase tracking-wider">
                      — {coFounderInfo.name}, {coFounderInfo.role}
                    </div>
                  </div>
                )}

                <p className="text-base text-slate-300 leading-relaxed">
                  {coFounderInfo.bio}
                </p>

                {/* Highlights */}
                {coFounderInfo.highlights && coFounderInfo.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {coFounderInfo.highlights.map((highlight, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Direct Action Buttons */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={onContactClick}
                    className="px-6 py-3.5 rounded-xl font-extrabold text-sm text-white bg-gradient-to-r from-[#1E5FFF] to-[#0040D0] hover:brightness-110 transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(30,95,255,0.4)]"
                  >
                    <span>Connect With Co-Founder</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>

                  {coFounderInfo.phone && (
                    <a
                      href={`tel:${coFounderInfo.phone}`}
                      className="px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-[#93C5FD]" />
                      <span>{coFounderInfo.phone}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Co-Founder Image Showcase */}
              <div className="lg:col-span-5 order-2">
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#1E5FFF]/60 shadow-[0_0_35px_rgba(30,95,255,0.25)] group">
                  <img
                    src={coFounderInfo.image}
                    alt={`${coFounderInfo.name} - ${coFounderInfo.role}, SMD Nexa Solution`}
                    className="w-full h-auto object-cover transform group-hover:scale-102 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80';
                    }}
                  />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-[#1E5FFF]/40 text-[#93C5FD] text-xs font-bold tracking-wider">
                    <Award className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>{coFounderInfo.role}</span>
                  </div>

                  {/* Bottom Card on Image */}
                  <div className="absolute bottom-4 left-4 right-4 z-10 p-4 sm:p-5 rounded-2xl bg-[#0A0A0A]/90 backdrop-blur-md border border-white/15 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-white">{coFounderInfo.name}</h3>
                        <p className="text-xs text-[#93C5FD] font-medium mt-0.5">{coFounderInfo.role}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#1E5FFF]/20 border border-[#1E5FFF]/40 flex items-center justify-center text-[#93C5FD]">
                        <Check className="w-4 h-4" />
                      </div>
                    </div>
                    {coFounderInfo.email && (
                      <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="text-slate-300">Executive Email</span>
                        <a
                          href={`mailto:${coFounderInfo.email}`}
                          className="text-[#93C5FD] font-bold hover:underline truncate max-w-[200px]"
                        >
                          {coFounderInfo.email}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cross-Functional Core Team Section */}
      <TeamSection onContactClick={onContactClick} />

      {/* Core Values Section */}
      <section className="bg-[#F7F8FA] py-20 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold text-[#111111]">The Values That Guide Us</h2>
            <p className="mt-2 text-sm text-[#555555]">
              Every client engagement is anchored in our four foundational operating pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col justify-between hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                    {val.icon}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111111]">{val.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#555555] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Stats Component */}
      <WhyChooseUs />

      {/* Verified Client Testimonials */}
      <Testimonials />
    </div>
  );
};
