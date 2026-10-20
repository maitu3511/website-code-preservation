import React, { useEffect, useState } from 'react';
import { ServiceItem } from '../types';
import { COMPANY_INFO, SERVICES } from '../data';
import { DETAILED_SERVICE_DATA } from '../data/serviceProcessData';
import { getSubServicesForService, DetailedSubService } from '../data/subServicesData';
import { SubServiceDetailView } from './SubServiceDetailView';
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2,
  Layout,
  Palette,
  TrendingUp,
  Share2,
  Target,
  BarChart3,
  Bot,
  Terminal,
  Smartphone,
  Cloud,
  ShoppingCart,
  Award,
  Video,
  Wrench,
  Lightbulb,
  Clock,
  Send
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { motion } from 'motion/react';

interface ServiceDetailViewProps {
  service: ServiceItem;
  onBack: () => void;
  onSelectService: (serviceName: string) => void;
  onNavigateToService: (serviceId: string) => void;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  service,
  onBack,
  onSelectService,
  onNavigateToService
}) => {
  const [selectedSubServiceId, setSelectedSubServiceId] = useState<string | null>(null);

  // Scroll to top when detailed view is mounted or service changes
  useEffect(() => {
    setSelectedSubServiceId(null);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  }, [service.id]);

  const detailData = DETAILED_SERVICE_DATA[service.id];
  const subServicesList: DetailedSubService[] = getSubServicesForService(service.id, service.subServices);

  const currentSubService = selectedSubServiceId
    ? subServicesList.find((s) => s.id === selectedSubServiceId)
    : null;

  // If a sub-service is selected, render its full details view with image!
  if (currentSubService) {
    return (
      <SubServiceDetailView
        subService={currentSubService}
        allSiblingSubServices={subServicesList}
        onBackToParentService={() => {
          setSelectedSubServiceId(null);
          setTimeout(() => {
            const el = document.getElementById('sub-services-grid');
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 60);
        }}
        onBackToAllServices={onBack}
        onSelectService={onSelectService}
        onSelectAnotherSubService={(newSubId) => setSelectedSubServiceId(newSubId)}
      />
    );
  }

  const getIcon = (iconName: string) => {
    const props = { className: 'w-6 h-6 text-white' };
    switch (iconName) {
      case 'Code2':
        return <Code2 {...props} />;
      case 'Layout':
        return <Layout {...props} />;
      case 'Palette':
        return <Palette {...props} />;
      case 'TrendingUp':
        return <TrendingUp {...props} />;
      case 'Share2':
        return <Share2 {...props} />;
      case 'Target':
        return <Target {...props} />;
      case 'BarChart3':
        return <BarChart3 {...props} />;
      case 'Bot':
        return <Bot {...props} />;
      case 'Terminal':
        return <Terminal {...props} />;
      case 'Smartphone':
        return <Smartphone {...props} />;
      case 'Cloud':
        return <Cloud {...props} />;
      case 'ShoppingCart':
        return <ShoppingCart {...props} />;
      case 'Award':
        return <Award {...props} />;
      case 'Video':
        return <Video {...props} />;
      case 'Wrench':
        return <Wrench {...props} />;
      case 'Lightbulb':
        return <Lightbulb {...props} />;
      default:
        return <Zap {...props} />;
    }
  };

  // Other related services for quick navigation
  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* Top Navigation & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs sm:text-sm font-bold transition-all cursor-pointer group shadow-xs"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>← Back to Services</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="cursor-pointer hover:text-slate-800" onClick={onBack}>
            Services
          </span>
          <span>/</span>
          <span className="text-[#1E5FFF] font-bold">{service.title}</span>
        </div>
      </div>

      {/* Hero Banner Section */}
      <section className="mt-8 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E5FFF]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          {/* Left Column: Context & Information */}
          <div className="service-details-box lg:col-span-7 flex flex-col" data-service-details="true">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                {service.categoryLabel || service.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#D4AF37]/20 text-[#A67C00] border border-[#D4AF37]/30">
                {service.metrics}
              </span>
              {service.popular && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-800 border border-amber-500/30 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-800" /> Most Requested
                </span>
              )}
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-[#0A0A0A] border border-[#D4AF37] flex items-center justify-center shrink-0 shadow-sm">
                {getIcon(service.icon)}
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
                  {service.title}
                </h1>
                {/* Animated Gradient Accent Line under Service Title */}
                <div className="relative h-1.5 w-24 sm:w-36 rounded-full bg-slate-200 mt-2.5 mb-2 overflow-hidden shadow-2xs">
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                    className="w-full h-full bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37] rounded-full shadow-[0_0_10px_rgba(139,47,232,0.8)]"
                  />
                </div>
                {detailData?.tagline && (
                  <p className="text-sm sm:text-base font-semibold text-[#1E5FFF] mt-1">
                    {detailData.tagline}
                  </p>
                )}
              </div>
            </div>

            <p className="text-base sm:text-lg text-[#555555] leading-relaxed mt-2">
              {detailData?.scopeSummary || service.fullDesc || service.shortDesc}
            </p>

            {/* Quick action buttons - NO PRICES */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectService(service.title)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0A0A0A] hover:bg-neutral-800 transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-98"
              >
                <Send className="w-4 h-4 text-[#F5D97A]" />
                <span>Get Free Consultation & Proposal</span>
              </button>

              <a
                href={`${COMPANY_INFO.whatsappUrl}%20regarding%20${encodeURIComponent(service.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-[#128C7E] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Visual Image Banner */}
          <div className="lg:col-span-5" data-service-image="true">
            <div className="service-image-box relative rounded-2xl sm:rounded-3xl overflow-hidden h-72 sm:h-96 lg:h-[420px] w-full bg-slate-100 shadow-xl border border-slate-200">
              <img
                src={service.image}
                alt={service.imageAlt || service.title}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/75 backdrop-blur-md border border-white/20 text-white">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#F5D97A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D97A]" />
                  <span>Production-Grade Guarantee</span>
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  100% intellectual property ownership, verified deliverables, and dedicated engineering lead.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1: IS ME KYA KYA HOGA (Complete Deliverables & Full Scope) */}
      {/* ========================================================================= */}
      <section className="mt-14 pt-6">
        <div className="mb-10 text-center max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#1E5FFF] border border-blue-200/60 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Scope & Inclusions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight text-center">
            Is Service Me Kya Kya Hoga (What Is Included)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl mx-auto text-center">
            Client ko transparent aur clear scope milta hai. Har project ke sath deliverable assets, source code, setup, aur testing include hoti hai:
          </p>
        </div>

        {/* Deliverables Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {detailData?.deliverables ? (
            detailData.deliverables.map((item, idx) => (
              <div
                key={idx}
                data-service-box="true"
                className="service-card p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200 hover:border-[#1E5FFF]/40 hover:bg-white transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#1E5FFF] mb-3.5 shadow-2xs font-bold text-xs">
                    {idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#111111] mb-2 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            service.features.map((feature, idx) => (
              <div
                key={idx}
                data-service-box="true"
                className="service-card p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200 hover:border-[#1E5FFF]/40 hover:bg-white transition-all shadow-xs"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#1E5FFF] mb-3.5 shadow-2xs font-bold text-xs">
                  {idx + 1}
                </div>
                <h3 className="text-base font-bold text-[#111111] mb-1 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{feature}</span>
                </h3>
              </div>
            ))
          )}
        </div>

        {/* Sub-Services Showcase with Images & View More Button */}
        {subServicesList && subServicesList.length > 0 && (
          <div id="sub-services-grid" className="mt-12 pt-8 relative scroll-mt-24">
            {/* Animated Section Top Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-200 overflow-hidden rounded-full">
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#1E5FFF] via-[#8B2FE8] to-transparent"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-[#A67C00] border border-[#D4AF37]/40 text-xs font-extrabold uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Specialized Sub-Services</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight">
                  {service.title} Ke Sub-Services
                </h3>
                {/* Animated Gradient Line under Sub-Services title */}
                <div className="relative h-1 w-20 rounded-full bg-slate-200 mt-2 mb-2 overflow-hidden shadow-2xs">
                  <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                    className="w-full h-full bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37] rounded-full"
                  />
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                  Har specialized project ke liye customized execution model available hai. Har sub-service ka full scope aur process dekhne ke liye <strong>View More</strong> par click karein:
                </p>
              </div>

              <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl self-start sm:self-auto">
                {subServicesList.length} Specialized Offerings
              </span>
            </div>

            {/* Sub-Services List: Line-separated with animated dividers */}
            <div className="flex flex-col">
              {subServicesList.map((sub, sIdx) => {
                const isImageLeft = sIdx % 2 === 0;
                const subNumber = String(sIdx + 1).padStart(2, '0');

                return (
                  <React.Fragment key={sub.id}>
                    <div
                      data-subservice-card="true"
                      data-service-card="true"
                      className="service-card py-8 sm:py-12 transition-all duration-300 group"
                    >
                    <div
                      className={`flex flex-col lg:flex-row ${
                        isImageLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      } items-center lg:items-stretch gap-8 lg:gap-12`}
                    >
                      {/* Image Column */}
                      <div className="w-full lg:w-1/2 flex flex-col justify-center" data-service-image="true">
                        <div className="service-image-box relative rounded-2xl sm:rounded-3xl overflow-hidden h-64 sm:h-80 lg:h-[340px] w-full bg-slate-100 shadow-md border border-slate-200/80 group/img">
                          <img
                            src={sub.image}
                            alt={sub.imageAlt || sub.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700 ease-out"
                          />
                          {/* Gradient Overlays */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30 pointer-events-none" />

                          {/* Top Overlays */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                              {service.title}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-black bg-[#D4AF37] text-black shadow-md">
                              #{subNumber}
                            </span>
                          </div>

                          {/* Bottom Overlays */}
                          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
                            <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-black/75 backdrop-blur-md text-[#F5D97A] border border-[#D4AF37]/30 shadow-md flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#F5D97A]" />
                              {sub.timeline}
                            </span>

                            {sub.popular && (
                              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] shadow-md">
                                <Zap className="w-3.5 h-3.5 text-[#0A0A0A]" />
                                Popular
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Description & Scope Column */}
                      <div className="service-details-box w-full lg:w-1/2 flex flex-col justify-between" data-service-details="true">
                        <div>
                          {/* Meta Badges */}
                          <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                              {service.title} Specialization
                            </span>
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 text-[#1E5FFF] border border-blue-200/50 flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#1E5FFF]" />
                              {sub.timeline}
                            </span>
                            {sub.popular && (
                              <span className="text-[11px] font-extrabold text-[#DE0B65] flex items-center gap-1">
                                <Zap className="w-3 h-3 text-[#DE0B65]" /> In Demand
                              </span>
                            )}
                          </div>

                          {/* Sub-Service Title */}
                          <div className="mb-3">
                            <h3
                              onClick={() => setSelectedSubServiceId(sub.id)}
                              className="text-2xl sm:text-3xl font-extrabold text-neutral-900 hover:text-[#1E5FFF] transition-colors leading-tight cursor-pointer"
                            >
                              {sub.name}
                            </h3>
                          </div>

                          {/* Descriptions */}
                          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                            {sub.description || sub.shortDesc}
                          </p>

                          {/* Deliverables / Scope Included */}
                          {sub.deliverables && sub.deliverables.length > 0 && (
                            <div className="mt-5 border-t border-slate-100 pt-4">
                              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
                                Scope & Deliverables Included:
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {sub.deliverables.map((item, dIdx) => (
                                  <div key={dIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                    <span className="leading-snug">{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedSubServiceId(sub.id)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A0A0A] hover:bg-neutral-800 transition-all cursor-pointer shadow-sm hover:shadow-md group/btn"
                          >
                            <span>View More</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 text-[#F5D97A]" />
                          </button>

                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={`${COMPANY_INFO.whatsappUrl}%20regarding%20${encodeURIComponent(sub.name)}%20(${encodeURIComponent(service.title)})`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Chat on WhatsApp"
                              className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center gap-1.5 text-xs font-bold"
                            >
                              <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                              <span className="hidden sm:inline">WhatsApp</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => onSelectService(`${service.title} - ${sub.name}`)}
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer border border-slate-200"
                            >
                              <span>Get Proposal</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Animated Divider between sub-services */}
                    {sIdx < subServicesList.length - 1 && (
                      <div className="relative w-full py-6 sm:py-8 flex items-center justify-center overflow-hidden">
                        <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-slate-200 to-transparent relative overflow-hidden rounded-full">
                          <motion.div
                            animate={{ x: ['-100%', '220%'] }}
                            transition={{ repeat: Infinity, duration: 4 + (sIdx % 2) * 0.8, ease: 'linear' }}
                            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#1E5FFF] via-[#8B2FE8] to-transparent opacity-90"
                          />
                        </div>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

        {/* Tech Stack & Standards Used */}
        {detailData?.techStack && (
          <div className="mt-6 p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Technology & Industry Standards
              </span>
              <span className="text-sm font-extrabold text-[#111111]">
                Frameworks, tools, and platforms utilized for this service:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {detailData.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-lg text-xs font-bold bg-white text-slate-800 border border-slate-200 shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: BENEFITS & CLIENT ASSURANCES */}
      {/* ========================================================================= */}
      {detailData?.benefits && (
        <section className="mt-16 pt-10 border-t border-slate-200">
          <div className="mb-8 text-center max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#111111] tracking-tight text-center">
              Why Choose SMD Nexa For {service.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 text-center">
              Measurable business outcomes and technical assurances:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detailData.benefits.map((benefit, bIdx) => (
              <div
                key={bIdx}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#C59B27] mb-3">
                  <Zap className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#111111] mb-1">
                  {benefit.title}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: CALL TO ACTION */}
      {/* ========================================================================= */}
      <section className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0A0A0A] to-[#141414] border border-[#D4AF37]/40 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#1E5FFF]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <span className="px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D97A] text-xs font-bold uppercase tracking-wider">
            Ready to Begin?
          </span>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 tracking-tight">
            Let's Engineer Your {service.title} Project
          </h3>

          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Get a tailored architecture roadmap, custom scope timeline, and dedicated project manager. Direct discussion with founder Maitri Mehta.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectService(service.title)}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 transition-all cursor-pointer shadow-lg flex items-center gap-2"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`${COMPANY_INFO.whatsappUrl}%20regarding%20${encodeURIComponent(service.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Discussion</span>
            </a>

            <button
              type="button"
              onClick={onBack}
              className="px-4 py-3.5 rounded-xl font-semibold text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              ← Explore Other Services
            </button>
          </div>
        </div>
      </section>

      {/* Explore Other Services Strip */}
      <section className="mt-14 pt-8 border-t border-slate-200">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Explore Other Specialized Capabilities:
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {otherServices.map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => onNavigateToService(other.id)}
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-[#1E5FFF] hover:shadow-md transition-all text-left cursor-pointer group flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-[#0A0A0A] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-bold text-slate-900 group-hover:text-[#1E5FFF] truncate">
                  {other.title}
                </div>
                <div className="text-[11px] text-slate-400 truncate">
                  {other.categoryLabel || other.category}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#1E5FFF] group-hover:translate-x-0.5 transition-all" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
