import React from 'react';
import { SmdLogo } from './SmdLogo';
import { COMPANY_INFO } from '../data';
import { PageId } from '../types';
import {
  Home,
  Users,
  UserCheck,
  Building2,
  MessageSquare,
  Briefcase,
  PhoneCall,
  Code2,
  ShoppingCart,
  Megaphone,
  Search,
  Layers,
  Smartphone,
  Palette,
  FolderGit2,
  TrendingUp,
  FileText,
  Globe,
  Rss,
  Receipt,
  MapPin,
  Clock,
  Phone,
  Mail,
  ArrowUp,
  ShieldCheck,
  Compass
} from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (page: PageId) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="site-footer"
      data-no-particles="true"
      className="site-footer relative z-10 bg-[#f4f7fc] text-[#222222] border-t border-slate-200/90 pt-16 pb-10 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ============================================================== */}
        {/* TOP SECTION: 4 COLUMNS (Company Info, Services, Work, Ratings) */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 pb-12">
          
          {/* Column 1: Company Info */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-extrabold text-[#111111] tracking-tight mb-5 flex items-center gap-1.5">
              <span>Company</span>
              <span className="text-[#6D28D9] italic font-serif font-bold">Info</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium text-slate-700">
              <li>
                <button
                  onClick={() => handleLinkClick('home')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Home className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Users className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <UserCheck className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Our Team & Leadership</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('portfolio')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Building2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Clients & Partnerships</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Testimonials & Reviews</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('career')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Briefcase className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span className="flex items-center gap-1.5">
                    <span>Careers</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-700">Hiring</span>
                  </span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Contact Us</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-extrabold text-[#111111] tracking-tight mb-5 flex items-center gap-1.5">
              <span>Our</span>
              <span className="text-[#6D28D9] italic font-serif font-bold">Services</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium text-slate-700">
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Code2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Web Development</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <ShoppingCart className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>eCommerce Development</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Megaphone className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Digital Marketing</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>SEO Services</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Layers className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>CRM & Custom Software</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Smartphone className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Mobile App Development</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Palette className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>UI/UX Design</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Work & Resources */}
          <div className="lg:col-span-3">
            <h3 className="text-base font-extrabold text-[#111111] tracking-tight mb-5 flex items-center gap-1.5">
              <span>Work &</span>
              <span className="text-[#6D28D9] italic font-serif font-bold">Resources</span>
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] font-medium text-slate-700">
              <li>
                <button
                  onClick={() => handleLinkClick('portfolio')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <FolderGit2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Web Portfolio</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('portfolio')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>SEO & Growth Portfolio</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('portfolio')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <FileText className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Case Studies</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Globe className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>IT Outsourcing & Remote Teams</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('blog')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Rss className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Blogs & Industry Insights</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('pricing')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Receipt className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Pricing & Transparent Plans</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('areas-we-serve')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <MapPin className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Areas We Serve (Global & Pan-India)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('sitemap')}
                  className="group flex items-center gap-2.5 hover:text-[#6D28D9] transition-colors cursor-pointer text-left w-full"
                >
                  <Compass className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#6D28D9] transition-colors shrink-0" />
                  <span>Website Sitemap & Directory</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Reviews & Rating Badges (Google + Clutch Style) */}
          <div className="lg:col-span-3 space-y-4">
            {/* Google Review Badge */}
            <div className="bg-white rounded-xl p-4 border border-slate-200/90 shadow-sm flex items-center gap-3.5 hover:shadow-md transition-shadow">
              {/* Google G Logo SVG */}
              <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-6 h-6">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.94 0 12c0 2.06.45 3.84 1.25 5.42l4.03-3.15z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                  />
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <div className="text-[11px] font-bold text-slate-700 mt-1">
                  4.9 Rating | 250+ Reviews
                </div>
              </div>
            </div>

            {/* Direct Founder Trust Guarantee */}
            <div className="bg-white/80 rounded-xl p-3 border border-slate-200/70 text-[11px] text-slate-600 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#6D28D9] shrink-0" />
              <span>
                <strong>100% Delivery Guarantee</strong> overseen directly by founder {COMPANY_INFO.founder}.
              </span>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* MIDDLE SECTION: BRAND, INDIA CORPORATE HQ, MAIL US AT (USA & Pay Now Removed) */}
        {/* ============================================================== */}
        <div className="border-t border-slate-200/90 pt-10 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            
            {/* Col 1: Brand Logo + Tagline + Colorful Round Social Icons */}
            <div className="lg:col-span-4 space-y-4">
              <button
                onClick={() => handleLinkClick('home')}
                className="focus:outline-none cursor-pointer block text-left"
              >
                <SmdLogo size="md" theme="light" />
              </button>

              <div className="text-xs text-slate-500 font-semibold tracking-wide">
                Reliable IT & Growth Partner
              </div>

              {/* Social Media Circular Buttons */}
              <div className="flex items-center gap-2.5 pt-1">
                {/* Facebook */}
                <a
                  href={COMPANY_INFO.facebookUrl || 'https://facebook.com/smdnexasolution'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#1877F2] text-white flex items-center justify-center hover:opacity-90 hover:scale-105 transition-all shadow-xs"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href={COMPANY_INFO.youtubeUrl || 'https://youtube.com/@smdnexasolution'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#FF0000] text-white flex items-center justify-center hover:opacity-90 hover:scale-105 transition-all shadow-xs"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                {/* X / Twitter */}
                <a
                  href={COMPANY_INFO.threadsUrl || 'https://threads.net/@smdnexasolution'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center hover:opacity-90 hover:scale-105 transition-all shadow-xs"
                  aria-label="X / Threads"
                  title="X / Threads"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href={COMPANY_INFO.instagramUrl || 'https://instagram.com/smdnexasolution'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center hover:opacity-90 hover:scale-105 transition-all shadow-xs"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href={COMPANY_INFO.linkedinUrl || 'https://linkedin.com/company/smdnexasolution'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#0A66C2] text-white flex items-center justify-center hover:opacity-90 hover:scale-105 transition-all shadow-xs"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: India Corporate HQ Block (Only India as requested) */}
            <div className="lg:col-span-4 flex items-start gap-3">
              <div className="text-2xl font-black text-[#5B21B6] tracking-wider pt-0.5 select-none shrink-0">
                IND
              </div>
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex items-start gap-1.5">
                  <span className="text-slate-400 font-bold shrink-0">@ :</span>
                  <span>Corporate Hub: Halol, Panchmahal, Gujarat 389350, India</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="font-medium hover:text-[#6D28D9] transition-colors"
                  >
                    : {COMPANY_INFO.formattedPhone}
                  </a>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                  <span>: Mon - Sat, 09 AM - 07 PM IST</span>
                </div>
              </div>
            </div>

            {/* Col 3: Mail us at (Sales & Career both smdnexasolution@gmail.com, Pay Now removed) */}
            <div className="lg:col-span-4 space-y-2.5">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#6D28D9]" />
                <span>Mail us at</span>
              </h4>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <span className="w-16 font-semibold text-slate-700 shrink-0">Sales:</span>
                  <a
                    href="mailto:smdnexasolution@gmail.com"
                    className="hover:text-[#6D28D9] transition-colors font-medium"
                  >
                    smdnexasolution@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="w-16 font-semibold text-slate-700 shrink-0">Career:</span>
                  <a
                    href="mailto:smdnexasolution@gmail.com"
                    className="hover:text-[#6D28D9] transition-colors font-medium"
                  >
                    smdnexasolution@gmail.com
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* BOTTOM BAR: POLICIES & CENTERED COPYRIGHT (Admin Portal Removed) */}
        {/* ============================================================== */}
        <div className="border-t border-slate-200/80 pt-8 relative">
          {/* Centered Policies */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-600 mb-3">
            <button
              onClick={() => handleLinkClick('terms')}
              className="hover:text-[#6D28D9] transition-colors cursor-pointer font-medium"
            >
              Refund Policy
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => handleLinkClick('privacy')}
              className="hover:text-[#6D28D9] transition-colors cursor-pointer font-medium"
            >
              Privacy Policy
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => handleLinkClick('terms')}
              className="hover:text-[#6D28D9] transition-colors cursor-pointer font-medium"
            >
              Terms & Conditions
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={() => handleLinkClick('sitemap')}
              className="hover:text-[#6D28D9] transition-colors cursor-pointer font-medium"
            >
              HTML Sitemap
            </button>
          </div>

          {/* Centered Copyright Line with Highlighted Company and Founder (No Boxes - Styled with Distinct Vibrant Typography & Underline) */}
          <div className="text-center text-xs sm:text-[13px] text-slate-600 font-medium leading-relaxed flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            <span>© 2016-2026 All rights reserved to</span>
            <span className="font-black text-[#6b2e88] underline decoration-2 decoration-[#8B2FE8]/70 underline-offset-4 tracking-wide hover:text-[#7C3AED] transition-colors">
              {COMPANY_INFO.name} Pvt Ltd
            </span>
            <span className="text-slate-300 mx-1 hidden sm:inline">|</span>
            <span>Designed by Founder</span>
            <span className="font-black bg-clip-text text-transparent bg-gradient-to-r from-[#6b2e88] via-[#8B2FE8] to-[#1E5FFF] underline decoration-2 decoration-[#1E5FFF]/70 underline-offset-4 tracking-wide hover:opacity-90 transition-opacity">
              Maitri Mehta Patel
            </span>
          </div>

          {/* Back To Top Button - Positioned cleanly on the right */}
          <div className="absolute right-0 top-7 hidden sm:block">
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-[#6D28D9] transition-all flex items-center justify-center shadow-xs cursor-pointer"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
