import React from 'react';
import { useData } from '../context/DataContext';
import { COMPANY_INFO } from '../data';
import {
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
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  MessageCircle,
  Lock,
  FileText,
  HeartHandshake
} from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onSelectService: (serviceName?: string) => void;
  onNavigateToServices?: () => void;
  onNavigateToService?: (serviceId: string) => void;
}

interface TrustGuarantee {
  id: string;
  number: string;
  title: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  verificationBadge: string;
  themeColor: string;
  accentBg: string;
  accentBorder: string;
}

const TRUST_GUARANTEES: TrustGuarantee[] = [
  {
    id: 'code-ownership',
    number: '01',
    title: '100% Code & Asset Ownership',
    badge: 'Zero Vendor Lock-In',
    icon: Code2,
    description:
      'You own 100% of the GitHub repositories, Figma source files, database schemas, and cloud deployment credentials from day one. No hostage code, no hidden licensing fees, and no strings attached.',
    verificationBadge: 'Complete Repository & IP Handover',
    themeColor: '#7C3AED',
    accentBg: 'bg-purple-50',
    accentBorder: 'border-purple-200'
  },
  {
    id: 'milestone-billing',
    number: '02',
    title: 'Milestone-Based Transparent Billing',
    badge: 'Zero Financial Risk',
    icon: Lock,
    description:
      'Never pay blind retainers or deal with hidden agency surprises. Billing is strictly tied to verified sprint milestone deliverables. You only pay when you inspect, test, and approve each release.',
    verificationBadge: 'Pay-on-Milestone Approval Standard',
    themeColor: '#1E5FFF',
    accentBg: 'bg-blue-50',
    accentBorder: 'border-blue-200'
  },
  {
    id: 'nda-protection',
    number: '03',
    title: 'Mutual NDA & Strict Confidentiality',
    badge: 'Bank-Grade Privacy',
    icon: FileText,
    description:
      'Your business proprietary logic, trade secrets, data architectures, and product ideas are protected under an enforceable legal Non-Disclosure Agreement signed before project kickoff.',
    verificationBadge: 'Legal NDA Executed Before Kickoff',
    themeColor: '#10B981',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200'
  },
  {
    id: 'founder-oversight',
    number: '04',
    title: 'Direct Founder Oversight (Maitri Mehta)',
    badge: 'Direct Executive Access',
    icon: Award,
    description:
      'Zero junior-intern handoffs or bureaucratic middleman account managers. Founder & Main Designer Maitri Mehta personally leads architectural design, UI/UX systems, and weekly sprint demos.',
    verificationBadge: 'Direct WhatsApp & Weekly Video Calls',
    themeColor: '#F59E0B',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-200'
  },
  {
    id: 'speed-sla',
    number: '05',
    title: 'Google Lighthouse 95+ & Speed SLA',
    badge: 'Contractual Performance',
    icon: Zap,
    description:
      'We contractually guarantee sub-second page loads, flawless mobile touch ergonomics, and clean modern Next.js/React architectures. If it doesn’t hit 95+ on Google Lighthouse, we optimize it until it does.',
    verificationBadge: 'Sub-1.2s Load Speed Guaranteed',
    themeColor: '#0284C7',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-200'
  },
  {
    id: 'post-handover-support',
    number: '06',
    title: '30-Day Post-Handover Support',
    badge: '30-Day Free Support',
    icon: HeartHandshake,
    description:
      'After final website handover, you receive 30 days of complimentary support for small bug fixes, minor text/photo adjustments, and small tweaks. New feature requests, extra pages, or large architectural changes requested after handover are billed separately based on scope.',
    verificationBadge: 'Free Small Changes • Paid New Features',
    themeColor: '#EC4899',
    accentBg: 'bg-pink-50',
    accentBorder: 'border-pink-200'
  }
];

export const Services: React.FC<ServicesProps> = ({
  onSelectService,
  onNavigateToServices,
  onNavigateToService
}) => {
  const { services } = useData();
  const allServicesList = services;

  const handleGoToServicesPage = () => {
    if (onNavigateToServices) {
      onNavigateToServices();
    } else {
      window.location.hash = 'services';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleServiceClick = (serviceId: string) => {
    if (onNavigateToService) {
      onNavigateToService(serviceId);
    } else if (onNavigateToServices) {
      onNavigateToServices();
      setTimeout(() => {
        const el = document.getElementById(`service-${serviceId}`);
        if (el) {
          const yOffset = -90;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.location.hash = 'services';
      setTimeout(() => {
        const el = document.getElementById(`service-${serviceId}`);
        if (el) {
          const yOffset = -90;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 150);
    }
  };

  const getServiceMarqueeIcon = (iconName: string) => {
    const props = { className: 'w-4 h-4 text-white' };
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

  const whatsappTrustUrl = `https://wa.me/918460107287?text=${encodeURIComponent(
    'Hello Maitri Mehta, I would like to discuss a project with SMD Nexa Solution and learn more about your SLA guarantees.'
  )}`;

  return (
    <section id="services" className="relative bg-[#FAFAFA] text-[#111111] overflow-hidden">
      {/* =========================================================================
          STAGE 1: THE SMD NEXA CLIENT TRUST STANDARD & ZERO-RISK GUARANTEES
          (Builds immediate, unshakable client trust upon reading)
          ========================================================================= */}
      <div className="pt-20 pb-16 sm:pt-28 sm:pb-20 border-b border-neutral-200 bg-white relative">
        {/* Subtle background ambient glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-emerald-500/5 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200/90 shadow-2xs mb-4"
            >
              <ShieldCheck className="w-4 h-4 text-[#7C3AED]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                The SMD Nexa Client Trust Standard
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#111111] tracking-tight leading-[1.18] text-center"
            >
              Built on Absolute Trust, Transparency &{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#7C3AED] to-[#EC4899]">
                Ironclad Guarantees
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto leading-relaxed"
            >
              Most agencies make vague promises and hide behind bloated invoices. We eliminate every client risk with contractually guaranteed deliverables, complete code ownership, and direct founder accountability.
            </motion.p>
          </div>

          {/* 6 Trust & Assurance Guarantee Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {TRUST_GUARANTEES.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  className="group relative p-6 sm:p-7 rounded-3xl bg-slate-50/70 border border-slate-200/90 hover:border-[#7C3AED] hover:bg-white hover:shadow-[0_16px_36px_rgba(124,58,237,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Header: Number, Icon & Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-2xl ${item.accentBg} ${item.accentBorder} border flex items-center justify-center transition-transform group-hover:scale-110`}
                        >
                          <IconComp className="w-5 h-5" style={{ color: item.themeColor }} />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-400">
                          RULE {item.number}
                        </span>
                      </div>

                      <span
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${item.accentBg} border ${item.accentBorder}`}
                        style={{ color: item.themeColor }}
                      >
                        {item.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-[#111111] group-hover:text-[#7C3AED] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-2.5 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>

                    {item.id === 'post-handover-support' && (
                      <div className="mt-3.5 p-3 rounded-2xl bg-pink-50/70 border border-pink-200/60 text-[11px] space-y-1.5">
                        <div className="flex items-start gap-1.5 text-emerald-800 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>Included Free: Small bug fixes, minor text/photo tweaks & small UI adjustments.</span>
                        </div>
                        <div className="flex items-start gap-1.5 text-slate-700 font-medium">
                          <span className="w-3.5 h-3.5 text-pink-600 font-black shrink-0 text-center leading-none mt-0.5">•</span>
                          <span>Extra Charges: New features, new pages, or large changes after handover.</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Verification Checkmark */}
                  <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center gap-2">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0"
                      style={{ color: item.themeColor }}
                    />
                    <span className="text-xs font-bold text-slate-800">
                      {item.verificationBadge}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Client Peace of Mind Assurance Bar & Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-neutral-900 to-slate-900 text-white shadow-xl"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              
              <div className="space-y-2 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#F5D97A] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Zero-Risk Client Onboarding</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Ready to Start Your Project with Guaranteed Peace of Mind?
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  Every partnership includes a signed mutual NDA, milestone-tied contracts, weekly video demonstrations, and direct WhatsApp access to founder Maitri Mehta.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectService()}
                  className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-white hover:bg-slate-100 text-[#111111] text-xs sm:text-sm font-black transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Request Guaranteed Proposal</span>
                  <ArrowRight className="w-4 h-4 text-[#7C3AED] group-hover:translate-x-0.5 transition-transform" />
                </button>

                <a
                  href={whatsappTrustUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Founder</span>
                </a>
              </div>

            </div>
          </motion.div>

        </div>
      </div>

      {/* =========================================================================
          STAGE 2: FULL SPECTRUM TECHNOLOGY & GROWTH - SINGLE CONTINUOUS AUTO-SCROLLING LINE
          (Displays all service names in 1 continuous stream + Redirect to Services Page)
          ========================================================================= */}
      <div className="py-16 sm:py-20 bg-[#F7F8FA] overflow-hidden relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8 sm:mb-10"
        >
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-purple-200/80 shadow-2xs mb-3">
            <Sparkles className="w-4 h-4 text-[#7C3AED]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#7C3AED]">
              Full Spectrum Technology & Capabilities
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#111111] tracking-tight">
            Our Complete Service Ecosystem
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto">
            Explore our end-to-end capabilities across engineering, design, marketing funnels, and automation.
          </p>
        </motion.div>

        {/* 1 Single Line Auto-Scrolling Marquee (Continuous Infinite Stream) */}
        <div className="relative w-full overflow-hidden">
          {/* Left and Right Edge Fade Gradients */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-36 bg-gradient-to-r from-[#F7F8FA] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-36 bg-gradient-to-l from-[#F7F8FA] to-transparent z-20 pointer-events-none" />

          {/* Single Continuous Scrolling Line */}
          <div className="overflow-hidden flex">
            <div className="animate-marquee-slow flex items-center gap-3 sm:gap-4 py-2">
              {[...allServicesList, ...allServicesList].map((service, index) => {
                const serviceColor = service.color || '#1E5FFF';
                const serviceGradient = service.gradient || 'from-[#1E5FFF] to-[#7C3AED]';

                return (
                  <div
                    key={`${service.id}-${index}`}
                    onClick={() => handleServiceClick(service.id)}
                    className="group relative flex items-center gap-3.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-2xl bg-white border border-[#e2e6f3] shadow-2xs hover:shadow-md hover:border-[#1E5FFF] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer shrink-0"
                    style={{ minWidth: '240px', maxWidth: '320px' }}
                  >
                    {/* Vibrant Accent Color Bar on Hover */}
                    <div
                      className="absolute top-0 left-0 bottom-0 w-1.5 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ backgroundColor: serviceColor }}
                    />

                    {/* Service Icon with Gradient Background */}
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${serviceGradient} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}
                    >
                      {getServiceMarqueeIcon(service.icon)}
                    </div>

                    {/* Service Title & Action */}
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs sm:text-sm font-bold text-[#111111] group-hover:text-[#1E5FFF] transition-colors truncate">
                          {service.title}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1E5FFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>
                      <span className="text-[11px] text-slate-500 font-medium block truncate mt-0.5">
                        {service.shortDesc || 'Custom Enterprise Solution'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* View All Services CTAs below marquee */}
        <div className="mt-10 sm:mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3.5 px-4">
          <button
            type="button"
            onClick={handleGoToServicesPage}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#111111] hover:bg-[#1E5FFF] text-white text-xs sm:text-sm font-bold transition-all shadow-xs hover:shadow-md cursor-pointer group"
          >
            <span>View All Services & Pricing Rate Card</span>
            <ArrowRight className="w-4 h-4 text-[#F5D97A] group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => onSelectService()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-semibold border border-slate-300 transition-colors shadow-2xs cursor-pointer"
          >
            <span>Get Free Custom Proposal</span>
          </button>
        </div>

      </div>
    </section>
  );
};
