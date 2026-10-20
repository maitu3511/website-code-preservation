import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { ServiceItem, SubServiceItem } from '../types';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  CheckCircle2,
  Sparkles,
  Zap,
  Image as ImageIcon,
  X,
  ExternalLink,
  Code2,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORY_OPTIONS = [
  { value: 'development', label: 'Development' },
  { value: 'design', label: 'Design' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'analytics', label: 'Analytics' },
  { value: 'ai', label: 'AI & Auto' },
  { value: 'support', label: 'Support & Consulting' },
];

const ICON_OPTIONS = [
  'Code2', 'Layout', 'Palette', 'TrendingUp', 'Share2', 'Target',
  'BarChart3', 'Bot', 'Terminal', 'Smartphone', 'Cloud', 'ShoppingCart',
  'Award', 'Video', 'Wrench', 'Lightbulb'
];

export const ServicesTab: React.FC = () => {
  const { services, addService, updateService, deleteService } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('development');
  const [categoryLabel, setCategoryLabel] = useState('Development');
  const [icon, setIcon] = useState('Code2');
  const [shortDesc, setShortDesc] = useState('');
  const [fullDesc, setFullDesc] = useState('');
  const [metrics, setMetrics] = useState('< 1.2s Load • 99.9% Uptime');
  const [startingPrice, setStartingPrice] = useState('Starting ₹10,000+');
  const [popular, setPopular] = useState(false);
  const [image, setImage] = useState('');
  const [imageAlt, setImageAlt] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [subServices, setSubServices] = useState<SubServiceItem[]>([]);
  const [newSubName, setNewSubName] = useState('');
  const [newSubPrice, setNewSubPrice] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Open modal for new service
  const handleOpenAdd = () => {
    setEditingServiceId(null);
    setTitle('');
    setCategory('development');
    setCategoryLabel('Development');
    setIcon('Code2');
    setShortDesc('');
    setFullDesc('');
    setMetrics('< 1.0s Speed • Guaranteed ROI');
    setStartingPrice('Starting ₹15,000+');
    setPopular(false);
    setImage('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80');
    setImageAlt('High-performance technology workflow and development workstation');
    setFeaturesText('Custom High-Speed Architecture\nResponsive Mobile-First UX\nSEO & Analytics Foundation\nProduction Cloud Deployment');
    setSubServices([
      { name: 'Standard Implementation', price: '₹15,000' },
      { name: 'Full Custom Scale', price: '₹35,000' }
    ]);
    setIsModalOpen(true);
  };

  // Open modal for editing existing service
  const handleOpenEdit = (svc: ServiceItem) => {
    setEditingServiceId(svc.id);
    setTitle(svc.title);
    setCategory(svc.category);
    setCategoryLabel(svc.categoryLabel || svc.category);
    setIcon(svc.icon);
    setShortDesc(svc.shortDesc);
    setFullDesc(svc.fullDesc || svc.shortDesc);
    setMetrics(svc.metrics);
    setStartingPrice(svc.startingPrice || '');
    setPopular(Boolean(svc.popular));
    setImage(svc.image || '');
    setImageAlt(svc.imageAlt || svc.title);
    setFeaturesText(svc.features ? svc.features.join('\n') : '');
    setSubServices(svc.subServices || []);
    setIsModalOpen(true);
  };

  const handleAddSubService = () => {
    if (!newSubName.trim()) return;
    setSubServices([
      ...subServices,
      { name: newSubName.trim(), price: newSubPrice.trim() || 'Custom' }
    ]);
    setNewSubName('');
    setNewSubPrice('');
  };

  const handleRemoveSubService = (idx: number) => {
    setSubServices(subServices.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const featuresList = featuresText
      .split('\n')
      .map((f) => f.trim())
      .filter((f) => f.length > 0);

    const targetCategoryObj = CATEGORY_OPTIONS.find((c) => c.value === category);
    const finalCategoryLabel = categoryLabel || targetCategoryObj?.label || 'Services';

    if (editingServiceId) {
      // Update existing
      updateService(editingServiceId, {
        title,
        category: category as any,
        categoryLabel: finalCategoryLabel,
        icon,
        shortDesc,
        fullDesc,
        metrics,
        startingPrice,
        popular,
        image,
        imageAlt,
        features: featuresList,
        subServices
      });
      showNotification(`Service "${title}" updated successfully!`);
    } else {
      // Create new
      const newId = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `service-${Date.now()}`;

      const newService: ServiceItem = {
        id: newId,
        title,
        category: category as any,
        categoryLabel: finalCategoryLabel,
        icon,
        shortDesc,
        fullDesc,
        metrics,
        startingPrice,
        popular,
        image: image || 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
        imageAlt: imageAlt || title,
        features: featuresList,
        subServices
      };
      addService(newService);
      showNotification(`New Service "${title}" added successfully!`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    deleteService(id);
    setDeleteConfirmId(null);
    showNotification('Service removed successfully.');
  };

  const filteredServices = services.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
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

      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
        <div>
          <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <span>Services & Offerings Management</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0A0A0A] text-[#D4AF37]">
              {services.length} Total
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add new services, update images, modify pricing, and configure deliverables in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search services by title or keyword..."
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
            All Categories
          </button>
          {CATEGORY_OPTIONS.map((cat) => (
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

      {/* Services List Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredServices.map((service, index) => (
          <div
            key={service.id}
            className="group rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            {/* Image Preview & Category Badge */}
            <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
              {service.image ? (
                <img
                  src={service.image}
                  alt={service.imageAlt || service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400">
                  <ImageIcon className="w-8 h-8 opacity-40" />
                </div>
              )}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-black/75 backdrop-blur-md text-white border border-white/20">
                  {service.categoryLabel || service.category}
                </span>
                {service.popular && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-400 text-black shadow-xs">
                    <Zap className="w-3 h-3" />
                    Popular
                  </span>
                )}
              </div>

              {service.startingPrice && (
                <div className="absolute bottom-3 left-3">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-white/95 text-slate-900 shadow-sm">
                    {service.startingPrice}
                  </span>
                </div>
              )}
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {service.title}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
                    #{index + 1}
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                  {service.shortDesc}
                </p>

                {/* Metrics */}
                <div className="text-[11px] font-bold text-[#1E5FFF] bg-blue-50/70 px-2.5 py-1 rounded-md mb-3">
                  {service.metrics}
                </div>

                {/* Deliverables snippet */}
                {service.features && service.features.length > 0 && (
                  <div className="text-[11px] text-slate-500 mb-3">
                    <span className="font-bold text-slate-700">Deliverables: </span>
                    {service.features.length} items configured
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <a
                  href={`#service-${service.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Preview</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(service)}
                    className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-black hover:text-white transition-colors cursor-pointer"
                    title="Edit Service Details & Image"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(service.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    title="Delete Service"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
          <p className="text-sm font-semibold text-slate-500">No services found matching your search.</p>
        </div>
      )}

      {/* Delete Confirmation Modal */}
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
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">Delete Service?</h3>
              <p className="text-xs text-slate-500 mb-6">
                Are you sure you want to remove this service? This action will immediately remove it from the Services Catalog and Website.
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
                  Delete Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Service Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-3xl max-w-3xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {editingServiceId ? 'Edit Service & Image Details' : 'Add New Service Offering'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Configure titles, marketing descriptions, media images, and deliverable items.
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

              {/* Modal Form Scrollable */}
              <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6 flex-1 text-left">
                {/* Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Service Title *
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. AI-Powered Workflow Automations"
                      required
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        const opt = CATEGORY_OPTIONS.find((c) => c.value === e.target.value);
                        if (opt) setCategoryLabel(opt.label);
                      }}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium bg-white"
                    >
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c.value} value={c.value}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Category Display Tag
                    </label>
                    <input
                      type="text"
                      value={categoryLabel}
                      onChange={(e) => setCategoryLabel(e.target.value)}
                      placeholder="e.g. Development, Design, AI"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Starting Price / Rate
                    </label>
                    <input
                      type="text"
                      value={startingPrice}
                      onChange={(e) => setStartingPrice(e.target.value)}
                      placeholder="e.g. Starting ₹10,000+ or ₹2,000/hr"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Key Metrics / Highlight
                    </label>
                    <input
                      type="text"
                      value={metrics}
                      onChange={(e) => setMetrics(e.target.value)}
                      placeholder="e.g. < 1.0s Speed • 99.9% Uptime"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>
                </div>

                {/* Popular Toggle */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80">
                  <input
                    type="checkbox"
                    id="popular-toggle"
                    checked={popular}
                    onChange={(e) => setPopular(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500 cursor-pointer"
                  />
                  <label htmlFor="popular-toggle" className="text-xs font-extrabold text-slate-800 cursor-pointer select-none">
                    Feature as "Popular / Top Pick" (Displays gold highlight badge)
                  </label>
                </div>

                {/* Image Configuration */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5">
                      <ImageIcon className="w-4 h-4 text-[#1E5FFF]" />
                      <span>Service Image URL & Preview</span>
                    </label>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Direct image link (Unsplash, Cloudinary, etc.)
                    </span>
                  </div>

                  <input
                    type="url"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    required
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] bg-white font-mono"
                  />

                  <input
                    type="text"
                    value={imageAlt}
                    onChange={(e) => setImageAlt(e.target.value)}
                    placeholder="Image description (for SEO & accessibility)..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] bg-white"
                  />

                  {image && (
                    <div className="relative rounded-xl overflow-hidden aspect-[16/9] max-h-48 w-full bg-slate-200 border border-slate-300">
                      <img
                        src={image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80';
                        }}
                      />
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/75 text-white text-[10px] font-bold">
                        Live Image Preview
                      </span>
                    </div>
                  )}
                </div>

                {/* Descriptions */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Short Description (Card Summary) *
                    </label>
                    <textarea
                      rows={2}
                      value={shortDesc}
                      onChange={(e) => setShortDesc(e.target.value)}
                      placeholder="Concise overview shown on cards and teasers..."
                      required
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Full Scope Description (Modal / Detailed View)
                    </label>
                    <textarea
                      rows={3}
                      value={fullDesc}
                      onChange={(e) => setFullDesc(e.target.value)}
                      placeholder="Comprehensive narrative detailing methodology, benefits, and tech tools..."
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Features / Deliverables */}
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Deliverables & Capabilities (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    placeholder="Custom React & Next.js Architecture&#10;Sub-second load times (< 1.2s)&#10;Google Analytics 4 & Meta CAPI Integration&#10;30-day post-handover support (small changes free)"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-mono"
                  />
                </div>

                {/* Sub-Services & Pricing Options */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase text-slate-800">
                      Sub-Services & Price Breakdown
                    </label>
                    <span className="text-[11px] text-slate-500">
                      {subServices.length} options configured
                    </span>
                  </div>

                  {subServices.length > 0 && (
                    <div className="space-y-2">
                      {subServices.map((sub, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200 text-xs"
                        >
                          <div>
                            <span className="font-bold text-slate-900">{sub.name}</span>
                            <span className="ml-2 px-2 py-0.5 rounded bg-slate-100 font-extrabold text-slate-800">
                              {sub.price}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveSubService(sIdx)}
                            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="text"
                      placeholder="Sub-service name (e.g. Landing Page)"
                      value={newSubName}
                      onChange={(e) => setNewSubName(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <input
                      type="text"
                      placeholder="Price (e.g. ₹15,000)"
                      value={newSubPrice}
                      onChange={(e) => setNewSubPrice(e.target.value)}
                      className="w-32 px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddSubService}
                      className="px-3 py-2 rounded-lg bg-black text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Footer Submit Buttons */}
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
                    {editingServiceId ? 'Save & Update Service' : 'Publish New Service'}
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
