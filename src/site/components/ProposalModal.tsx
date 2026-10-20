import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  X,
  Sparkles,
  Send,
  CheckCircle2,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Check,
  Copy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  sanitizeInput,
  isValidEmail,
  isValidPhone,
  isHoneypotTriggered,
  isRateLimited,
} from '../utils/security';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
  onClearPreselected?: () => void;
}

export const ProposalModal: React.FC<ProposalModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
  onClearPreselected,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    services: [] as string[],
    budget: '$1,000 - $3,000 (₹75k - ₹2.5L)',
    message: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService && !formData.services.includes(preselectedService)) {
      setFormData((prev) => ({
        ...prev,
        services: [...prev.services, preselectedService],
      }));
    }
  }, [preselectedService]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleService = (title: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(title)
        ? prev.services.filter((s) => s !== title)
        : [...prev.services, title],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // 1. Anti-Bot Honeypot Protection
    if (isHoneypotTriggered(honeypot)) {
      console.warn('Bot blocked.');
      return;
    }

    // 2. Anti-Spam Rate Limiter
    if (isRateLimited()) {
      setErrorMessage('Too many requests. Please wait a moment before submitting again.');
      return;
    }

    // 3. Security Input Sanitization
    const cleanName = sanitizeInput(formData.name, 100);
    const cleanPhone = sanitizeInput(formData.phone, 30);
    const cleanEmail = sanitizeInput(formData.email, 100);
    const cleanCompany = sanitizeInput(formData.company, 100);
    const cleanMessage = sanitizeInput(formData.message, 1500);

    // 4. Field Validations
    if (!cleanName || cleanName.length < 2) {
      setErrorMessage('Please enter a valid name.');
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (cleanPhone && !isValidPhone(cleanPhone)) {
      setErrorMessage('Please enter a valid phone number.');
      return;
    }

    setIsSubmitting(true);

    const text = `Hello SMD Nexa Solution,
I have requested a proposal from your website:
• Name: ${cleanName}
• Phone: ${cleanPhone}
• Email: ${cleanEmail}
• Company: ${cleanCompany || 'N/A'}
• Services: ${formData.services.length > 0 ? formData.services.join(', ') : 'General Discussion'}
• Budget: ${formData.budget}
• Requirements: ${cleanMessage || 'Standard Consultation'}`;

    const url = `https://wa.me/918460107287?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const handleSendToWhatsApp = () => {
    const text = `Hello SMD Nexa Solution,
I would like to request a custom proposal:
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone}
• Company: ${formData.company || 'N/A'}
• Services: ${formData.services.length > 0 ? formData.services.join(', ') : 'General Discussion'}
• Budget: ${formData.budget}
• Requirements: ${formData.message || 'Standard Consultation'}`;

    const url = `https://wa.me/918460107287?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = () => {
    const summary = `Proposal Request for SMD Nexa Solution:\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company || 'N/A'}\nServices: ${formData.services.join(', ') || 'General'}\nBudget: ${formData.budget}\nMessage: ${formData.message}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      services: [],
      budget: '$1,000 - $3,000 (₹75k - ₹2.5L)',
      message: '',
    });
    if (onClearPreselected) onClearPreselected();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border-2 border-purple-400/60 hover:border-[#06B6D4] hover:shadow-[0_20px_60px_rgba(6,182,212,0.25)] flex flex-col overflow-hidden z-10 my-auto transition-all duration-300"
          >
            {/* Modal Header */}
            <div className="relative px-6 py-5 sm:px-8 sm:py-6 bg-[#0A0A0A] text-white flex items-center justify-between border-b border-[#D4AF37]/30 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#F5D97A]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5D97A]">
                    Let's Talk • Free Consultation
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    Request a Custom Proposal
                  </h3>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              {submitted ? (
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <h4 className="text-2xl font-black text-[#111111]">
                    Proposal Request Received!
                  </h4>
                  <p className="mt-3 text-sm text-[#555555] max-w-md leading-relaxed">
                    Thank you, <strong className="text-[#111111]">{formData.name}</strong>. Founder Maitri Mehta and our senior architects are reviewing your requirements. We will contact you at <strong className="text-[#111111]">{formData.email}</strong> within 24 hours.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={handleSendToWhatsApp}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>Ping on WhatsApp Directly</span>
                    </button>

                    <button
                      onClick={handleCopySummary}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center gap-2 transition-all cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied to Clipboard' : 'Copy Summary'}</span>
                    </button>
                  </div>

                  <div className="mt-6 flex items-center gap-4">
                    <button
                      onClick={resetForm}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 underline cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                      onClick={onClose}
                      className="text-xs font-bold text-[#1E5FFF] hover:underline cursor-pointer"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Anti-Bot Honeypot Field */}
                  <input
                    type="text"
                    name="bot_proposal_trap"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden opacity-0 pointer-events-none absolute -left-[9999px]"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {errorMessage && (
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold animate-shake">
                      {errorMessage}
                    </div>
                  )}

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2.5">
                      Select Services Needed (Multi-Select)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {SERVICES.slice(0, 9).map((s) => {
                        const isSelected = formData.services.includes(s.title);
                        return (
                          <button
                            type="button"
                            key={s.id}
                            onClick={() => toggleService(s.title)}
                            className={`p-2.5 rounded-xl text-left text-xs font-bold transition-all border cursor-pointer ${
                              isSelected
                                ? 'bg-[#0A0A0A] text-white border-[#D4AF37] shadow-xs'
                                : 'bg-slate-50 hover:bg-slate-100 text-[#444444] border-slate-200'
                            }`}
                          >
                            <span className="block truncate">{s.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5">
                        Your Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Acme Tech"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Budget Options */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Estimated Project Budget
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        '< $1,000 (< ₹75k)',
                        '$1,000 - $3,000 (₹75k - ₹2.5L)',
                        '$3,000 - $8,000 (₹2.5L - ₹6.5L)',
                        '$8,000+ (Enterprise)',
                      ].map((range) => (
                        <button
                          type="button"
                          key={range}
                          onClick={() => setFormData({ ...formData, budget: range })}
                          className={`px-3 py-2 rounded-xl text-center text-xs font-bold transition-all border cursor-pointer ${
                            formData.budget === range
                              ? 'bg-[#1E5FFF] text-white border-[#1E5FFF]'
                              : 'bg-slate-50 hover:bg-slate-100 text-[#555555] border-slate-200'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-1.5">
                      Project Goals & Scope
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your objectives, target deliverables, or current website URL..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button & Direct Option */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-extrabold text-sm text-white bg-[#0A0A0A] hover:bg-[#222222] border border-[#D4AF37] shadow-md hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <span>Submit</span>
                      )}
                    </button>

                    <div className="flex flex-col items-end gap-1 text-right">
                      <div className="flex items-center gap-2 text-xs text-[#666666]">
                        <Clock className="w-3.5 h-3.5 text-[#C59B27]" />
                        <span>Response guaranteed within 24 hours</span>
                      </div>
                      <span className="text-[11px] text-slate-500">
                        Subject to our{' '}
                        <a
                          href="#terms"
                          onClick={() => onClose()}
                          className="text-purple-600 hover:underline font-semibold cursor-pointer"
                        >
                          Terms
                        </a>{' '}
                        &{' '}
                        <a
                          href="#privacy"
                          onClick={() => onClose()}
                          className="text-purple-600 hover:underline font-semibold cursor-pointer"
                        >
                          Privacy Policy
                        </a>
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
