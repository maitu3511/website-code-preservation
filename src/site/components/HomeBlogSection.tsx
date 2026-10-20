import React from 'react';
import { BLOG_POSTS } from '../data/blogData';
import { PageId } from '../types';
import { Sparkles, ArrowRight, Clock, Calendar, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeBlogSectionProps {
  onNavigatePage: (page: string) => void;
}

export const HomeBlogSection: React.FC<HomeBlogSectionProps> = ({ onNavigatePage }) => {
  // Grab top 3 latest publications
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-20 bg-slate-50/70 border-t border-slate-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#C59B27] text-xs font-bold uppercase tracking-wider mb-3 border border-[#D4AF37]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Research, Engineering & Industry Insights</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight text-center">
            Latest from the{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#D4AF37] via-[#B8860B] to-[#C59B27]">
              Knowledge Vault
            </span>
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-xl mx-auto text-center">
            Fresh perspectives on autonomous AI, Next.js architecture, native app development, performance marketing, and workflow automation.
          </p>

          <button
            type="button"
            onClick={() => onNavigatePage('blog')}
            className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer group"
          >
            <span>Explore All Publications</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              data-blog-card="true"
              onClick={() => onNavigatePage('blog')}
              className="blog-card bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200 shadow-xs">
                      {post.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-black/70 text-white">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-[11px] text-slate-400 font-medium mb-2">
                    {post.publishedAt}
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight leading-snug group-hover:text-[#B8860B] transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {post.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-[11px] font-semibold text-slate-700 truncate max-w-[120px]">
                    {post.author.name}
                  </span>
                </div>

                <span className="text-xs font-bold text-[#C59B27] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Read Post</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
