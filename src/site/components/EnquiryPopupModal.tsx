import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Shield,
  Clock,
  Search,
  Check,
  Send,
  Sparkles,
  Phone,
  Mail,
  RotateCw
} from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';
import { sanitizeInput, isValidEmail, isValidPhone } from '../utils/security';

interface EnquiryPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessSubmit?: () => void;
}

export const EnquiryPopupModal: React.FC<EnquiryPopupModalProps> = ({
  isOpen,
  onClose,
  onSuccessSubmit,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isCaptchaChecked, setIsCaptchaChecked] = useState(false);
  const [isCaptchaLoading, setIsCaptchaLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when popup is open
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

  // Simulate reCAPTCHA click with genuine interaction
  const handleCaptchaClick = () => {
    if (isCaptchaChecked || isCaptchaLoading) return;
    setIsCaptchaLoading(true);
    setTimeout(() => {
      setIsCaptchaLoading(false);
      setIsCaptchaChecked(true);
      setErrorMsg('');
    }, 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please type your inquiry or requirements.');
      return;
    }
    if (!isCaptchaChecked) {
      setErrorMsg('Please verify the "I\'m not a robot" reCAPTCHA box.');
      return;
    }

    setIsSubmitting(true);

    const cleanName = sanitizeInput(name, 100);
    const cleanPhone = sanitizeInput(phone, 30);
    const cleanEmail = sanitizeInput(email, 100);
    const cleanMessage = sanitizeInput(message, 1500);

    // Save lead locally to smd_inquiries
    try {
      const existingInquiries = JSON.parse(localStorage.getItem('smd_inquiries') || '[]');
      existingInquiries.unshift({
        id: 'inq_' + Date.now(),
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        message: cleanMessage,
        createdAt: new Date().toISOString(),
        source: 'Auto Enquiry Popup (40s/30s)',
      });
      localStorage.setItem('smd_inquiries', JSON.stringify(existingInquiries.slice(0, 50)));
    } catch {
      // ignore storage failure
    }

    // Format WhatsApp inquiry dispatch
    const text = `*New Urgent Website Enquiry (SMD Nexa)*\n\n• *Name:* ${cleanName}\n• *Phone:* ${cleanPhone}\n• *Email:* ${cleanEmail}\n• *Message:* ${cleanMessage}\n\n_Submitted via Website Auto-Enquiry Form_`;
    const whatsappUrl = `https://wa.me/918460107287?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSuccessSubmit) {
        onSuccessSubmit();
      }
      // Open WhatsApp in new tab for direct consultation
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 600);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setIsCaptchaChecked(false);
    setIsSubmitted(false);
    setErrorMsg('');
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
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl border-2 border-purple-400/60 hover:border-[#06B6D4] hover:shadow-[0_20px_60px_rgba(6,182,212,0.25)] transition-all duration-300 z-10 my-auto scrollbar-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button on Top-Right */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors flex items-center justify-center cursor-pointer shadow-xs"
              aria-label="Close Enquiry Modal"
            >
              <X className="w-4 h-4" />
            </button>

            {isSubmitted ? (
              /* Success State */
              <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[420px]">
                <div className="w-16 h-16 rounded-full bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center mb-5 shadow-sm">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider mb-2">
                  Inquiry Received
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Thank You, {name}!
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-md leading-relaxed">
                  Your details have been registered with founder Maitri Mehta & our senior technical team. We will call you within 15 minutes.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`https://wa.me/918460107287?text=${encodeURIComponent(`Hi SMD Nexa, I submitted an enquiry for ${name} (${phone}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs shadow-md hover:bg-[#20ba59] transition-all cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                    <span>Chat on WhatsApp Directly</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      handleReset();
                      onClose();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              /* Two Column Layout Matching Provided Screenshot */
              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left Column: Brand, 3D Target Illustration & 3 Value Pillars */}
                <div className="md:col-span-5 bg-gradient-to-br from-[#FAF5FF] via-[#F3E8FF]/60 to-[#EDE9FE] p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-purple-100">
                  <div>
                    {/* 3D Target Graphic with Purple Bullseye & Growth Bars */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 mx-auto md:mx-0 mb-4 relative flex items-center justify-center">
                      <svg
                        viewBox="0 0 120 120"
                        className="w-full h-full drop-shadow-md"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* 3D Bar Chart Elements */}
                        <rect x="74" y="62" width="10" height="28" rx="2" fill="#C084FC" />
                        <rect x="88" y="48" width="10" height="42" rx="2" fill="#A855F7" />
                        <rect x="102" y="32" width="10" height="58" rx="2" fill="#9333EA" />

                        {/* Isometric Target Stand & Rings */}
                        <ellipse cx="48" cy="62" rx="42" ry="42" fill="#7E22CE" />
                        <ellipse cx="48" cy="62" rx="33" ry="33" fill="#FFFFFF" />
                        <ellipse cx="48" cy="62" rx="24" ry="24" fill="#9333EA" />
                        <ellipse cx="48" cy="62" rx="15" ry="15" fill="#FFFFFF" />
                        <ellipse cx="48" cy="62" rx="7" ry="7" fill="#6B21A8" />

                        {/* Bullseye Arrow Piercing Center */}
                        <path
                          d="M18 92L48 62"
                          stroke="#581C87"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        <polygon points="12,98 22,96 16,90" fill="#7E22CE" />
                        <polygon points="10,94 14,86 18,90" fill="#C084FC" />
                      </svg>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
                      Scale Your <span className="text-[#7E22CE]">Digital Footprint.</span>
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      We partner with forward-thinking brands to deliver bespoke digital experiences.
                    </p>

                    {/* 3 Pillar Points */}
                    <div className="mt-6 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-purple-200/80 text-purple-700 flex items-center justify-center shrink-0">
                          <Shield className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800">
                          Bespoke Digital Strategies
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-purple-200/80 text-purple-700 flex items-center justify-center shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800">
                          Data-Driven Execution
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-purple-200/80 text-purple-700 flex items-center justify-center shrink-0">
                          <Search className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-semibold text-slate-800">
                          Global Agency Expertise
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Trust Footer Indicator */}
                  <div className="mt-6 pt-4 border-t border-purple-200/50 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                    <span>100+ Projects Shipped</span>
                    <span>Halol, Gujarat • Global</span>
                  </div>
                </div>

                {/* Right Column: Enquiry Form */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
                  <div className="mb-4">
                    <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Enquire Now
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Fill out the form below to share your business objectives.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="mb-3 px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3">
                    {/* Name Input */}
                    <div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name*"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600 transition-all shadow-2xs"
                      />
                    </div>

                    {/* Phone Input */}
                    <div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone No*"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600 transition-all shadow-2xs"
                      />
                    </div>

                    {/* Email Input */}
                    <div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email*"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600 transition-all shadow-2xs"
                      />
                    </div>

                    {/* Message Textarea */}
                    <div>
                      <textarea
                        required
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type Your Message*"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-600/30 focus:border-purple-600 transition-all shadow-2xs resize-none"
                      />
                    </div>

                    {/* Interactive reCAPTCHA Box (As seen in the uploaded reference photo) */}
                    <div
                      onClick={handleCaptchaClick}
                      className="border border-slate-200 rounded-lg p-2.5 bg-slate-50/70 hover:bg-slate-50 transition-colors flex items-center justify-between cursor-pointer select-none shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded border flex items-center justify-center transition-all ${
                            isCaptchaChecked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : isCaptchaLoading
                              ? 'border-purple-500 bg-white'
                              : 'border-slate-300 bg-white hover:border-slate-400'
                          }`}
                        >
                          {isCaptchaLoading ? (
                            <RotateCw className="w-3.5 h-3.5 text-purple-600 animate-spin" />
                          ) : isCaptchaChecked ? (
                            <Check className="w-4 h-4 stroke-[3]" />
                          ) : null}
                        </div>
                        <span className="text-xs font-semibold text-slate-700">
                          I'm not a robot
                        </span>
                      </div>

                      {/* Google reCAPTCHA Badge Branding */}
                      <div className="flex flex-col items-center text-[9px] text-slate-400 leading-tight">
                        <div className="w-6 h-6 flex items-center justify-center">
                          <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-500 fill-current">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z" opacity="0.2"/>
                            <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
                          </svg>
                        </div>
                        <span className="font-bold text-slate-500 text-[8px]">reCAPTCHA</span>
                        <span className="text-[7px] text-slate-400">Privacy - Terms</span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-[#6B21A8] via-[#7C3AED] to-[#6B21A8] hover:from-[#581C87] hover:to-[#581C87] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <RotateCw className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <span>Submit</span>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
