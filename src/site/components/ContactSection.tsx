import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';
import { FacebookIcon, InstagramIcon, ThreadsIcon } from './SocialIcons';
import {
  Phone,
  Mail,
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  MapPin,
  Copy,
  Check,
  ShieldCheck,
  User,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TypewriterText } from './TypewriterText';

interface ContactSectionProps {
  preselectedService?: string;
  onClearPreselected?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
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
    setIsSubmitting(true);

    const formattedMessage = `Hello SMD Nexa Solution,
I have requested a proposal from your website:
• Name: ${formData.name}
• Phone: ${formData.phone}
• Email: ${formData.email}
• Company: ${formData.company || 'N/A'}
• Services: ${formData.services.length > 0 ? formData.services.join(', ') : 'General Discussion'}
• Budget: ${formData.budget}
• Requirements: ${formData.message || 'Standard Consultation'}`;

    const whatsappUrl = `https://wa.me/918460107287?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleCopySummary = () => {
    const summary = `Inquiry for SMD Nexa Solution:\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCompany: ${formData.company || 'N/A'}\nServices: ${formData.services.join(', ') || 'General Inquiry'}\nBudget: ${formData.budget}\nMessage: ${formData.message}`;
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#F7F8FA] text-[#111111] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1E5FFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#D4AF37]/40 shadow-xs mb-4">
            <Sparkles className="w-4 h-4 text-[#C59B27]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              Let's Accelerate Together
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight">
            Request a Custom{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37]">
              <TypewriterText
                words={[
                  'Growth Proposal',
                  'Engineering Roadmap',
                  'Technical Audit',
                  'Marketing Blueprint',
                ]}
                typingSpeed={50}
                deletingSpeed={30}
                pauseDuration={2400}
                cursorClassName="text-[#D4AF37]"
              />
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#555555]">
            Tell us about your brand vision, target timeline, and goals. We analyze your requirements
            and respond with a bespoke roadmap within 24 hours.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Info & Founder Card */}
          <div className="contact-details-box lg:col-span-5 flex flex-col gap-6" data-contact-details="true">
            {/* Primary Contact Details Card in Black with Gold Accent */}
            <div className="p-8 rounded-3xl bg-[#0A0A0A] text-white border-2 border-[#D4AF37]/60 shadow-xl relative overflow-hidden" data-contact-details="true">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl font-extrabold text-white mb-2">Direct Contact Channels</h3>
              <p className="text-xs text-slate-300 mb-6">
                Prefer to skip the form? Reach out directly to founder Maitri Mehta and team.
              </p>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-[#141414] border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#1c1c1c] transition-all cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/50 flex items-center justify-center text-[#F5D97A] group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Phone / Direct Call</div>
                    <div className="text-sm font-extrabold text-white group-hover:text-[#F5D97A] transition-colors">
                      {COMPANY_INFO.formattedPhone}
                    </div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-[#141414] border border-[#D4AF37]/30 hover:border-[#D4AF37] hover:bg-[#1c1c1c] transition-all cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/50 flex items-center justify-center text-[#F5D97A] group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Email Inquiry</div>
                    <div className="text-sm font-extrabold text-white group-hover:text-[#F5D97A] transition-colors break-all">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </a>

                {/* WhatsApp Direct */}
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-4 rounded-2xl bg-[#141414] border border-emerald-500/40 hover:border-emerald-400 hover:bg-[#1c1c1c] transition-all cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">WhatsApp Fast Chat</div>
                    <div className="text-sm font-extrabold text-white group-hover:text-emerald-400 transition-colors">
                      Instant Message on WhatsApp
                    </div>
                  </div>
                </a>
              </div>

              {/* Working Hours & Guarantee */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-2.5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#F5D97A]" />
                  <span>{COMPANY_INFO.workingHours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Average Response Time: <strong>Under 2 Hours</strong></span>
                </div>
              </div>
            </div>

            {/* Founder Quote Card */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0A0A0A] border border-[#D4AF37]/50 flex items-center justify-center text-[#F5D97A] font-bold text-sm shrink-0">
                <User className="w-6 h-6 text-[#F5D97A]" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-[#111111]">Maitri Mehta</h4>
                <p className="text-xs text-[#666666]">Founder & Managing Director</p>
                <p className="text-xs text-[#444444] mt-1 italic">
                  "Every proposal is personally reviewed by me before being shared with clients."
                </p>
              </div>
            </div>

            {/* Social Media Presence: Facebook, Instagram, WhatsApp, Threads */}
            <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-700">Follow Our Official Handles:</span>
              <div className="flex items-center gap-2">
                <a
                  href={COMPANY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#1877F2] hover:border-[#1877F2]/40 flex items-center justify-center transition-colors"
                  title="Facebook"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#E4405F] hover:border-[#E4405F]/40 flex items-center justify-center transition-colors"
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-[#25D366] hover:border-[#25D366]/40 flex items-center justify-center transition-colors"
                  title="WhatsApp"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.threadsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-black hover:border-black/40 flex items-center justify-center transition-colors"
                  title="Threads"
                  aria-label="Threads"
                >
                  <ThreadsIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Proposal Form */}
          <div className="contact-form-container lg:col-span-7" data-contact-form="true">
            <div className="contact-form-box p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative" data-contact-form="true">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 text-center flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/10">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <h3 className="text-2xl font-black text-[#0A0E3F]">
                      Proposal Request Received!
                    </h3>
                    <p className="mt-3 text-sm text-slate-600 max-w-md leading-relaxed">
                      Thank you, <strong className="text-slate-900">{formData.name}</strong>. Founder Maitri Mehta and the SMD Nexa Solution technical team are reviewing your project scope. We will contact you at <strong className="text-slate-900">{formData.email}</strong>.
                    </p>

                    {/* Quick Copy Summary Action */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <button
                        onClick={handleCopySummary}
                        className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center gap-2 transition-all"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? 'Details Copied to Clipboard' : 'Copy Inquiry Summary'}</span>
                      </button>

                      <a
                        href={COMPANY_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center gap-2 transition-all shadow-md"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-white" />
                        <span>Ping Us on WhatsApp Now</span>
                      </a>
                    </div>

                    <button
                      onClick={() => {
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
                      }}
                      className="mt-8 text-xs font-semibold text-slate-500 hover:text-slate-900 underline"
                    >
                      Submit Another Project Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Your Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. John Doe"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Work Email Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Phone / WhatsApp Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                        />
                      </div>

                      {/* Company / Website */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Company / Current Website
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="e.g. MyBrand.com"
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Services Multi-Select Checkboxes (16 Services) */}
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Services You Are Interested In
                        </label>
                        {formData.services.length > 0 && (
                          <span className="text-[11px] font-bold text-[#1E5FFF] bg-[#1E5FFF]/10 px-2 py-0.5 rounded-full">
                            {formData.services.length} selected
                          </span>
                        )}
                      </div>
                      <div className="max-h-64 overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2 p-2 rounded-2xl bg-slate-50/70 border border-slate-200">
                        {SERVICES.map((s) => {
                          const isChecked = formData.services.includes(s.title);
                          return (
                            <button
                              type="button"
                              key={s.id}
                              onClick={() => toggleService(s.title)}
                              className={`p-2.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between border transition-all cursor-pointer ${
                                isChecked
                                  ? 'bg-white border-[#1E5FFF] text-[#1E5FFF] shadow-xs'
                                  : 'bg-white/80 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                              }`}
                            >
                              <span className="line-clamp-1">{s.title}</span>
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 transition-colors ${
                                  isChecked ? 'text-[#1E5FFF]' : 'text-slate-300'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Budget Dropdown */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Estimated Budget Allocation
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      >
                        <option value="< $1,000 (Under ₹75,000)">&lt; $1,000 (Under ₹75,000) - Starter/Audit</option>
                        <option value="$1,000 - $3,000 (₹75k - ₹2.5L)">$1,000 - $3,000 (₹75k - ₹2.5L) - Core Sprint</option>
                        <option value="$3,000 - $8,000 (₹2.5L - ₹6.5L)">$3,000 - $8,000 (₹2.5L - ₹6.5L) - Full Build & Scale</option>
                        <option value="$8,000+ (₹6.5L+) - Enterprise Growth">$8,000+ (₹6.5L+) - Custom Enterprise</option>
                      </select>
                    </div>

                    {/* Message / Scope */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Project Overview & Goals
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us what you want to build, current challenges, or specific targets..."
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-2xl font-extrabold text-sm sm:text-base text-white bg-[#0A0A0A] hover:bg-[#1a1a1a] border-2 border-[#D4AF37] shadow-md hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-[#F5D97A]/30 border-t-[#F5D97A] rounded-full animate-spin" />
                          <span className="text-[#F5D97A]">Submitting...</span>
                        </>
                      ) : (
                        <span>Submit</span>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-slate-500">
                      🔒 Strictly confidential. We will never share your email or project details with third parties.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
