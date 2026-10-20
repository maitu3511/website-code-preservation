import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  ArrowRight,
  TrendingUp,
  Code2,
  Share2,
  Zap,
  ShoppingBag,
  Globe2,
  Phone,
  CheckCircle2,
  X,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { SERVICE_AREA_CATEGORIES, ServiceAreaCategory } from '../data/areasData';
import { COMPANY_INFO } from '../data';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SocialMediaGroup } from '../components/SocialIcons';
import { HeroZoomBackground } from '../components/HeroZoomBackground';
import { SlideLeftToRightText } from '../components/AnimatedHeadings';

interface AreasWeServePageProps {
  onOpenProposal: (serviceName?: string) => void;
  onNavigateToService?: (serviceId: string) => void;
}

// Icon helper mapping
const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'TrendingUp':
      return <TrendingUp className="w-5 h-5 text-[#7C3AED]" />;
    case 'Code2':
      return <Code2 className="w-5 h-5 text-[#1E5FFF]" />;
    case 'Search':
      return <Search className="w-5 h-5 text-[#7C3AED]" />;
    case 'Share2':
      return <Share2 className="w-5 h-5 text-[#EC4899]" />;
    case 'Zap':
      return <Zap className="w-5 h-5 text-[#F59E0B]" />;
    case 'ShoppingBag':
      return <ShoppingBag className="w-5 h-5 text-[#10B981]" />;
    case 'Globe2':
      return <Globe2 className="w-5 h-5 text-[#6366F1]" />;
    default:
      return <MapPin className="w-5 h-5 text-[#7C3AED]" />;
  }
};

export const AreasWeServePage: React.FC<AreasWeServePageProps> = ({
  onOpenProposal,
}) => {
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // State for collapsible category boxes
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (categoryId: string) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  // Filter categories and their line items
  const filteredCategories = useMemo(() => {
    return SERVICE_AREA_CATEGORIES.map((category) => {
      // If tab is selected and doesn't match, skip
      if (activeCategoryTab !== 'all' && category.id !== activeCategoryTab) {
        return null;
      }

      // Filter items if query exists
      const query = searchQuery.toLowerCase().trim();
      const matchingItems = query
        ? category.items.filter(
            (item) =>
              item.name.toLowerCase().includes(query) ||
              item.city.toLowerCase().includes(query) ||
              (item.stateOrCountry && item.stateOrCountry.toLowerCase().includes(query))
          )
        : category.items;

      if (matchingItems.length === 0) return null;

      return {
        ...category,
        items: matchingItems,
      };
    }).filter(Boolean) as ServiceAreaCategory[];
  }, [activeCategoryTab, searchQuery]);

  // Total count of available locations
  const totalItemCount = useMemo(() => {
    return SERVICE_AREA_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#111111] overflow-x-hidden pt-20 pb-24">
      {/* Search Engine Optimization */}
      <SEO {...PAGE_SEO.areasWeServe} />

      {/* Header Banner */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-12 sm:py-16 overflow-hidden bg-white border-b border-slate-200/80">
        {/* Topic-matched Zoom In & Zoom Out Background Image */}
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop"
          alt="Pan-India and International Tech Corridors Network"
          overlayOpacity="bg-white/60 sm:bg-white/55"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-xs font-bold text-[#7C3AED] uppercase tracking-wider mb-4">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Pan-India & International Corridors</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
            Areas We Serve Across{' '}
            <SlideLeftToRightText
              words={[
                'Pan-India Commercial Hubs',
                'Global Tech Corridors',
                'Ahmedabad & Gujarat',
                'High-Growth Enterprise Markets',
              ]}
              interval={2800}
              gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#1E5FFF]"
            />
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Explore our specialized digital marketing, web engineering, and SEO agency locations across all major Indian commercial hubs and global corridors.
          </p>

          {/* Quick Search & Category Filter */}
          <div className="mt-8 max-w-3xl mx-auto space-y-4">
            {/* Live Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city name (e.g. Agra, Ahmedabad, Bangalore, Delhi, Mumbai, Dubai)..."
                className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm rounded-2xl bg-white border border-slate-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 focus:border-[#7C3AED] transition-all text-[#111111] placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
                  title="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Category Quick Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                onClick={() => setActiveCategoryTab('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategoryTab === 'all'
                    ? 'bg-[#7C3AED] text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                All Categories ({totalItemCount})
              </button>

              {SERVICE_AREA_CATEGORIES.map((cat) => {
                const isActive = activeCategoryTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryTab(cat.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#7C3AED] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {cat.categoryTitle}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main 1-by-1 Line Listings By Category (Social Eyes Style) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-2xl bg-white border border-dashed border-slate-300">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#111111]">
              No locations found matching "{searchQuery}"
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-1.5">
              We provide remote and on-site digital services across all Indian states and global corridors.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategoryTab('all');
              }}
              className="mt-5 px-4 py-2 rounded-xl bg-[#7C3AED] text-white text-xs font-bold hover:bg-[#6D28D9] transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredCategories.map((category) => {
            const isCollapsed = collapsedCategories[category.id] === true;

            return (
              <motion.div
                key={category.id}
                id={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-3xl bg-white border border-slate-200/90 shadow-sm overflow-hidden transition-all"
              >
                {/* Category Header Box */}
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="w-full text-left p-6 sm:p-7 bg-gradient-to-r from-slate-50 via-purple-50/30 to-white border-b border-slate-200 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/60 transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center shrink-0">
                      {getCategoryIcon(category.iconName)}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-xl sm:text-2xl font-black text-[#111111] truncate">
                        {category.categoryTitle}
                      </h2>
                      {category.categorySubtitle && (
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
                          {category.categorySubtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-xs font-bold text-[#7C3AED]">
                      {category.items.length} Cities
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 transition-transform">
                      {isCollapsed ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronUp className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </button>

                {/* 1 Line Me 1 Box Listing (Single Column) */}
                {!isCollapsed && (
                  <div className="p-4 sm:p-6 lg:p-8 bg-slate-50/40">
                    <div className="flex flex-col gap-2.5 sm:gap-3">
                      {category.items.map((item) => (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => onOpenProposal(item.name)}
                          className="w-full group flex items-center justify-between p-4 sm:p-4.5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#7C3AED] hover:bg-purple-50/40 hover:shadow-md hover:shadow-purple-950/5 transition-all text-left cursor-pointer"
                          title={`Get a Quote for ${item.name}`}
                        >
                          {/* Left: Map Pin Icon + Agency Title + Location */}
                          <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                            <div className="w-10 h-10 rounded-xl bg-purple-50 border border-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white transition-all shrink-0">
                              <MapPin className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <span className="text-sm sm:text-base font-bold text-[#111111] group-hover:text-[#7C3AED] transition-colors block truncate">
                                {item.name}
                              </span>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs text-slate-500 font-medium">
                                  {item.city} {item.stateOrCountry ? `• ${item.stateOrCountry}` : '• India'}
                                </span>
                                {item.isFeatured && (
                                  <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-700">
                                    High Demand
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Right: Action Pill & Arrow */}
                          <div className="flex items-center gap-3 shrink-0 ml-3">
                            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-50 text-[#7C3AED] text-xs font-bold border border-purple-200/80 group-hover:bg-[#7C3AED] group-hover:text-white transition-all">
                              Get Quote
                            </span>
                            <div className="w-9 h-9 rounded-xl bg-slate-100 group-hover:bg-[#7C3AED] group-hover:text-white text-slate-500 flex items-center justify-center transition-all">
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })
        )}
      </section>

      {/* Direct Contact / Proposal Consultation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0A0A0A] text-white border-2 border-[#7C3AED]/60 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#7C3AED]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD] block mb-2">
              Fast Turnaround Across All Regions
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              Looking for a Dedicated Marketing or Web Team in Your City?
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Connect directly with founder <strong>Maitri Mehta</strong> for customized campaign proposals, regional search audits, and sprint timelines.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-xs font-bold text-white transition-all shadow-sm cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all border border-white/20 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#C4B5FD]" />
                <span>Call {COMPANY_INFO.formattedPhone}</span>
              </a>

              <button
                onClick={() => onOpenProposal('Direct Regional Inquiry')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-xs font-bold text-white transition-all shadow-md shadow-[#7C3AED]/30 cursor-pointer"
              >
                <span>Request Custom Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center lg:items-end gap-3 text-center lg:text-right">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Follow & Connect
            </span>
            <SocialMediaGroup size="md" />
            <span className="text-[11px] text-slate-400 mt-1">
              Response Time: Under 2 Hours
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
