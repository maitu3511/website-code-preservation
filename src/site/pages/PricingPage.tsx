import React, { useState, useEffect, useMemo } from 'react';
import { PRICING_PLANS, PRICING_ADDONS, COMPANY_INFO } from '../data';
import { useData } from '../context/DataContext';
import { SERVICE_RATE_CARD } from '../data/rateCardData';
import {
  Check,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Phone,
  BarChart3,
  Search,
  ShoppingBag,
  Code2,
  Layout,
  Palette,
  TrendingUp,
  Target,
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
  Layers,
  ArrowLeft,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideLeftToRightText } from '../components/AnimatedHeadings';
import { ServicePricingDetail } from '../components/ServicePricingDetail';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ServiceCategoryRateCard } from '../types';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';

import { PricingGlassHeroVisual } from '../components/PricingGlassHeroVisual';
import { HeroZoomBackground } from '../components/HeroZoomBackground';

interface PricingPageProps {
  onSelectPlan: (planName: string) => void;
  initialServiceId?: string | null;
  onDetailServiceChange?: (serviceId: string | null) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({
  onSelectPlan,
  initialServiceId = null,
  onDetailServiceChange,
}) => {
  const { services } = useData();
  // Detail service state (when set, renders dedicated service pricing page)
  const [selectedDetailServiceId, setSelectedDetailServiceId] = useState<string | null>(
    initialServiceId
  );

  // Synchronize with prop if provided
  useEffect(() => {
    if (initialServiceId !== undefined) {
      setSelectedDetailServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  // Main pricing view mode: 'packages' (Service Starting Packages) vs 'retainers' (Growth Retainers)
  const [pricingMode, setPricingMode] = useState<'packages' | 'retainers'>('packages');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'onetime'>('monthly');

  // Filter and search state for service starting packages
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const addonIcons: Record<string, React.ReactNode> = {
    BarChart3: <BarChart3 className="w-5 h-5 text-[#1E5FFF]" />,
    Search: <Search className="w-5 h-5 text-[#8B2FE8]" />,
    ShoppingBag: <ShoppingBag className="w-5 h-5 text-[#C59B27]" />,
    Sparkles: <Sparkles className="w-5 h-5 text-[#E732C4]" />,
  };

  const domainTabs = [
    { id: 'all', label: `All Services (${SERVICE_RATE_CARD.length})` },
    { id: 'Engineering & Tech', label: 'Engineering & Tech' },
    { id: 'Design & Creative', label: 'Design & Creative' },
    { id: 'Marketing & Ads', label: 'Marketing & Ads' },
    { id: 'AI & Automation', label: 'AI & Automation' },
    { id: 'Growth & Conversion', label: 'Growth & Conversion' },
  ];

  const getServiceIcon = (iconName: string, className: string = 'w-5 h-5') => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className={className} />;
      case 'Layout':
        return <Layout className={className} />;
      case 'Palette':
        return <Palette className={className} />;
      case 'TrendingUp':
        return <TrendingUp className={className} />;
      case 'Share2':
        return <Share2 className={className} />;
      case 'Search':
        return <Search className={className} />;
      case 'Target':
        return <Target className={className} />;
      case 'BarChart3':
        return <BarChart3 className={className} />;
      case 'Bot':
        return <Bot className={className} />;
      case 'Terminal':
        return <Terminal className={className} />;
      case 'Smartphone':
        return <Smartphone className={className} />;
      case 'Cloud':
        return <Cloud className={className} />;
      case 'ShoppingCart':
        return <ShoppingCart className={className} />;
      case 'Award':
        return <Award className={className} />;
      case 'Video':
        return <Video className={className} />;
      case 'Wrench':
        return <Wrench className={className} />;
      case 'Lightbulb':
        return <Lightbulb className={className} />;
      default:
        return <Code2 className={className} />;
    }
  };

  // Combine rate card categories with additional service information
  const enrichedServicePackages = useMemo(() => {
    return SERVICE_RATE_CARD.map((rateCard) => {
      const matchedService = services.find((s) => s.id === rateCard.id);

      // Default features if not matched in services
      const fallbackFeatures = [
        'Custom Tailored Architecture & Deliverables',
        'Direct Review & Quality Assurance by Founder',
        'Commercial Licensing & 100% Code/Asset Ownership',
        'Post-Launch Priority Support & Fast Turnaround'
      ];

      return {
        ...rateCard,
        startingPrice: matchedService?.startingPrice || rateCard.subServices[0]?.price || 'Custom Quote',
        shortDesc:
          matchedService?.shortDesc ||
          `Specialized ${rateCard.title} services tailored for high conversion, modern standards, and scalable growth.`,
        features: matchedService?.features && matchedService.features.length > 0 ? matchedService.features : fallbackFeatures,
        popular: matchedService?.popular || ['web-development', 'ui-ux-design', 'digital-marketing', 'mobile-app-development', 'ai-automation'].includes(rateCard.id),
      };
    });
  }, [services]);

  // Filter services by category domain and search query
  const filteredServices = useMemo(() => {
    return enrichedServicePackages.filter((service) => {
      const matchesCategory =
        activeCategoryFilter === 'all' || service.category === activeCategoryFilter;
      const matchesSearch =
        service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.startingPrice.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.subServices.some((sub) => sub.name.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [enrichedServicePackages, activeCategoryFilter, searchQuery]);

  const handleSelectDetailService = (sId: string | null) => {
    setSelectedDetailServiceId(sId);
    if (sId) {
      window.location.hash = `pricing-${sId}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = 'pricing';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (onDetailServiceChange) {
      onDetailServiceChange(sId);
    }
  };

  // If a detail service is selected, render the dedicated Service Pricing Detail page!
  if (selectedDetailServiceId) {
    const matchedService = services.find((s) => s.id === selectedDetailServiceId);
    const detailTitle = matchedService ? `${matchedService.title} Pricing & Rate Card | SMD Nexa Solution` : 'Service Pricing & Packages | SMD Nexa Solution';
    const detailDesc = matchedService ? `Transparent pricing and rate card for ${matchedService.title}. Starting ${matchedService.startingPrice} with custom deliverables, 100% IP ownership, and zero hidden costs.` : PAGE_SEO.pricing.description;

    return (
      <>
        <SEO
          title={detailTitle}
          description={detailDesc}
          keywords={matchedService ? [matchedService.title, `${matchedService.title} cost`, `${matchedService.title} pricing`, 'SMD Nexa Solution rates'] : PAGE_SEO.pricing.keywords}
          canonicalUrl={`https://smdnexasolution.com/#pricing-${selectedDetailServiceId}`}
          breadcrumbs={[
            { name: 'Home', item: 'https://smdnexasolution.com/' },
            { name: 'Pricing', item: 'https://smdnexasolution.com/#pricing' },
            { name: matchedService ? matchedService.title : 'Service Detail', item: `https://smdnexasolution.com/#pricing-${selectedDetailServiceId}` }
          ]}
        />
        <ServicePricingDetail
          serviceId={selectedDetailServiceId}
          onBack={() => handleSelectDetailService(null)}
          onSelectService={(serviceName) => onSelectPlan(serviceName)}
          onSwitchService={(newServiceId) => handleSelectDetailService(newServiceId)}
        />
      </>
    );
  }

  return (
    <div className="pt-16 pb-20 bg-white">
      {/* Search Engine Optimization for Pricing */}
      <SEO {...PAGE_SEO.pricing} />

      {/* Page Header */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-10 sm:py-14 overflow-hidden border-b border-slate-200/80">
        {/* Topic-matched Zoom In & Zoom Out Background Image */}
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2000&auto=format&fit=crop"
          alt="Transparent Pricing & ROI Milestone Analytics Hub"
          overlayOpacity="bg-white/60 sm:bg-white/55"
        />

        {/* Subtle Ambient Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#1E5FFF]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-24 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-4 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              Transparent Pricing & Starting Packages
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111]">
            Clear Pricing Engineered for{' '}
            <SlideLeftToRightText
              words={[
                'Web Development',
                'High ROI & Growth',
                'UI/UX Design',
                'Digital Marketing',
                'AI & Automation',
              ]}
              interval={2700}
            />
          </h1>

          <p className="mt-3 text-sm sm:text-base text-[#555555] max-w-2xl mx-auto leading-relaxed">
            Choose a starting package for your project or browse all itemized related services and rates.
            Zero hidden fees, 100% intellectual property ownership.
          </p>

          {/* Premium 3D Translucent Glass Cards Hero Visual */}
          <PricingGlassHeroVisual />

          {/* Pricing Mode Switcher: Service Starting Packages vs All-Inclusive Retainers */}
          <div className="mt-7 inline-flex items-center p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => setPricingMode('packages')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                pricingMode === 'packages'
                  ? 'bg-[#0A0A0A] text-white shadow-sm'
                  : 'text-[#555555] hover:text-[#111111]'
              }`}
            >
              <Layers className="w-4 h-4 text-[#D4AF37]" />
              <span>Service Starting Packages</span>
            </button>
            <button
              type="button"
              onClick={() => setPricingMode('retainers')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                pricingMode === 'retainers'
                  ? 'bg-[#0A0A0A] text-white shadow-sm'
                  : 'text-[#555555] hover:text-[#111111]'
              }`}
            >
              <Zap className="w-4 h-4 text-[#D4AF37]" />
              <span>All-Inclusive Growth Retainers</span>
            </button>
          </div>
        </div>
      </section>

      {/* MODE 1: SERVICE STARTING PACKAGES WITH "OTHER RELATED SERVICES" OPTION */}
      {pricingMode === 'packages' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
          {/* Ad Spend Policy Clarification Notice */}
          <div className="mb-6 p-4 sm:p-5 rounded-3xl bg-amber-50/90 border border-amber-300/80 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-amber-950">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] border border-[#D4AF37] flex items-center justify-center text-[#F5D97A] shrink-0 mt-0.5 shadow-2xs">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-extrabold text-amber-950 tracking-tight">
                    Ad Spend Policy Note (विज्ञापन बजट स्पष्टीकरण)
                  </h4>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 font-black uppercase tracking-wider">
                    Paid Direct by Client
                  </span>
                </div>
                <p className="text-xs text-amber-900/90 mt-0.5 leading-relaxed font-medium">
                  For all paid advertising services (Google Ads, Meta/Instagram Ads, YouTube Ads & Performance Marketing), <strong>the official ad spend budget is paid directly by the client to Google / Meta</strong>. Our listed rates strictly cover professional campaign setup, creative design, audience targeting, A/B testing & full work handling charges.
                </p>
                <p className="text-[11px] text-amber-800 italic mt-0.5">
                  "जिस सर्विस में Ads चलानी है, उसमें Ad Spend करने के चार्जेस क्लाइंट के रहेंगे (Direct Platform को Pay होंगे)। यह लिस्टेड चार्जेस हमारे Work Handling & Management के हैं।"
                </p>
              </div>
            </div>
          </div>

          {/* Controls: Domain Tabs & Live Search */}
          <div className="space-y-4 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Category Filter Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
                {domainTabs.map((tab) => {
                  const isActive = activeCategoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveCategoryFilter(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0A0A0A] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search web dev, design, SEO..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:bg-white text-slate-900 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Service Packages Grid */}
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 border border-dashed border-slate-300">
              <Search className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <h4 className="text-base font-bold text-slate-800">No matching service packages found</h4>
              <p className="text-xs text-slate-500 mt-1">Try a different search keyword like "Web", "Design", or "Marketing".</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategoryFilter('all');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer hover:bg-slate-800"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
              {filteredServices.map((service, index) => {
                const whatsappText = `Hello SMD Nexa Solution, I would like to inquire about the *${service.title}* Starting Package (${service.startingPrice}).`;
                const whatsappUrl = `${COMPANY_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(whatsappText)}`;

                return (
                  <motion.div
                    key={service.id}
                    data-pricing-box="true"
                    data-pricing-card="true"
                    data-theme-frame="true"
                    initial={{ opacity: 0, y: 22, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: Math.min((index % 6) * 0.07, 0.35), ease: [0.16, 1, 0.3, 1] }}
                    className={`pricing-card pricing-box rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 bg-white hover:-translate-y-1.5 hover:shadow-lg ${
                      service.popular
                        ? 'ring-1 ring-purple-300/40 shadow-[0_4px_25px_rgba(124,58,237,0.12)]'
                        : 'shadow-2xs'
                    }`}
                  >
                    <div>
                      {/* Top Row: Category Pill & Popular Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600">
                          {service.category}
                        </span>

                        {service.popular && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-black bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] shadow-2xs">
                            <Zap className="w-2.5 h-2.5 text-black" />
                            Popular
                          </span>
                        )}
                      </div>

                      {/* Icon & Title */}
                      <div className="flex items-start gap-3.5 mb-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#0A0A0A] border border-[#D4AF37]/50 flex items-center justify-center text-[#F5D97A] shrink-0 shadow-xs">
                          {getServiceIcon(service.icon, 'w-5 h-5')}
                        </div>
                        <div>
                          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-snug">
                            {service.title}
                          </h3>
                          <span className="text-[11px] font-medium text-slate-500 block">
                            Range: {service.startingPriceRange}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed mb-5 line-clamp-2">
                        {service.shortDesc}
                      </p>

                      {/* Starting Price Package Box */}
                      <div data-pricing-detail="true" data-pricing-box="true" className="pricing-detail-card p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-amber-50/30 border border-amber-200/60 mb-5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Starting Package
                          </span>
                          <span className="text-xs text-slate-400 font-medium">
                            {service.subServices.length} options
                          </span>
                        </div>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="text-2xl font-black text-slate-900 tracking-tight">
                            {service.startingPrice}
                          </span>
                        </div>
                        {(service.requiresAdSpend ||
                          ['google-meta-ads', 'digital-marketing', 'social-media-marketing'].includes(service.id)) && (
                          <div className="mt-2 text-[10px] text-amber-800 bg-amber-100/60 rounded-lg px-2.5 py-1 border border-amber-300/50 flex items-center gap-1.5 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                            <span>Ad spend paid direct by client • Fee: Work handling</span>
                          </div>
                        )}
                      </div>

                      {/* Core Inclusions / Deliverables */}
                      <div data-pricing-detail="true" className="pricing-detail-card space-y-2 mb-6">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          Included in Starting Scope:
                        </div>
                        {service.features.slice(0, 4).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-tight">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions Area */}
                    <div className="pt-4 border-t border-slate-100 space-y-2.5">
                      {/* Other Related Services Option (Placed above Book Starting Package, number removed) */}
                      <button
                        type="button"
                        onClick={() => handleSelectDetailService(service.id)}
                        className="w-full py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-[#0A0A0A] text-slate-800 hover:text-white border border-slate-200 hover:border-[#D4AF37] text-xs font-bold transition-all flex items-center justify-between group cursor-pointer shadow-2xs"
                      >
                        <span className="font-bold">Other Related Services</span>
                        <span className="flex items-center gap-1 text-[11px] text-slate-500 group-hover:text-[#F5D97A] font-semibold">
                          <span>View Prices</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </button>

                      {/* Main Action Buttons */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectPlan(`${service.title} - Starting Package (${service.startingPrice})`)}
                          className="flex-1 py-3 px-4 rounded-xl bg-[#0A0A0A] hover:bg-neutral-800 text-white font-bold text-xs transition-colors cursor-pointer text-center shadow-xs"
                        >
                          Book Starting Package
                        </button>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Quick Chat on WhatsApp"
                          className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors shrink-0"
                        >
                          <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* MODE 2: ALL-INCLUSIVE GROWTH RETAINERS & MILESTONE PLANS */}
      {pricingMode === 'retainers' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
          {/* Billing Cycle Switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-[#0A0A0A] text-white shadow-sm'
                    : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                Monthly Growth Retainer
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('onetime')}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'onetime'
                    ? 'bg-[#0A0A0A] text-white shadow-sm'
                    : 'text-[#555555] hover:text-[#111111]'
                }`}
              >
                <span>Fixed Milestone / Turnkey</span>
                <span className="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-[#D4AF37]/20 text-[#C59B27]">
                  Save 15%
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => {
              const isPopular = plan.popular;
              const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceOneTime;
              const periodLabel = billingCycle === 'monthly' ? '/ month' : 'one-time milestone';

              return (
                <motion.div
                  key={plan.id}
                  data-pricing-box="true"
                  data-pricing-card="true"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`pricing-card pricing-box relative rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 ${
                    isPopular
                      ? 'bg-[#0A0A0A] text-white border-2 border-[#D4AF37] shadow-[0_20px_50px_rgba(212,175,55,0.2)]'
                      : 'bg-white text-[#111111] border border-slate-200/90 shadow-sm hover:border-slate-300'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] text-[#0A0A0A] text-xs font-black uppercase tracking-widest shadow-md">
                      ★ Most Popular Choice
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${
                        isPopular ? 'text-white' : 'text-[#111111]'
                      }`}>
                        {plan.name}
                      </h3>
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        isPopular
                          ? 'bg-[#1a1a1a] text-[#F5D97A] border border-[#D4AF37]/40'
                          : 'bg-slate-100 text-[#555555]'
                      }`}>
                        {plan.badge}
                      </span>
                    </div>

                    <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isPopular ? 'text-slate-300' : 'text-[#555555]'
                    }`}>
                      {plan.tagline}
                    </p>

                    <div className="mt-6 pb-6 border-b border-slate-200/30">
                      <div className="flex items-baseline gap-2">
                        <span className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${
                          isPopular ? 'text-white' : 'text-[#111111]'
                        }`}>
                          {price}
                        </span>
                        <span className={`text-xs sm:text-sm font-semibold ${
                          isPopular ? 'text-slate-400' : 'text-[#777777]'
                        }`}>
                          {periodLabel}
                        </span>
                      </div>
                      <p className={`text-xs mt-2 leading-relaxed ${
                        isPopular ? 'text-slate-300' : 'text-[#666666]'
                      }`}>
                        {plan.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className={`text-xs font-bold uppercase tracking-wider mb-2 ${
                        isPopular ? 'text-[#F5D97A]' : 'text-[#111111]'
                      }`}>
                        What's Included:
                      </div>
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-xs leading-snug">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            isPopular
                              ? 'bg-[#D4AF37] text-black'
                              : 'bg-slate-900 text-white'
                          }`}>
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className={isPopular ? 'text-slate-200' : 'text-[#333333]'}>
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-6 border-t border-dashed border-slate-200/40">
                      <div className={`text-xs font-bold uppercase tracking-wider mb-2.5 ${
                        isPopular ? 'text-[#F5D97A]' : 'text-[#555555]'
                      }`}>
                        Sprint Deliverables:
                      </div>
                      <div className="space-y-1.5">
                        {plan.deliverables.map((deliv, idx) => (
                          <div key={idx} className={`text-xs flex items-center gap-2 ${
                            isPopular ? 'text-slate-300' : 'text-[#555555]'
                          }`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                            <span>{deliv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6">
                    <button
                      type="button"
                      onClick={() => onSelectPlan(plan.name)}
                      className={`w-full py-3.5 px-6 rounded-2xl font-extrabold text-sm transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                        isPopular
                          ? 'bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] text-[#0A0A0A] hover:brightness-105 shadow-[0_4px_20px_rgba(212,175,55,0.4)]'
                          : 'bg-[#0A0A0A] text-white hover:bg-[#1f1f1f]'
                      }`}
                    >
                      <span>{plan.ctaText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className={`text-center text-[11px] mt-2.5 ${
                      isPopular ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      Reviewed directly by founder Maitri Mehta
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* Add-on Accelerators */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 mb-3">
            <Zap className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              Custom Sprints & Add-Ons
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111]">
            Boost Your Digital Growth Sprints
          </h2>
          <p className="mt-2 text-sm text-[#555555]">
            Modular upgrades you can bolt onto any package or commission as standalone rapid projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_ADDONS.map((addon) => (
            <div
              key={addon.id}
              data-pricing-box="true"
              data-pricing-card="true"
              className="pricing-card pricing-box p-6 rounded-3xl bg-[#F7F8FA] border border-slate-200/90 flex flex-col justify-between hover:border-slate-300 transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center mb-4 shadow-xs">
                  {addonIcons[addon.icon] || <Sparkles className="w-5 h-5 text-[#C59B27]" />}
                </div>
                <h4 className="text-base font-extrabold text-[#111111] leading-snug">
                  {addon.name}
                </h4>
                <p className="text-xs text-[#555555] mt-2 leading-relaxed">
                  {addon.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-base font-black text-[#111111]">{addon.price}</span>
                <button
                  type="button"
                  onClick={() => onSelectPlan(addon.name)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#D4AF37] text-xs font-bold text-[#111111] hover:text-[#C59B27] transition-all cursor-pointer"
                >
                  Add Sprint
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Zero Hidden Fees & Guarantee Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div data-pricing-box="true" className="pricing-box p-8 sm:p-12 rounded-3xl bg-[#0A0A0A] text-white border-2 border-[#D4AF37]/50 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-full blur-2xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F5D97A] text-xs font-bold mb-3">
                <ShieldCheck className="w-4 h-4" />
                <span>The SMD Nexa Client Pledge</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                100% Code & Asset Ownership. Transparent Terms.
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-2xl">
                We believe in total transparency. Every deliverable, repository, Figma file, and advertising account is 100% your intellectual property. We never hold your assets hostage or insert hidden maintenance clauses.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-slate-300">
                <span className="flex items-center gap-1.5 text-[#F5D97A] font-bold">
                  ✓ 24-Hour Proposal Turnaround
                </span>
                <span className="flex items-center gap-1.5 text-[#F5D97A] font-bold">
                  ✓ Direct Founder Oversight by Maitri Mehta
                </span>
                <span className="flex items-center gap-1.5 text-[#F5D97A] font-bold">
                  ✓ Live Staging Preview Environments
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                type="button"
                onClick={() => onSelectPlan('Custom Proposal')}
                className="px-6 py-3.5 rounded-xl font-extrabold text-sm text-[#0A0A0A] bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] hover:brightness-105 transition-all text-center cursor-pointer shadow-md"
              >
                Request Custom Scope
              </button>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#141414] hover:bg-black border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#F5D97A]" />
                <span>Call {COMPANY_INFO.formattedPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
