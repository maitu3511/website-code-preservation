import React, { useState, useEffect } from 'react';
import { COMPANY_INFO, SERVICES } from '../data';
import { FaqSection } from '../components/FaqSection';
import {
  Sparkles,
  Phone,
  Mail,
  Clock,
  MapPin,
  CheckCircle2,
  Send,
  ExternalLink,
  ShieldCheck,
  Building2,
  UserCheck
} from 'lucide-react';
import { SlideRightToLeftText } from '../components/AnimatedHeadings';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { SocialMediaGroup } from '../components/SocialIcons';
import { ContactHeroBackground } from '../components/ContactHeroBackground';
import { motion } from 'motion/react';

import {
  sanitizeInput,
  isValidEmail,
  isValidPhone,
  isHoneypotTriggered,
  isRateLimited,
} from '../utils/security';

interface ContactPageProps {
  preselectedService?: string;
  onClearPreselected?: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  preselectedService,
  onClearPreselected,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Web Development',
    message: '',
  });

  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        service: preselectedService,
      }));
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // 1. Anti-Bot Honeypot Protection
    if (isHoneypotTriggered(honeypot)) {
      console.warn('Bot submission blocked.');
      return;
    }

    // 2. Anti-Spam Rate Limiter
    if (isRateLimited()) {
      setErrorMessage('Too many requests. Please wait a moment before sending another message.');
      return;
    }

    // 3. Security Input Sanitization
    const cleanName = sanitizeInput(formData.name, 100);
    const cleanPhone = sanitizeInput(formData.phone, 30);
    const cleanEmail = sanitizeInput(formData.email, 100);
    const cleanService = sanitizeInput(formData.service, 80);
    const cleanMessage = sanitizeInput(formData.message, 1500);

    // 4. Input Validations
    if (!cleanName || cleanName.length < 2) {
      setErrorMessage('Please enter a valid full name.');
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

    // Format message strictly for direct WhatsApp submission
    const formattedMessage = `Hello SMD Nexa Solution,
I have submitted an inquiry from your website:
• Name: ${cleanName}
• Phone: ${cleanPhone}
• Email: ${cleanEmail}
• Service: ${cleanService}
• Message: ${cleanMessage}`;

    const whatsappUrl = `https://wa.me/918460107287?text=${encodeURIComponent(formattedMessage)}`;

    // Open WhatsApp directly with secure noopener noreferrer
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 400);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: 'Web Development',
      message: '',
    });
    if (onClearPreselected) onClearPreselected();
  };

  return (
    <div className="pt-16 pb-20 bg-white">
      {/* Search Engine Optimization for Contact */}
      <SEO {...PAGE_SEO.contact} />

      {/* Page Header with Real SMD Nexa Solution Corporate Campus & Headquarters Background */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-white text-[#111111] border-b border-slate-200/80 min-h-[380px] sm:min-h-[430px] flex items-center justify-center">
        {/* Real SMD Nexa Solution Corporate Campus Visuals & Views */}
        <ContactHeroBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full py-4">
          <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl bg-white/85 backdrop-blur-md border border-white/80 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-purple-200/80 mb-4 shadow-xs">
              <Sparkles className="w-4 h-4 text-[#7C3AED]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
                Get In Touch • Direct Access
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight leading-tight">
              Let's Discuss Your{' '}
              <SlideRightToLeftText
                words={[
                  'Next Breakthrough',
                  'Digital Vision',
                  'Revenue Roadmap',
                  'Growth Partnership',
                ]}
                interval={2800}
                gradientClassName="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#7C3AED]"
              />
            </h1>

            <p className="mt-3 text-sm sm:text-base text-[#444444] max-w-2xl mx-auto leading-relaxed">
              Have a project in mind, need a quick consultation, or looking for reliable tech partners? Send us a message below or reach out directly to founder Maitri Mehta at our corporate headquarters.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content: Simple Form + Contact Info + Google Map */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Direct Info & Google Map - Animate LEFT to RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="contact-details-box lg:col-span-5 space-y-6"
            data-contact-details="true"
          >
            {/* Direct Contact Cards */}
            <div className="p-8 rounded-3xl bg-[#0A0A0A] text-white border-2 border-[#7C3AED]/60 shadow-xl relative overflow-hidden" data-contact-details="true">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#7C3AED]/20 to-transparent rounded-full blur-2xl pointer-events-none" />

              <h3 className="text-xl font-extrabold text-white mb-2">Direct Contact Channels</h3>
              <p className="text-xs text-slate-300 mb-6">
                Fast, responsive communication with direct strategic oversight by founder Maitri Mehta.
              </p>

              <div className="space-y-3.5">
                {/* Phone */}
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#141414] border border-[#7C3AED]/30 hover:border-[#7C3AED] hover:bg-[#1c1c1c] transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] border border-[#7C3AED]/50 flex items-center justify-center text-[#C4B5FD] group-hover:scale-110 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Direct Call</div>
                    <div className="text-sm font-bold text-white group-hover:text-[#C4B5FD] transition-colors">
                      {COMPANY_INFO.formattedPhone}
                    </div>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#141414] border border-[#7C3AED]/30 hover:border-[#7C3AED] hover:bg-[#1c1c1c] transition-all cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] border border-[#7C3AED]/50 flex items-center justify-center text-[#C4B5FD] group-hover:scale-110 transition-transform">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Email Inquiry</div>
                    <div className="text-sm font-bold text-white group-hover:text-[#C4B5FD] transition-colors break-all">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </a>

                {/* Location Card */}
                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-[#141414] border border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-[#0A0A0A] border border-white/20 flex items-center justify-center text-[#1E5FFF]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Headquarters & Remote</div>
                    <div className="text-sm font-bold text-white">
                      {COMPANY_INFO.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Colorful Social Media Icons */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                  Follow & Connect On Social
                </span>
                <SocialMediaGroup size="sm" />
              </div>

              {/* Working Hours & Response SLA */}
              <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C4B5FD]" />
                  <span>{COMPANY_INFO.workingHours}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Response SLA: <strong>Under 2 Hours</strong></span>
                </div>
              </div>
            </div>

            {/* Google Map Section - Clean map without extra nested boxes */}
            <div className="rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden relative w-full h-72 sm:h-80 bg-slate-100">
              <iframe
                title="SMD Nexa Solution Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58934.34737788478!2d73.4422204683594!3d22.49755490927977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39607590890b3e51%3A0x6b4be931aa92eef8!2sHalol%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </motion.div>

          {/* Right Column: Simple Contact Form - Animate RIGHT to LEFT */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="contact-form-container lg:col-span-7"
            data-contact-form="true"
          >
            <div className="contact-form-box p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative" data-contact-form="true">
              <div className="mb-6 pb-6 border-b border-slate-100 text-center">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  Send Us a Message
                </h2>
                <p className="text-xs sm:text-sm text-[#555555] mt-1.5">
                  Fill in your details below and our team will get in touch with you promptly.
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-5 shadow-lg">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <h3 className="text-2xl font-black text-[#111111]">
                    Message Submitted!
                  </h3>
                  <p className="mt-3 text-sm text-[#555555] max-w-md leading-relaxed">
                    Thank you, <strong className="text-[#111111]">{formData.name}</strong>. Your inquiry has been submitted and forwarded directly to SMD Nexa Solution. We will review your message and connect with you shortly.
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-8 px-6 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Anti-Bot Honeypot Field (invisible to genuine users, traps automated bots) */}
                  <input
                    type="text"
                    name="bot_trap_field"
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

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                    />
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Interested In */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Service Interested In
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all cursor-pointer"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title} {srv.startingPrice ? `(Starts at ${srv.startingPrice})` : ''}
                        </option>
                      ))}
                      <option value="Other / General Consultation">Other / General Consultation</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#111111] uppercase tracking-wider mb-2">
                      Your Message / Requirements <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please share what you need help with, any deadlines, or project details..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-[#111111] focus:bg-white focus:border-[#1E5FFF] focus:ring-2 focus:ring-[#1E5FFF]/20 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button (Strictly labeled 'Submit' as requested) */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-w-[180px] px-8 py-3.5 rounded-xl font-extrabold text-sm text-white bg-[#0A0A0A] hover:bg-[#222222] border border-[#D4AF37] shadow-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <span>Submit</span>
                      )}
                    </button>
                    <p className="text-[11px] text-[#666666] mt-2.5">
                      Your message will be sent directly to our team for immediate review. By submitting, you acknowledge our{' '}
                      <a href="#terms" className="text-purple-600 hover:underline font-medium">
                        Terms & Conditions
                      </a>{' '}
                      and{' '}
                      <a href="#privacy" className="text-purple-600 hover:underline font-medium">
                        Privacy Policy
                      </a>.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />
    </div>
  );
};
