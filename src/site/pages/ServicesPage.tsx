import React, { useState, useEffect } from 'react';
import { ServicesCatalog } from '../components/ServicesCatalog';
import { ServiceDetailView } from '../components/ServiceDetailView';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { FaqSection } from '../components/FaqSection';
import { CtaBanner } from '../components/CtaBanner';
import {
  Sparkles,
  Code2,
  Smartphone,
  Bot,
  Palette,
  TrendingUp,
  Cloud,
  ShoppingCart,
  Search,
} from 'lucide-react';
import { SlideUpText } from '../components/AnimatedHeadings';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { SERVICES } from '../data';
import { motion } from 'motion/react';
import { HeroZoomBackground } from '../components/HeroZoomBackground';

interface ServicesPageProps {
  onSelectService: (serviceName?: string) => void;
  targetServiceId?: string | null;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectService,
  targetServiceId
}) => {
  const [detailedServiceId, setDetailedServiceId] = useState<string | null>(targetServiceId || null);

  useEffect(() => {
    if (targetServiceId) {
      setDetailedServiceId(targetServiceId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [targetServiceId]);

  const currentService = detailedServiceId ? SERVICES.find((s) => s.id === detailedServiceId) : null;
  const seoConfig = currentService
    ? {
        ...PAGE_SEO.services,
        title: `${currentService.title} Scope & Sub-Services | SMD Nexa Solution`,
        description: `${currentService.shortDesc} In-depth scope of work, specialized sub-services, deliverables, and enterprise tech stack.`,
        canonicalUrl: `https://smdnexasolution.com/#service-${currentService.id}`,
      }
    : PAGE_SEO.services;

  const quickServices = [
    { id: 'web-development', label: 'Web Engineering', icon: Code2, color: 'text-[#1E5FFF] bg-blue-50 hover:bg-blue-100/70 border-blue-200/80' },
    { id: 'mobile-app-development', label: 'Mobile Apps', icon: Smartphone, color: 'text-[#D4AF37] bg-amber-50 hover:bg-amber-100/70 border-amber-200/80' },
    { id: 'ai-automation', label: 'AI Automation', icon: Bot, color: 'text-[#7C3AED] bg-purple-50 hover:bg-purple-100/70 border-purple-200/80' },
    { id: 'ui-ux-design', label: 'UI/UX Design', icon: Palette, color: 'text-pink-600 bg-pink-50 hover:bg-pink-100/70 border-pink-200/80' },
    { id: 'paid-advertising', label: 'Growth & Ads', icon: TrendingUp, color: 'text-emerald-600 bg-emerald-50 hover:bg-emerald-100/70 border-emerald-200/80' },
    { id: 'ecommerce-solutions', label: 'E-Commerce', icon: ShoppingCart, color: 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100/70 border-indigo-200/80' },
    { id: 'cloud-infrastructure', label: 'Cloud & DevOps', icon: Cloud, color: 'text-cyan-600 bg-cyan-50 hover:bg-cyan-100/70 border-cyan-200/80' },
    { id: 'seo-services', label: 'SEO & Search', icon: Search, color: 'text-orange-600 bg-orange-50 hover:bg-orange-100/70 border-orange-200/80' },
  ];

  const handleScrollToService = (serviceId: string) => {
    const el = document.getElementById(`service-${serviceId}`);
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      setDetailedServiceId(serviceId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-white min-h-screen">
      {/* Search Engine Optimization for Services */}
      <SEO {...seoConfig} />

      {currentService ? (
        /* Dedicated Full-Page Service Detail View - NO POPUP, NO PRICES */
        <ServiceDetailView
          service={currentService}
          onBack={() => {
            const prevId = detailedServiceId;
            setDetailedServiceId(null);
            setTimeout(() => {
              if (prevId) {
                const el = document.getElementById(`service-${prevId}`);
                if (el) {
                  const yOffset = -90;
                  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                }
              }
            }, 80);
          }}
          onSelectService={(service) => onSelectService(service)}
          onNavigateToService={(id) => {
            setDetailedServiceId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        /* Full 16-Service Showcase View on 1 Complete Page */
        <>
          {/* Page Header with Clean Professional Styling */}
          <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-14 sm:py-20 lg:py-24 overflow-hidden bg-white border-b border-slate-200/80">
            {/* Topic-matched Zoom In & Zoom Out Background Image */}
            <HeroZoomBackground
              image="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2000&auto=format&fit=crop"
              alt="16 Full-Spectrum Digital Engineering Capabilities Hub"
              overlayOpacity="bg-white/60 sm:bg-white/55"
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 mb-4 shadow-xs">
                <Sparkles className="w-4 h-4 text-[#C59B27]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
                  16 Full-Spectrum Digital Capabilities
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E5FFF] animate-ping" />
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight">
                High-Impact Engineering &{' '}
                <SlideUpText
                  words={[
                    'Digital Transformation',
                    'Full-Spectrum Growth',
                    'Custom Web Platforms',
                    'AI-Powered Automation',
                  ]}
                  interval={2700}
                />
              </h1>

              {/* Animated Gradient Accent Line under Page Title */}
              <div className="mx-auto mt-4 h-1.5 w-28 sm:w-40 rounded-full bg-slate-200 overflow-hidden shadow-2xs">
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  className="w-full h-full bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37] rounded-full shadow-[0_0_10px_rgba(139,47,232,0.8)]"
                />
              </div>

              <p className="mt-4 text-base sm:text-lg text-[#555555] max-w-3xl mx-auto leading-relaxed">
                Explore our 16 specialized digital services—from modern Web & Mobile Development, UI/UX Design,
                and E-Commerce to Paid Advertising, AI Automation, Cloud Infrastructure, and Strategic Technology Consulting.
              </p>

              {/* Interactive Quick Service Capability Jump Pills */}
              <div className="mt-8 flex flex-wrap justify-center items-center gap-2 max-w-4xl mx-auto">
                {quickServices.map((qs) => {
                  const Icon = qs.icon;
                  return (
                    <button
                      key={qs.id}
                      type="button"
                      onClick={() => handleScrollToService(qs.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-2xs hover:scale-105 active:scale-95 ${qs.color}`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{qs.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            {/* Animated Bottom Beam Line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-200 overflow-hidden">
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#1E5FFF] via-[#8B2FE8] to-transparent"
              />
            </div>
          </section>

          {/* Complete 16 Detailed Service Catalog Showcase */}
          <ServicesCatalog
            onSelectService={(service) => onSelectService(service)}
            targetServiceId={targetServiceId}
            onViewDetails={(id) => {
              setDetailedServiceId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          {/* 4-Stage Process Timeline */}
          <ProcessTimeline onStartProject={() => onSelectService('New Project')} />

          {/* Frequently Asked Questions */}
          <FaqSection onContactClick={() => onSelectService('FAQ Inquiry')} />

          {/* High-Impact CTA Banner */}
          <CtaBanner onRequestProposal={() => onSelectService('Services Proposal')} />
        </>
      )}
    </div>
  );
};
