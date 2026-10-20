import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Sparkles,
  Zap,
  ArrowRight,
  HelpCircle,
  CheckCircle2,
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
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICE_RATE_CARD } from '../data/rateCardData';
import { ServiceCategoryRateCard, SubServiceItem } from '../types';
import { COMPANY_INFO } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServiceRateCardProps {
  onSelectService: (serviceName: string) => void;
  title?: string;
  subtitle?: string;
}

export const ServiceRateCard: React.FC<ServiceRateCardProps> = ({
  onSelectService,
  title = 'Complete 16-Category Service Rate Card',
  subtitle = 'Comprehensive starting prices for all services & sub-services. Search any deliverable or filter by category.'
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDomain, setActiveDomain] = useState<string>('all');
  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>('all');

  const domainTabs = [
    { id: 'all', label: 'All Categories' },
    { id: 'Engineering & Tech', label: 'Engineering & Tech' },
    { id: 'Design & Creative', label: 'Design & Creative' },
    { id: 'Marketing & Ads', label: 'Marketing & Ads' },
    { id: 'AI & Analytics', label: 'AI & Analytics' },
    { id: 'Support & Advisory', label: 'Support & Advisory' },
  ];

  const getIcon = (iconName: string, className: string = 'w-5 h-5') => {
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
        return <Zap className={className} />;
    }
  };

  // Filter categories and their sub-services
  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return SERVICE_RATE_CARD.map((cat) => {
      // Check domain match
      const domainMatch = activeDomain === 'all' || cat.category === activeDomain;
      // Check specific category match if set
      const categoryTabMatch = selectedCategoryTab === 'all' || cat.id === selectedCategoryTab;

      if (!domainMatch || !categoryTabMatch) {
        return null;
      }

      // If search query is empty, return category with all subServices
      if (!query) {
        return cat;
      }

      // Match category title, note, or individual subServices
      const catMatches = cat.title.toLowerCase().includes(query) || cat.category.toLowerCase().includes(query);
      const matchingSubServices = cat.subServices.filter(
        (sub) =>
          sub.name.toLowerCase().includes(query) ||
          (sub.categoryGroup && sub.categoryGroup.toLowerCase().includes(query)) ||
          sub.price.toLowerCase().includes(query)
      );

      if (catMatches) {
        return cat; // Return all sub-services if category itself matches
      }

      if (matchingSubServices.length > 0) {
        return {
          ...cat,
          subServices: matchingSubServices,
        };
      }

      return null;
    }).filter(Boolean) as ServiceCategoryRateCard[];
  }, [searchQuery, activeDomain, selectedCategoryTab]);

  const totalSubServicesCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.subServices.length, 0);
  }, [filteredCategories]);

  return (
    <section id="service-rate-card" className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50/80 border border-[#D4AF37]/50 shadow-xs mb-4">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              Transparent Service Pricing Index
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Search Bar & Domain Filters */}
        <div className="space-y-4 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Domain Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {domainTabs.map((tab) => {
                const isActive = activeDomain === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveDomain(tab.id);
                      setSelectedCategoryTab('all');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#0A0A0A] text-white shadow-md border border-[#D4AF37]/60'
                        : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-transparent hover:border-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sub-service (e.g. Shopify, SEO, Reel)..."
                className="w-full pl-9.5 pr-8 py-2.5 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#1E5FFF] focus:bg-white text-slate-900 placeholder-slate-400 shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* 16 Quick Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap mr-1">
              Categories:
            </span>
            <button
              type="button"
              onClick={() => setSelectedCategoryTab('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategoryTab === 'all'
                  ? 'bg-[#D4AF37] text-black font-extrabold shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All (16)
            </button>
            {SERVICE_RATE_CARD.map((cat) => {
              const isSelected = selectedCategoryTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategoryTab(cat.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#D4AF37] text-black font-extrabold shadow-xs'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat.number}. {cat.title.split('(')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter & Reset */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6 px-1">
          <div>
            Showing <strong className="text-slate-900">{totalSubServicesCount}</strong> sub-services across{' '}
            <strong className="text-slate-900">{filteredCategories.length}</strong> categories
          </div>
          {(searchQuery || activeDomain !== 'all' || selectedCategoryTab !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveDomain('all');
                setSelectedCategoryTab('all');
              }}
              className="text-[#C59B27] hover:text-[#B58A18] font-bold cursor-pointer underline underline-offset-2"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Rate Card Grid */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 border border-slate-200">
            <HelpCircle className="w-10 h-10 text-slate-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-slate-800">No matching sub-services found</h4>
            <p className="text-xs text-slate-500 mt-1">
              Try searching with a broader keyword like "Website", "Logo", "Ads", or "AI".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveDomain('all');
                setSelectedCategoryTab('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.03)] overflow-hidden"
              >
                {/* Category Header Banner */}
                <div className="p-5 sm:p-6 bg-gradient-to-r from-slate-900 via-[#141414] to-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800">
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-[#0A0A0A] border border-[#D4AF37]/50 flex items-center justify-center text-[#F5D97A] shrink-0 shadow-sm">
                      {getIcon(category.icon, 'w-5 h-5')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-[#D4AF37]/20 text-[#F5D97A] border border-[#D4AF37]/40">
                          {parseInt(category.number, 10)}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {category.category}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right hidden sm:block">
                      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        Starting Price Range
                      </div>
                      <div className="text-sm font-black text-[#F5D97A]">
                        {category.startingPriceRange}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectService(category.title)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-[#D4AF37] to-[#F5D97A] hover:brightness-105 transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                    >
                      <span>Inquire Category</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Sub-services Grid */}
                <div className="p-5 sm:p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {category.subServices.map((sub, idx) => {
                      const whatsappText = `Hello SMD Nexa Solution, I would like to discuss *${sub.name}* under *${category.title}* (Starting at ${sub.price}).`;
                      const whatsappUrl = `${COMPANY_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(whatsappText)}`;

                      return (
                        <div
                          key={idx}
                          className="group relative p-3.5 rounded-2xl bg-[#F8F9FB] hover:bg-white border border-slate-200/80 hover:border-[#D4AF37]/60 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                        >
                          <div>
                            {/* Tags row */}
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                              {sub.categoryGroup ? (
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-200 text-slate-700">
                                  {sub.categoryGroup}
                                </span>
                              ) : (
                                <span />
                              )}

                              {sub.popular && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#B58A18] border border-[#D4AF37]/40">
                                  <Zap className="w-2.5 h-2.5" />
                                  Popular
                                </span>
                              )}
                            </div>

                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#111111] transition-colors leading-snug">
                              {sub.name}
                            </h4>
                          </div>

                          {/* Price and Actions */}
                          <div className="mt-3.5 pt-3 border-t border-slate-200/60 flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[10px] font-semibold text-slate-400 block uppercase">
                                Starts at
                              </span>
                              <span className="text-sm font-black text-[#111111] tracking-tight">
                                {sub.price}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Quick WhatsApp Quote"
                                className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-600" />
                              </a>
                              <button
                                type="button"
                                onClick={() => onSelectService(`${sub.name} (${category.title})`)}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-[#D4AF37] hover:text-black text-white text-xs font-bold transition-all cursor-pointer shadow-2xs"
                              >
                                Inquire
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom Industry Guidance Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Tailored Quotes & Scope Clarity</span>
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Need a custom bundle or high-volume multi-service package?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              We frequently bundle web engineering, UI/UX prototyping, SEO, and paid performance marketing into unified monthly sprints at discounted package rates. Talk with founder Maitri Mehta for a custom architectural proposal.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`${COMPANY_INFO.whatsappUrl}%20regarding%20Custom%20Bundle%20Pricing`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>Chat on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onSelectService('Custom Multi-Service Bundle')}
              className="px-5 py-3 rounded-xl bg-[#0A0A0A] hover:bg-slate-800 text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
            >
              Request Custom Quote
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
