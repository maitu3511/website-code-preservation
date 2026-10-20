import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Sparkles,
  Zap,
  ExternalLink,
  CheckCircle2,
  Phone,
  Code2,
  Layout,
  Palette,
  TrendingUp,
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
  ShieldCheck,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICE_RATE_CARD } from '../data/rateCardData';
import { SERVICES, COMPANY_INFO } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ServiceCategoryRateCard } from '../types';

interface ServicePricingDetailProps {
  serviceId: string;
  onBack: () => void;
  onSelectService: (serviceName: string) => void;
  onSwitchService?: (serviceId: string) => void;
}

export const ServicePricingDetail: React.FC<ServicePricingDetailProps> = ({
  serviceId,
  onBack,
  onSelectService,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<string>('all');

  // Find rate card data and general service data
  const currentCategory: ServiceCategoryRateCard = useMemo(() => {
    return (
      SERVICE_RATE_CARD.find((s) => s.id === serviceId) ||
      SERVICE_RATE_CARD[0]
    );
  }, [serviceId]);

  const generalService = useMemo(() => {
    return SERVICES.find((s) => s.id === serviceId);
  }, [serviceId]);

  // Extract distinct category groups if available (e.g. SEO, Social Media)
  const categoryGroups = useMemo(() => {
    const groups = new Set<string>();
    currentCategory.subServices.forEach((sub) => {
      if (sub.categoryGroup) groups.add(sub.categoryGroup);
    });
    return Array.from(groups);
  }, [currentCategory]);

  // Filter sub-services based on search and active group
  const filteredSubServices = useMemo(() => {
    return currentCategory.subServices.filter((sub) => {
      const matchesSearch =
        sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sub.price.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesGroup =
        activeGroup === 'all' || sub.categoryGroup === activeGroup;
      return matchesSearch && matchesGroup;
    });
  }, [currentCategory, searchQuery, activeGroup]);

  // Helper for dynamic icons
  const getCategoryIcon = (iconName: string, className: string = 'w-6 h-6') => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className={className} />;
      case 'Layout':
        return <Layout className={className} />;
      case 'Palette':
        return <Palette className={className} />;
      case 'TrendingUp':
        return <TrendingUp className={className} />;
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

  const handleOpenInNewTab = () => {
    const url = `${window.location.origin}${window.location.pathname}#pricing-${currentCategory.id}`;
    window.open(url, '_blank');
  };

  return (
    <div className="pt-24 pb-20 bg-white">
      {/* Top Breadcrumb & Return Action Bar */}
      <div className="sticky top-20 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200 py-3.5 px-4 sm:px-6 lg:px-8 shadow-2xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Pricing Packages</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center text-xs text-slate-500 font-medium">
              <span>Pricing Packages</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-900 font-bold">{currentCategory.title}</span>
            </div>

            <button
              type="button"
              onClick={handleOpenInNewTab}
              title="Open this service price list in a new tab"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-xs font-semibold transition-colors cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Open in New Tab</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        {/* Category Header Hero */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          data-pricing-box="true"
          className="pricing-box relative rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-slate-900 via-neutral-900 to-[#0A0A0A] text-white border-2 border-[#D4AF37]/50 shadow-xl overflow-hidden mb-10"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-slate-200 border border-white/15">
                {currentCategory.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#D4AF37]/20 text-[#F5D97A] border border-[#D4AF37]/40">
                {currentCategory.subServices.length} Itemized Deliverables
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold text-white/80 bg-white/5 border border-white/10">
                Starting Range: {currentCategory.startingPriceRange}
              </span>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#141414] border-2 border-[#D4AF37] flex items-center justify-center text-[#F5D97A] shadow-md shrink-0">
                  {getCategoryIcon(currentCategory.icon, 'w-7 h-7 sm:w-8 sm:h-8')}
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
                    {currentCategory.title}
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                    {generalService?.shortDesc ||
                      'Comprehensive starting rates and itemized deliverables. Inquire for tailored project scopes or instant WhatsApp consultation.'}
                  </p>
                </div>
              </div>

              {/* Starter Package Action Box */}
              <div data-pricing-box="true" data-pricing-detail="true" className="pricing-box bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 shrink-0 flex flex-col justify-center text-left md:text-right min-w-[240px]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5D97A]">
                  Starter Package Rate
                </span>
                <span className="text-2xl font-black text-white mt-0.5">
                  {generalService?.startingPrice || currentCategory.subServices[0]?.price || 'Custom Quote'}
                </span>
                <div className="mt-2.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(`${currentCategory.title} - Starter Package`)}
                    className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] text-black text-xs font-black hover:brightness-105 transition-all shadow-sm cursor-pointer text-center"
                  >
                    Inquire Starter
                  </button>
                  <a
                    href={`${COMPANY_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(
                      `Hello SMD Nexa Solution, I would like to inquire about the Starter Package for ${currentCategory.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Inquire on WhatsApp"
                    className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Base deliverables if available */}
            {generalService?.features && generalService.features.length > 0 && (
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Core Inclusions in Starter Scope:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs text-slate-200">
                  {generalService.features.slice(0, 4).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#F5D97A] shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Ad Spend Policy Disclaimer Banner */}
        {(currentCategory.requiresAdSpend ||
          ['google-meta-ads', 'digital-marketing', 'social-media-marketing'].includes(currentCategory.id)) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-5 sm:p-6 rounded-3xl bg-amber-50/90 border border-amber-300/80 text-amber-950 shadow-xs flex flex-col sm:flex-row items-start gap-4"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#0A0A0A] border border-[#D4AF37] flex items-center justify-center text-[#F5D97A] shrink-0 shadow-2xs">
              <Target className="w-5 h-5" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-extrabold text-amber-950 tracking-tight">
                  Official Ad Spend & Budget Clarification
                </h4>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-900 font-black uppercase tracking-wider">
                  Client Direct Ad Spend
                </span>
              </div>
              <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
                {currentCategory.adSpendNote ||
                  'For services requiring paid ad campaigns (Google Ads, Meta/Instagram Ads, YouTube Ads & Performance Marketing), the platform ad spend budget is paid directly by the client to the platform. Our listed rates cover 100% of campaign setup, audience targeting, high-converting ad creative design, A/B copy testing, bid management, and ongoing work handling.'}
              </p>
              <div className="pt-1 text-xs text-amber-800 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                <span>
                  <strong>महत्वपूर्ण:</strong> जिस सर्विस में Ads चलानी है, उसमें Ad Spend करने के चार्जेस क्लाइंट के रहेंगे (Direct Google/Meta को Pay होंगे)। यह लिस्टेड चार्जेस हमारे Work Handling, Management & Creatives के हैं।
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Section Heading & Filters */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>All Related Services & Itemized Rates</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-bold border border-slate-200">
                {filteredSubServices.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select any sub-service deliverable to get an instant scope breakdown or quote.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${currentCategory.title.toLowerCase()}...`}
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

        {/* Category Group Tabs if available */}
        {categoryGroups.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeGroup === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Deliverables ({currentCategory.subServices.length})
            </button>
            {categoryGroups.map((grp) => {
              const count = currentCategory.subServices.filter((s) => s.categoryGroup === grp).length;
              const isActive = activeGroup === grp;
              return (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setActiveGroup(grp)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <span>{grp}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Sub-Services Pricing Cards Grid */}
        {filteredSubServices.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 border border-dashed border-slate-300">
            <Search className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800">No matching sub-services found</h4>
            <p className="text-xs text-slate-500 mt-1">Try a different keyword or reset the search filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveGroup('all');
              }}
              className="mt-3 px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer hover:bg-slate-800"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredSubServices.map((sub, idx) => {
              const whatsappText = `Hello SMD Nexa Solution, I would like to inquire about *${sub.name}* (${currentCategory.title}) starting at ${sub.price}.`;
              const whatsappUrl = `${COMPANY_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(whatsappText)}`;

              return (
                <motion.div
                  key={idx}
                  data-pricing-box="true"
                  data-pricing-card="true"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.2) }}
                  className={`pricing-card pricing-box p-5 rounded-2xl bg-white border transition-all duration-200 flex flex-col justify-between hover:shadow-md ${
                    sub.popular
                      ? 'border-[#D4AF37]/80 ring-1 ring-[#D4AF37]/30 shadow-xs'
                      : 'border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div>
                    {/* Top Row: Group Pill & Popular Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      {sub.categoryGroup ? (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600">
                          {sub.categoryGroup}
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          Deliverable #{idx + 1}
                        </span>
                      )}

                      {sub.popular && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-black bg-gradient-to-r from-[#F5D97A] to-[#D4AF37]">
                          <Zap className="w-2.5 h-2.5 text-black" />
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Sub-service Name */}
                    <h3 className="text-sm font-bold text-slate-900 leading-snug">
                      {sub.name}
                    </h3>

                    {/* Ad spend note if applicable */}
                    {(sub.requiresAdSpend ||
                      currentCategory.id === 'google-meta-ads' ||
                      (currentCategory.requiresAdSpend &&
                        (sub.name.toLowerCase().includes('ad') ||
                          sub.name.toLowerCase().includes('campaign') ||
                          sub.name.toLowerCase().includes('lead gen')))) && (
                      <div className="mt-2 text-[10px] text-amber-800 bg-amber-50 rounded-md px-2 py-1 border border-amber-200/70 flex items-center gap-1 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>Ad spend paid by client directly; fee is for work handling</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Row: Price & Actions */}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-medium text-slate-500 block uppercase tracking-wider">
                        Starting Price
                      </span>
                      <span className="text-base font-black text-slate-900">
                        {sub.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Chat on WhatsApp about ${sub.name}`}
                        className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600" />
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          onSelectService(`${sub.name} (${currentCategory.title})`)
                        }
                        className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-[#0A0A0A] text-white hover:text-[#F5D97A] text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                      >
                        <span>Inquire</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom Custom Scope Guarantee Card */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] text-[#F5D97A] flex items-center justify-center shrink-0 shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-900">
                Need a multi-service bundle or custom enterprise estimate?
              </h4>
              <p className="text-xs text-slate-600 mt-0.5">
                We combine web development, design, and growth marketing into customized milestone milestones.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => onSelectService(`Custom Scope - ${currentCategory.title}`)}
              className="flex-1 md:flex-initial px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-[#0A0A0A] text-white text-xs font-bold cursor-pointer transition-colors shadow-2xs"
            >
              Get Custom Scope
            </button>
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-bold transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
