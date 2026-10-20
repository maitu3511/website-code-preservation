import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { PortfolioItem } from '../types';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  Video,
  Image as ImageIcon,
  Play,
  X,
  ExternalLink,
  Sparkles,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PORTFOLIO_CATEGORIES = [
  { value: 'web', label: 'Web Design & Dev' },
  { value: 'marketing', label: 'PPC & Ad Campaigns' },
  { value: 'seo', label: 'SEO & Organic Growth' },
  { value: 'branding', label: 'Branding & UI/UX' },
];

export const PortfolioTab: React.FC = () => {
  const { portfolioItems, addPortfolioItem, updatePortfolioItem, deletePortfolioItem } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState<'web' | 'marketing' | 'seo' | 'branding'>('web');
  const [categoryLabel, setCategoryLabel] = useState('Web Design & Dev');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [image, setImage] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [results, setResults] = useState('');
  const [description, setDescription] = useState('');
  const [tagsText, setTagsText] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleOpenAdd = () => {
    setEditingItemId(null);
    setTitle('');
    setClient('');
    setCategory('web');
    setCategoryLabel('Web Design & Dev');
    setMediaType('image');
    setImage('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop');
    setVideoUrl('');
    setResults('+250% Growth • High Velocity');
    setDescription('');
    setTagsText('React, Next.js, Tailwind, Analytics');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: PortfolioItem) => {
    setEditingItemId(item.id);
    setTitle(item.title);
    setClient(item.client);
    setCategory(item.category as any);
    setCategoryLabel(item.categoryLabel);
    setMediaType(item.mediaType || (item.videoUrl ? 'video' : 'image'));
    setImage(item.image);
    setVideoUrl(item.videoUrl || '');
    setResults(item.results);
    setDescription(item.description);
    setTagsText(item.tags ? item.tags.join(', ') : '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tagList = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const catObj = PORTFOLIO_CATEGORIES.find((c) => c.value === category);
    const finalCatLabel = categoryLabel || catObj?.label || 'Project';

    // Format youtube if needed
    let formattedVideoUrl = videoUrl.trim();
    if (formattedVideoUrl.includes('youtube.com/watch?v=')) {
      const vId = formattedVideoUrl.split('watch?v=')[1]?.split('&')[0];
      if (vId) formattedVideoUrl = `https://www.youtube.com/embed/${vId}`;
    } else if (formattedVideoUrl.includes('youtu.be/')) {
      const vId = formattedVideoUrl.split('youtu.be/')[1]?.split('?')[0];
      if (vId) formattedVideoUrl = `https://www.youtube.com/embed/${vId}`;
    }

    if (editingItemId) {
      updatePortfolioItem(editingItemId, {
        title,
        client,
        category,
        categoryLabel: finalCatLabel,
        mediaType,
        image: image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
        videoUrl: mediaType === 'video' ? formattedVideoUrl : undefined,
        results,
        description,
        tags: tagList
      });
      showNotification(`Portfolio item "${title}" updated successfully!`);
    } else {
      const newId = `port-${Date.now()}`;
      const newItem: PortfolioItem = {
        id: newId,
        title,
        client,
        category,
        categoryLabel: finalCatLabel,
        mediaType,
        image: image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
        videoUrl: mediaType === 'video' ? formattedVideoUrl : undefined,
        results,
        description,
        tags: tagList
      };
      addPortfolioItem(newItem);
      showNotification(`New project "${title}" added to portfolio!`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    deletePortfolioItem(id);
    setDeleteConfirmId(null);
    showNotification('Portfolio item removed.');
  };

  const filteredItems = portfolioItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 rounded-xl bg-emerald-600 text-white font-bold shadow-2xl flex items-center gap-2 border border-emerald-400"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <span>Portfolio, Images & Videos Management</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0A0A0A] text-[#D4AF37]">
              {portfolioItems.length} Case Studies
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add new client projects, attach high-res images or video embeds, and configure verified metrics.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project / Media</span>
        </button>
      </div>

      {/* Filter / Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search projects by client, title, tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs font-medium rounded-lg bg-white border border-slate-200 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#0A0A0A] text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            All Work
          </button>
          {PORTFOLIO_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                selectedCategory === cat.value
                  ? 'bg-[#0A0A0A] text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            {/* Visual Media Container */}
            <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Media Type Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-black/80 backdrop-blur-md text-white border border-white/20">
                  {item.categoryLabel}
                </span>
                {item.videoUrl ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-red-600 text-white shadow-xs">
                    <Video className="w-3 h-3" />
                    Video Case Study
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/90 text-slate-700">
                    <ImageIcon className="w-3 h-3" />
                    Image
                  </span>
                )}
              </div>

              {/* Results Pill */}
              <div className="absolute bottom-3 left-3 right-3">
                <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-black bg-white/95 text-slate-900 shadow-sm border border-slate-200/80 truncate max-w-full">
                  {item.results}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  {item.client}
                </div>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                  {item.description}
                </p>

                {/* Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {item.tags.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600"
                      >
                        {t}
                      </span>
                    ))}
                    {item.tags.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500">
                        +{item.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-mono">ID: {item.id}</span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(item)}
                    className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-black hover:text-white transition-colors cursor-pointer"
                    title="Edit Item, Image, or Video"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(item.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    title="Delete Item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-sm font-semibold text-slate-500">No portfolio items found.</p>
        </div>
      )}

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">Delete Portfolio Item?</h3>
              <p className="text-xs text-slate-500 mb-6">
                This item will be deleted from the live Portfolio showcase.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-colors"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {editingItemId ? 'Edit Portfolio Case Study & Media' : 'Add New Portfolio Project'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Upload images, embed video links, and specify client achievements.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 text-left">
                {/* Media Type Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
                    Media Format
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setMediaType('image')}
                      className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition-all ${
                        mediaType === 'image'
                          ? 'border-black bg-black text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <ImageIcon className="w-4 h-4" />
                      <span>Standard Image Only</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMediaType('video')}
                      className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold cursor-pointer transition-all ${
                        mediaType === 'video'
                          ? 'border-red-600 bg-red-600 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      <span>Video (YouTube / Vimeo / MP4)</span>
                    </button>
                  </div>
                </div>

                {/* Video URL Input & Preview */}
                {mediaType === 'video' && (
                  <div className="p-4 rounded-2xl bg-red-50/60 border border-red-200 space-y-3">
                    <label className="text-xs font-bold uppercase text-red-950 flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-red-600" />
                      <span>Video URL / Embed Link *</span>
                    </label>
                    <input
                      type="url"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=... or https://player.vimeo.com/video/..."
                      required={mediaType === 'video'}
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-red-300 focus:outline-none focus:border-red-500 bg-white font-mono"
                    />
                    <p className="text-[11px] text-red-800">
                      Enter any YouTube, Vimeo, or direct video URL. It will automatically render an interactive video player on the portfolio page.
                    </p>
                  </div>
                )}

                {/* Image URL (Always needed as thumbnail/poster) */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <label className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#1E5FFF]" />
                    <span>{mediaType === 'video' ? 'Video Poster / Thumbnail Image URL *' : 'Project Showcase Image URL *'}</span>
                  </label>
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] bg-white font-mono"
                  />
                  {image && (
                    <div className="relative rounded-xl overflow-hidden aspect-[16/9] max-h-40 w-full bg-slate-200 border border-slate-300">
                      <img
                        src={image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop';
                        }}
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 text-white text-[10px] font-bold">
                        Image Preview
                      </span>
                    </div>
                  )}
                </div>

                {/* Title & Client */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Project Title *
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Apex Global Logistics Cloud Portal"
                      required
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Client / Organization Name *
                    </label>
                    <input
                      type="text"
                      value={client}
                      onChange={(e) => setClient(e.target.value)}
                      placeholder="e.g. Apex Global Transport Inc."
                      required
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value as any);
                        const c = PORTFOLIO_CATEGORIES.find((cat) => cat.value === e.target.value);
                        if (c) setCategoryLabel(c.label);
                      }}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium bg-white"
                    >
                      {PORTFOLIO_CATEGORIES.map((cat) => (
                        <option key={cat.value} value={cat.value}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Verified Result Metric *
                    </label>
                    <input
                      type="text"
                      value={results}
                      onChange={(e) => setResults(e.target.value)}
                      placeholder="e.g. +320% Inbound Inquiries • 1.1s Load Time"
                      required
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Case Study Description *
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the client's problem, your technical solution, and measurable business impact..."
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Tech Stack & Strategy Tags (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={tagsText}
                    onChange={(e) => setTagsText(e.target.value)}
                    placeholder="React, Next.js, Headless Shopify, Google Ads, Local SEO"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-black bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 shadow-sm transition-all cursor-pointer"
                  >
                    {editingItemId ? 'Update Project' : 'Publish to Portfolio'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
