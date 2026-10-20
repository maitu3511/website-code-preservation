import React, { useState, useMemo } from 'react';
import { BLOG_POSTS, BLOG_CATEGORIES } from '../data/blogData';
import { BlogPost, BlogCategory, PageId } from '../types';
import { COMPANY_INFO } from '../data';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import {
  Search,
  Clock,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  X,
  Check,
  Copy,
  Eye,
  BookOpen,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Filter,
  TrendingUp,
  MessageCircle,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideUpText } from '../components/AnimatedHeadings';
import { HeroZoomBackground } from '../components/HeroZoomBackground';

interface BlogPageProps {
  onNavigate?: (page: PageId) => void;
  onOpenProposal?: (serviceName?: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate, onOpenProposal }) => {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);
  const [likedArticles, setLikedArticles] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    BLOG_POSTS.forEach((post) => {
      initial[post.id] = post.likesCount || 100;
    });
    return initial;
  });
  const [copiedLink, setCopiedLink] = useState(false);

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [postsPerPage, setPostsPerPage] = useState<number>(9);

  // Filter posts based on category and search query
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'all' || post.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.author.name.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Reset to page 1 whenever search query, category, or postsPerPage changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery, postsPerPage]);

  // Calculate pagination bounds
  const totalPosts = filteredPosts.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / postsPerPage));
  const startIndex = (currentPage - 1) * postsPerPage;
  const endIndex = Math.min(startIndex + postsPerPage, totalPosts);
  const paginatedPosts = useMemo(() => {
    return filteredPosts.slice(startIndex, endIndex);
  }, [filteredPosts, startIndex, endIndex]);

  const handlePageChange = (pageNum: number) => {
    if (pageNum < 1 || pageNum > totalPages) return;
    setCurrentPage(pageNum);
    const gridEl = document.getElementById('blog-publications-grid');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Featured post (first featured post or first overall)
  const featuredPost = useMemo(() => {
    return BLOG_POSTS.find((p) => p.featured) || BLOG_POSTS[0];
  }, []);

  // Open article directly if URL contains deep link hash
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('blog-')) {
        const slug = hash.replace('blog-', '');
        const matched = BLOG_POSTS.find((p) => p.slug === slug || p.id === slug);
        if (matched) {
          setActiveArticle(matched);
        }
      }
    }
  }, []);

  const handleLike = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation();
    setLikedArticles((prev) => {
      const isLiked = !!prev[postId];
      setLikeCounts((counts) => ({
        ...counts,
        [postId]: (counts[postId] || 0) + (isLiked ? -1 : 1),
      }));
      return { ...prev, [postId]: !isLiked };
    });
  };

  const handleShare = (post: BlogPost) => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}#blog-${post.slug}`;
      navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const activeCategoryMeta = BLOG_CATEGORIES.find((c) => c.id === selectedCategory);

  const blogSeoConfig = activeArticle
    ? {
        title: `${activeArticle.title} | SMD Nexa Solution Blog`,
        description: activeArticle.summary,
        keywords: [...activeArticle.tags, 'SMD Nexa Solution Blog', 'Maitri Mehta', 'web engineering'],
        canonicalUrl: `https://smdnexasolution.com/#blog-${activeArticle.slug}`,
        ogType: 'article' as const,
        ogImage: activeArticle.coverImage,
        breadcrumbs: [
          { name: 'Home', item: 'https://smdnexasolution.com/' },
          { name: 'Blog', item: 'https://smdnexasolution.com/#blog' },
          { name: activeArticle.title, item: `https://smdnexasolution.com/#blog-${activeArticle.slug}` },
        ],
        structuredData: [
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: activeArticle.title,
            description: activeArticle.summary,
            image: activeArticle.coverImage,
            datePublished: activeArticle.publishedAt,
            author: {
              '@type': 'Person',
              name: activeArticle.author.name,
              jobTitle: activeArticle.author.role,
            },
            publisher: {
              '@type': 'Organization',
              name: 'SMD Nexa Solution',
              url: 'https://smdnexasolution.com',
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://smdnexasolution.com/#blog-${activeArticle.slug}`,
            },
          },
        ],
      }
    : PAGE_SEO.blog;

  return (
    <div className="relative min-h-screen pt-16 sm:pt-20 pb-24 bg-white text-slate-900">
      {/* Search Engine Optimization for Blog */}
      <SEO {...blogSeoConfig} />

      {/* 1. Hero Header Section */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-12 sm:py-16 mb-12 overflow-hidden border-b border-slate-200/80">
        {/* Topic-matched Zoom In & Zoom Out Background Image */}
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
          alt="Official Research, Engineering & Growth Intelligence Knowledge Vault"
          overlayOpacity="bg-white/60 sm:bg-white/55"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
          {/* Subtitle / Category Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-4 border border-slate-200">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Official Research, Engineering & Growth Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
            Insights on{' '}
            <SlideUpText
              words={[
                'AI, Code & Growth',
                'Full-Stack Performance',
                'Organic Search Dominance',
                'Modern Enterprise Tech',
              ]}
              interval={2800}
              gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#7C3AED]"
            />
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Deep-dive architectural breakdowns, algorithm shifts, AI workflow automations, and direct founder dispatches from the engineering frontlines at SMD Nexa Solution.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, keyword (e.g. Next.js, AI Agents, Meta Ads, SEO)..."
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 p-1 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {BLOG_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0A0A0A] text-white shadow-sm border border-[#D4AF37]/60'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/80 border border-transparent'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {activeCategoryMeta && (
          <p className="text-center text-xs text-slate-500 mt-3 font-medium">
            {activeCategoryMeta.description}
          </p>
        )}
        </div>
      </section>

      {/* 2. Spotlight Featured Article (Visible when category is 'all' & no active search) */}
      {selectedCategory === 'all' && !searchQuery && featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            data-blog-card="true"
            onClick={() => setActiveArticle(featuredPost)}
            className="blog-card rounded-3xl bg-slate-900 text-white border-2 border-purple-400/60 hover:border-[#06B6D4] hover:shadow-[0_20px_50px_rgba(6,182,212,0.25)] shadow-xl overflow-hidden cursor-pointer group relative transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Image Col */}
              <div className="lg:col-span-6 relative overflow-hidden min-h-[300px] lg:min-h-[440px] border-b lg:border-b-0 lg:border-r border-purple-300/40 group-hover:border-[#06B6D4] transition-colors">
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1400&q=80';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:hidden" />
                
                {/* Spotlight Badge */}
                <div className="absolute top-5 left-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#F5D97A] border border-[#D4AF37]/50 text-xs font-black tracking-wider uppercase">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Editor's Spotlight</span>
                </div>
              </div>

              {/* Text Col */}
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-300 mb-4">
                    <span className="font-bold text-[#F5D97A] uppercase tracking-wider">
                      {featuredPost.categoryLabel}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.readTime}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {featuredPost.publishedAt}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight group-hover:text-[#F5D97A] transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed line-clamp-3">
                    {featuredPost.summary}
                  </p>

                  {/* Key Takeaways Preview */}
                  <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-[11px] font-black uppercase tracking-wider text-[#F5D97A] block mb-2">
                      Core Executive Takeaway:
                    </span>
                    <p className="text-xs text-slate-200 italic leading-relaxed">
                      "{featuredPost.keyTakeaways[0]}"
                    </p>
                  </div>
                </div>

                {/* Author Row & CTA */}
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">
                        {featuredPost.author.name}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {featuredPost.author.role}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#F5D97A] group-hover:translate-x-1 transition-transform">
                    <span>Read Full Paper</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* 3. Main Articles Grid with 1-2-3 Page Navigation */}
      <section id="blog-publications-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {selectedCategory === 'all' ? 'Latest Publications' : activeCategoryMeta?.label}
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
              {totalPosts} {totalPosts === 1 ? 'Article' : 'Articles'}
            </span>
            {totalPages > 1 && (
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#B8860B] border border-[#D4AF37]/30 text-[11px] font-bold">
                Page {currentPage} of {totalPages}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Items Per Page Selector */}
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
              <span className="text-[11px] text-slate-400 pl-1.5 pr-1">Per Page:</span>
              {[6, 9, 12].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPostsPerPage(num)}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    postsPerPage === num
                      ? 'bg-white text-slate-950 shadow-xs font-black'
                      : 'hover:text-slate-900'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-[#C59B27] hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            )}
          </div>
        </div>

        {totalPosts === 0 ? (
          <div className="text-center py-20 p-8 rounded-3xl bg-slate-50 border border-slate-200/90">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-900">No articles matched your criteria</h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              Try adjusting your search keywords or select a different category from above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-5 px-4 py-2 rounded-xl bg-[#0A0A0A] text-white text-xs font-bold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedPosts.map((post, idx) => {
                const isLiked = !!likedArticles[post.id];
                const likes = likeCounts[post.id] || 0;

                return (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 22, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-30px' }}
                    transition={{ duration: 0.45, delay: Math.min((idx % 6) * 0.07, 0.35), ease: [0.16, 1, 0.3, 1] }}
                    data-blog-card="true"
                    onClick={() => setActiveArticle(post)}
                    className="blog-card rounded-3xl bg-white border-2 border-purple-400/50 hover:border-[#06B6D4] shadow-2xs hover:shadow-[0_15px_35px_rgba(6,182,212,0.22)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group"
                  >
                    <div>
                      {/* Cover Thumbnail */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 border-b border-purple-300/40 group-hover:border-[#06B6D4] transition-colors">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1400&q=80';
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          loading="lazy"
                        />
                        <div className="absolute top-3.5 left-3.5">
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xs">
                            {post.categoryLabel}
                          </span>
                        </div>

                        {/* Quick Read Time Badge */}
                        <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold bg-black/75 backdrop-blur-md text-white shadow-xs">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      {/* Body */}
                      <div className="p-6">
                        <div className="text-[11px] text-slate-500 font-medium mb-2.5 flex items-center gap-2">
                          <span>{post.publishedAt}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <Eye className="w-3 h-3" />
                            {post.viewsCount || 1200} views
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-snug group-hover:text-[#B8860B] transition-colors line-clamp-2">
                          {post.title}
                        </h3>

                        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {post.summary}
                        </p>

                        {/* Tags Preview */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {post.tags.slice(0, 3).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-600"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Row */}
                    <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-7 h-7 rounded-full object-cover border border-slate-200"
                        />
                        <span className="text-xs font-bold text-slate-800 truncate max-w-[130px]">
                          {post.author.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => handleLike(e, post.id)}
                          className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            isLiked
                              ? 'text-rose-600 bg-rose-50'
                              : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/60'
                          }`}
                          title="Like this article"
                        >
                          <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                          <span>{likes}</span>
                        </button>

                        <span className="text-xs font-bold text-[#C59B27] group-hover:translate-x-0.5 transition-transform">
                          Read →
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* 1-2-3 Numbered Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-14 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 font-medium">
                  Showing <strong className="text-slate-900">{startIndex + 1}</strong> to{' '}
                  <strong className="text-slate-900">{endIndex}</strong> of{' '}
                  <strong className="text-slate-900">{totalPosts}</strong> publications
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Previous Button */}
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      currentPage === 1
                        ? 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200/50'
                        : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 shadow-2xs cursor-pointer'
                    }`}
                    aria-label="Previous Page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  {/* Numbered Page Buttons: 1, 2, 3, 4, ... */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                      const isActive = currentPage === pageNum;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-9 h-9 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center justify-center ${
                            isActive
                              ? 'bg-[#0A0A0A] text-[#F5D97A] border-2 border-[#D4AF37] shadow-md ring-2 ring-[#D4AF37]/20 scale-105'
                              : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 shadow-2xs'
                          }`}
                          aria-label={`Go to page ${pageNum}`}
                          aria-current={isActive ? 'page' : undefined}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  {/* Next Button */}
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                      currentPage === totalPages
                        ? 'bg-slate-100 text-slate-300 cursor-not-allowed border border-slate-200/50'
                        : 'bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 shadow-2xs cursor-pointer'
                    }`}
                    aria-label="Next Page"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* 4. Executive Direct Inquiry Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#0A0A0A] text-white border-2 border-[#D4AF37]/50 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F5D97A] text-xs font-bold mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Custom Architecture & Engineering Consultation</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                Want to implement these exact AI & web architectures in your business?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Book a direct discovery consultation with <strong>{COMPANY_INFO.founder}</strong> and our senior engineering team. Receive an itemized technical roadmap and ROI projection within 24 hours.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) onNavigate('contact');
                }}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] text-black text-sm font-extrabold shadow-lg hover:brightness-105 transition-all text-center cursor-pointer"
              >
                Schedule Technical Consultation
              </button>

              <a
                href={`${COMPANY_INFO.whatsappUrl.split('?')[0]}?text=${encodeURIComponent(
                  'Hello Maitri Mehta & SMD Nexa Team, I was reading your research blog and would like to discuss implementing a solution for our business.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>Quick WhatsApp Inquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. In-Depth Interactive Article Reading Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              data-blog-modal="true"
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200"
            >
              {/* Sticky Close Button */}
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white backdrop-blur-md transition-colors cursor-pointer shadow-md"
                aria-label="Close article"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Header */}
              <div className="relative aspect-[21/9] sm:aspect-[24/9] w-full overflow-hidden bg-slate-900">
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1400&q=80';
                  }}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-black uppercase tracking-wider bg-[#D4AF37] text-black inline-block mb-3">
                    {activeArticle.categoryLabel}
                  </span>
                  <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-snug">
                    {activeArticle.title}
                  </h1>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-10 space-y-8">
                {/* Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeArticle.author.avatar}
                      alt={activeArticle.author.name}
                      className="w-11 h-11 rounded-full object-cover border border-[#D4AF37]"
                    />
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {activeArticle.author.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {activeArticle.author.role}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-medium">
                      <Calendar className="w-3.5 h-3.5" />
                      {activeArticle.publishedAt}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {activeArticle.readTime}
                    </span>
                  </div>
                </div>

                {/* Summary Box */}
                <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/60 text-slate-800 text-sm leading-relaxed">
                  <strong className="text-amber-900 block font-bold mb-1">Executive Summary:</strong>
                  {activeArticle.summary}
                </div>

                {/* Key Takeaways Box */}
                <div className="p-6 rounded-2xl bg-slate-900 text-white border border-[#D4AF37]/50 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#F5D97A] mb-3">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>Key Strategic Takeaways for Business Leaders</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                    {activeArticle.keyTakeaways.map((takeaway, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5">
                        <span className="text-[#D4AF37] font-bold text-base leading-none">✓</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Main Article Paragraphs */}
                <div className="prose prose-slate max-w-none text-sm sm:text-base text-slate-700 leading-relaxed space-y-4">
                  {activeArticle.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {/* Tags */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5" />
                    Topics:
                  </span>
                  {activeArticle.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-700"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Action Row (Share, Like, Inquire) */}
                <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => handleLike(e, activeArticle.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                        likedArticles[activeArticle.id]
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          likedArticles[activeArticle.id] ? 'fill-white text-white' : ''
                        }`}
                      />
                      <span>
                        {likeCounts[activeArticle.id] || 0} Likes
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShare(activeArticle)}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Link Copied!</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-4 h-4" />
                          <span>Share Article</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveArticle(null);
                        if (onNavigate) onNavigate('contact');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5D97A] to-[#D4AF37] text-black text-xs font-extrabold hover:brightness-105 transition-all cursor-pointer shadow-xs"
                    >
                      Discuss Implementation
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
