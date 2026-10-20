import React, { useEffect } from 'react';
import { DetailedSubService } from '../data/subServicesData';
import { COMPANY_INFO } from '../data';
import {
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  Send,
  Zap,
  ArrowRight,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { motion } from 'motion/react';

interface SubServiceDetailViewProps {
  subService: DetailedSubService;
  onBackToParentService: () => void;
  onBackToAllServices: () => void;
  onSelectService: (serviceName: string) => void;
  onSelectAnotherSubService?: (subServiceId: string) => void;
  allSiblingSubServices?: DetailedSubService[];
}

export const SubServiceDetailView: React.FC<SubServiceDetailViewProps> = ({
  subService,
  onBackToParentService,
  onBackToAllServices,
  onSelectService,
  onSelectAnotherSubService,
  allSiblingSubServices = []
}) => {
  // Scroll to top smoothly when sub-service changes
  useEffect(() => {
    window.scrollTo({ top: 100, behavior: 'smooth' });
  }, [subService.id]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fadeIn">
      {/* Top Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToParentService}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#111111] text-xs sm:text-sm font-bold transition-all cursor-pointer group shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>← Back to {subService.parentServiceName}</span>
          </button>

          <button
            type="button"
            onClick={onBackToAllServices}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            ← Back to Services
          </button>
        </div>

        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span className="cursor-pointer hover:text-slate-800" onClick={onBackToAllServices}>
            Services
          </span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="cursor-pointer hover:text-slate-800 text-slate-700" onClick={onBackToParentService}>
            {subService.parentServiceName}
          </span>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-[#1E5FFF] font-bold">{subService.name}</span>
        </div>
      </div>

      {/* Hero Banner Section with Image */}
      <section className="mt-8 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 lg:p-12 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E5FFF]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
          {/* Left Column: Information */}
          <div className="service-details-box lg:col-span-7 flex flex-col" data-service-details="true">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-[#1E5FFF] border border-blue-200/60">
                Sub-Service of {subService.parentServiceName}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" /> {subService.timeline}
              </span>
              {subService.popular && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-800 border border-amber-500/30 flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-800" /> Highly In-Demand
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
              {subService.name}
            </h1>
            {/* Animated Gradient Accent Line */}
            <div className="relative h-1.5 w-24 sm:w-36 rounded-full bg-slate-200 mt-2.5 mb-4 overflow-hidden shadow-2xs">
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
                className="w-full h-full bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37] rounded-full shadow-[0_0_10px_rgba(139,47,232,0.8)]"
              />
            </div>

            <p className="text-base sm:text-lg text-[#444444] leading-relaxed mb-6">
              {subService.description}
            </p>

            {/* Quick Highlights */}
            {subService.keyHighlights && subService.keyHighlights.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {subService.keyHighlights.map((highlight, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{highlight}</span>
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectService(`${subService.parentServiceName} - ${subService.name}`)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0A0A0A] hover:bg-neutral-800 transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-98"
              >
                <Send className="w-4 h-4 text-[#F5D97A]" />
                <span>Get Proposal for {subService.name}</span>
              </button>

              <a
                href={`${COMPANY_INFO.whatsappUrl}%20regarding%20${encodeURIComponent(subService.name)}%20(${encodeURIComponent(subService.parentServiceName)})`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-[#128C7E] bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors shadow-xs"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>
          </div>

          {/* Right Column: High-Res Sub-Service Image */}
          <div className="lg:col-span-5" data-service-image="true">
            <div className="service-image-box relative rounded-2xl sm:rounded-3xl overflow-hidden h-72 sm:h-96 lg:h-[420px] w-full bg-slate-100 shadow-xl border border-slate-200">
              <img
                src={subService.image}
                alt={subService.imageAlt || subService.name}
                className="w-full h-full object-cover"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-white/20 text-white">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#F5D97A]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D97A]" />
                  <span>Specialized Execution Standard</span>
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Tailored milestone deliveries, clean documentation, and direct strategic oversight.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: IS SUB-SERVICE ME KYA KYA HOGA */}
      <section className="mt-14 pt-6">
        <div className="mb-10 text-center max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#1E5FFF] border border-blue-200/60 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Scope & Deliverables</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight text-center">
            Is Sub-Service Me Kya Kya Hoga (What Is Included)
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-2xl mx-auto text-center">
            {subService.name} ke sath transparent scope aur concrete deliverables provide kiye jate hain:
          </p>
        </div>

        {/* Deliverables Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subService.deliverables.map((item, idx) => (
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
                  <span>{item}</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Engineered to enterprise standards with full quality verification before milestone sign-off.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Strip */}
        {subService.techStack && subService.techStack.length > 0 && (
          <div className="mt-8 p-6 rounded-2xl bg-white border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-1">
                Technologies & Tools Used
              </span>
              <span className="text-sm font-extrabold text-[#111111]">
                Production frameworks and platforms for {subService.name}:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {subService.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-50 text-slate-800 border border-slate-200 shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Call to Action Banner */}
      <section className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0A0A0A] to-[#141414] border border-[#D4AF37]/40 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#1E5FFF]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <span className="px-3.5 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F5D97A] text-xs font-bold uppercase tracking-wider">
            Ready to Begin?
          </span>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-4 tracking-tight">
            Start Your {subService.name} Project
          </h3>

          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Get a transparent roadmap, milestone timeline, and dedicated lead architect directly overseen by founder Maitri Mehta.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectService(`${subService.parentServiceName} - ${subService.name}`)}
              className="px-6 py-3.5 rounded-xl font-bold text-sm text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 transition-all cursor-pointer shadow-lg flex items-center gap-2"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`${COMPANY_INFO.whatsappUrl}%20regarding%20${encodeURIComponent(subService.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Discussion</span>
            </a>

            <button
              type="button"
              onClick={onBackToParentService}
              className="px-4 py-3.5 rounded-xl font-semibold text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              ← Back to {subService.parentServiceName}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
