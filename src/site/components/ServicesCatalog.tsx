import React, { useState, useEffect, useMemo } from 'react';
import { COMPANY_INFO } from '../data';
import { useData } from '../context/DataContext';
import { ServiceItem } from '../types';
import { ServiceDetailView } from './ServiceDetailView';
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
  Zap,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Search,
  X,
  Layers
} from 'lucide-react';
import { motion } from 'motion/react';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ServicesCatalogProps {
  onSelectService: (serviceName: string) => void;
  targetServiceId?: string | null;
  onViewDetails?: (serviceId: string) => void;
}

// 1. High-Tech Animated Glowing Energy Beam Divider placed under each service card
const AnimatedServiceDivider: React.FC<{ index: number }> = ({ index }) => {
  return (
    <div className="relative w-full py-8 sm:py-12 flex items-center justify-center overflow-hidden select-none">
      {/* Background track line */}
      <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-slate-200 to-transparent relative overflow-hidden rounded-full">
        {/* Continuous traveling neon laser beam (Blue to Purple to Gold) */}
        <motion.div
          animate={{
            x: ['-100%', '220%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 3.5 + (index % 3) * 0.7,
            ease: 'linear',
          }}
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#1E5FFF] via-[#8B2FE8] to-transparent opacity-95 blur-[0.5px]"
        />

        {/* Luminous cyan particle spark trailing */}
        <motion.div
          animate={{
            x: ['-100%', '280%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 3.5 + (index % 3) * 0.7,
            ease: 'linear',
          }}
          className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_rgba(6,182,212,1)]"
        />

        {/* Reverse ambient shimmer pulse */}
        <motion.div
          animate={{
            x: ['200%', '-100%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 5.5 + (index % 2) * 1.2,
            ease: 'linear',
          }}
          className="absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-75"
        />
      </div>

      {/* Center glowing badge ornament */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F7F8FA] border border-slate-200 shadow-xs">
        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: index * 0.2 }}
          className="w-1.5 h-1.5 rounded-full bg-[#1E5FFF] shadow-[0_0_6px_rgba(30,95,255,0.9)]"
        />
        <span className="text-[10px] font-mono font-black tracking-widest text-slate-400">
          {(index + 1).toString().padStart(2, '0')}
        </span>
        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: index * 0.2 + 0.3 }}
          className="w-1.5 h-1.5 rounded-full bg-[#8B2FE8] shadow-[0_0_6px_rgba(139,47,232,0.9)]"
        />
        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut', delay: index * 0.2 + 0.6 }}
          className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_6px_rgba(212,175,55,0.9)]"
        />
      </div>
    </div>
  );
};

// 2. Animated Underline directly below each service title
const AnimatedTitleUnderline: React.FC = () => {
  return (
    <div className="relative h-1 w-20 group-hover:w-36 rounded-full bg-slate-200/90 mt-2 mb-2.5 overflow-hidden transition-all duration-500 ease-out shadow-2xs">
      <motion.div
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          repeat: Infinity,
          duration: 2.2,
          ease: 'easeInOut',
        }}
        className="w-full h-full bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37] rounded-full shadow-[0_0_8px_rgba(139,47,232,0.6)]"
      />
    </div>
  );
};

export const ServicesCatalog: React.FC<ServicesCatalogProps> = ({
  onSelectService,
  targetServiceId,
  onViewDetails
}) => {
  const { services } = useData();
  const [detailedServiceId, setDetailedServiceId] = useState<string | null>(targetServiceId || null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const handleViewDetails = (serviceId: string) => {
    if (onViewDetails) {
      onViewDetails(serviceId);
    } else {
      setDetailedServiceId(serviceId);
    }
  };

  // When targetServiceId changes, update detailedServiceId
  useEffect(() => {
    if (targetServiceId) {
      setDetailedServiceId(targetServiceId);
    }
  }, [targetServiceId]);

  const getIcon = (iconName: string) => {
    const props = { className: 'w-5 h-5 text-white' };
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
      case 'Search':
        return <Search {...props} />;
      case 'Wrench':
        return <Wrench {...props} />;
      case 'Lightbulb':
        return <Lightbulb {...props} />;
      default:
        return <Zap {...props} />;
    }
  };

  // Distinct category tabs with service counts
  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    services.forEach((s) => {
      const cat = s.category || 'general';
      counts[cat] = (counts[cat] || 0) + 1;
    });

    const categoryLabels: Record<string, string> = {
      development: 'Web & Software',
      mobile: 'Mobile Apps',
      design: 'UI/UX & Branding',
      marketing: 'Growth & Ads',
      seo: 'SEO & Search',
      ai: 'AI Automation',
      ecommerce: 'E-Commerce',
      cloud: 'Cloud & DevOps',
      consulting: 'Strategy & Tech',
      media: 'Video & Content',
    };

    const uniqueCats: string[] = Array.from(new Set(services.map((s) => s.category || 'general')));

    return [
      { id: 'all', label: 'All 16 Capabilities', count: services.length },
      ...uniqueCats.map((cat: string) => ({
        id: cat,
        label: categoryLabels[cat] || cat.charAt(0).toUpperCase() + cat.slice(1),
        count: counts[cat] || 0,
      })),
    ];
  }, [services]);

  // Filtered services based on search and category
  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        service.title.toLowerCase().includes(q) ||
        (service.shortDesc && service.shortDesc.toLowerCase().includes(q)) ||
        (service.fullDesc && service.fullDesc.toLowerCase().includes(q)) ||
        (service.categoryLabel && service.categoryLabel.toLowerCase().includes(q)) ||
        service.features.some((f) => f.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [services, activeCategory, searchQuery]);

  // If a service is selected for detail view, render ServiceDetailView
  if (detailedServiceId) {
    const selectedService = services.find((s) => s.id === detailedServiceId);
    if (!selectedService) {
      setDetailedServiceId(null);
      return null;
    }
    return (
      <ServiceDetailView
        service={selectedService}
        onBack={() => setDetailedServiceId(null)}
        onSelectService={onSelectService}
        onNavigateToService={(id) => {
          setDetailedServiceId(id);
        }}
      />
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-[#F7F8FA]" id="services-catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-4 pb-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setHighlightedId(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#0A0A0A] text-white shadow-sm'
                      : 'bg-white text-neutral-600 hover:text-[#111111] border border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                      isActive ? 'bg-[#D4AF37] text-black font-extrabold' : 'bg-neutral-100 text-neutral-500'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 16 services..."
              className="w-full pl-9.5 pr-8 py-2.5 rounded-xl text-xs bg-white border border-neutral-200 focus:outline-none focus:border-[#1E5FFF] text-neutral-800 placeholder-neutral-400 shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Animated Filter Divider Line */}
        <div className="relative w-full h-[2px] bg-slate-200 mb-10 rounded-full overflow-hidden">
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#1E5FFF] via-[#8B2FE8] to-transparent"
          />
        </div>

        {/* 16 Service Cards Grid - NO PRICES, WITH IMAGES & CLEAR DETAILS */}
        {filteredServices.length === 0 ? (
          <div className="mt-8 text-center py-16 px-4 rounded-3xl bg-white border border-neutral-200">
            <Layers className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-neutral-800">No matching services found</h4>
            <p className="text-xs text-neutral-500 mt-1">Try searching with different keywords like "SEO", "Web", or "AI".</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-neutral-900 text-white text-xs font-bold cursor-pointer hover:bg-neutral-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            {filteredServices.map((service, index) => {
              const isHighlighted = highlightedId === service.id;
              const isImageLeft = index % 2 === 0;
              const serviceNumber = (index + 1).toString().padStart(2, '0');

              return (
                <React.Fragment key={service.id}>
                  <motion.div
                    id={`service-${service.id}`}
                    data-service-card="true"
                    layout
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: Math.min(index * 0.04, 0.2) }}
                    className={`service-card group py-8 sm:py-12 transition-all duration-300 ${
                      isHighlighted ? 'bg-amber-50/40 rounded-3xl p-6 sm:p-8 -mx-4 sm:-mx-6' : ''
                    }`}
                  >
                    <div
                      className={`flex flex-col lg:flex-row ${
                        isImageLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                      } items-center lg:items-stretch gap-8 lg:gap-14`}
                    >
                      {/* Image Column */}
                      <div className="w-full lg:w-1/2 flex flex-col justify-center" data-service-image="true">
                        <div className="service-image-box relative rounded-2xl sm:rounded-3xl overflow-hidden h-64 sm:h-80 lg:h-[380px] w-full bg-slate-100 shadow-md border border-slate-200/80 group/img">
                          <img
                            src={service.image}
                            alt={service.imageAlt || service.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700 ease-out"
                          />
                          {/* Gradient Overlays */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30 pointer-events-none" />

                          {/* Top Overlays */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                            <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                              {service.categoryLabel || service.category}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-black bg-[#D4AF37] text-black shadow-md">
                              #{serviceNumber}
                            </span>
                          </div>

                          {/* Bottom Overlays - NO PRICES */}
                          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
                            <span className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-black/75 backdrop-blur-md text-[#F5D97A] border border-[#D4AF37]/30 shadow-md">
                              {service.metrics}
                            </span>

                            {service.popular && (
                              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] shadow-md">
                                <Zap className="w-3.5 h-3.5 text-[#0A0A0A]" />
                                Popular Pick
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Description & Scope Column */}
                      <div className="service-details-box w-full lg:w-1/2 flex flex-col justify-between" data-service-details="true">
                        <div>
                          {/* Category & Status Meta */}
                          <div className="flex items-center gap-2.5 mb-3 flex-wrap">
                            <span className="px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700">
                              {service.categoryLabel || service.category}
                            </span>
                            {service.popular && (
                              <span className="text-[11px] font-extrabold text-[#DE0B65] flex items-center gap-1">
                                <Zap className="w-3 h-3 text-[#DE0B65]" /> Top Rated
                              </span>
                            )}
                          </div>

                          {/* Icon & Title with Animated Underline */}
                          <div className="flex items-start gap-4 mb-2">
                            <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] border border-[#D4AF37]/60 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 group-hover:border-[#D4AF37] transition-all">
                              {getIcon(service.icon)}
                            </div>
                            <div className="w-full">
                              <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 group-hover:text-[#1E5FFF] transition-colors leading-tight">
                                {service.title}
                              </h3>

                              {/* Animated Underline under Service Title */}
                              <AnimatedTitleUnderline />

                              <span className="text-xs sm:text-sm font-semibold text-[#1E5FFF] block">
                                {service.metrics}
                              </span>
                            </div>
                          </div>

                          {/* Descriptions */}
                          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mt-2">
                            {service.fullDesc || service.shortDesc}
                          </p>

                          {/* Key Deliverables Overview */}
                          <div className="mt-5 pt-4 relative">
                            {/* Animated Scope Divider line */}
                            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-slate-100 overflow-hidden rounded-full">
                              <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ repeat: Infinity, duration: 4.5, ease: 'linear' }}
                                className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#1E5FFF]/50 to-transparent"
                              />
                            </div>

                            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2.5">
                              Core Capabilities & Scope Included:
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {service.features.map((feature, fIdx) => (
                                <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                  <span className="leading-snug">{feature}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Card Bottom / Action Area - NO PRICES! */}
                        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleViewDetails(service.id)}
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A0A0A] hover:bg-neutral-800 transition-all cursor-pointer shadow-sm hover:shadow-md group"
                          >
                            <span>View More</span>
                            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#F5D97A]" />
                          </motion.button>

                          <div className="flex items-center gap-2 shrink-0">
                            <motion.a
                              href={`${COMPANY_INFO.whatsappUrl}%20regarding%20${encodeURIComponent(service.title)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              title="Chat on WhatsApp"
                              className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center gap-1.5 text-xs font-bold"
                            >
                              <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
                              <span className="hidden sm:inline">WhatsApp</span>
                            </motion.a>

                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() => onSelectService(service.title)}
                              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 transition-all cursor-pointer border border-slate-200"
                            >
                              <span>Get Proposal</span>
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Animated Energy Beam Divider between Services */}
                  {index < filteredServices.length - 1 && (
                    <AnimatedServiceDivider index={index} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
