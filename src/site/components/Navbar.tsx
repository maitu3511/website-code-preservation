import React, { useState, useEffect } from 'react';
import { SmdLogo } from './SmdLogo';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { PageId } from '../types';
import { WhatsAppIcon } from './WhatsAppIcon';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenProposal: (serviceName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate, onOpenProposal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open to prevent awkward background scrolling
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const desktopNavLinks: { name: string; id: PageId }[] = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Careers', id: 'career' },
    { name: 'Contact', id: 'contact' },
  ];

  const mobileNavLinks: { name: string; id: PageId }[] = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Areas We Serve', id: 'areas-we-serve' },
    { name: 'Portfolio', id: 'portfolio' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Blog', id: 'blog' },
    { name: 'Careers', id: 'career' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId: PageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-2.5 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_20px_rgba(0,0,0,0.06)]'
            : 'py-3.5 bg-white/90 backdrop-blur-sm border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="group flex items-center focus:outline-none cursor-pointer text-left"
            aria-label="SMD Nexa Solution Home"
          >
            <SmdLogo size={isScrolled ? 'sm' : 'md'} theme="light" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200/80 shadow-inner" aria-label="Main Navigation">
            {desktopNavLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative px-3 xl:px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-bold transition-all duration-200 cursor-pointer hover:scale-[1.03] active:scale-[0.98] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#111111] hover:text-[#1E5FFF]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-[#0A0A0A] border border-[#D4AF37] shadow-[0_2px_12px_rgba(212,175,55,0.3)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Area */}
          <div className="hidden lg:flex items-center gap-3.5">
            {/* Gradient CTA Button with Purple Border */}
            <button
              id="navbar-cta-btn"
              onClick={() => {
                onOpenProposal();
              }}
              className="relative group overflow-hidden px-5 py-2.5 rounded-full font-bold text-xs lg:text-sm text-white border-2 border-[#7C3AED] transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_16px_rgba(124,58,237,0.35)] hover:shadow-[0_4px_24px_rgba(124,58,237,0.55)] cursor-pointer"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#7C3AED] group-hover:brightness-110 transition-all duration-300" />
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.35),_transparent_70%)]" />
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C4B5FD] animate-pulse" />
                <span>Let's Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button (minimum 44px touch target) */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[#0A0A0A] hover:bg-slate-200 transition-colors cursor-pointer flex items-center justify-center"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white border-l border-slate-200 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-200">
                  <SmdLogo size="sm" theme="light" />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-w-[44px] min-h-[44px] p-2.5 rounded-xl text-slate-500 hover:text-[#0A0A0A] hover:bg-slate-100 cursor-pointer flex items-center justify-center"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-5 flex flex-col gap-1.5">
                  {mobileNavLinks.map((link) => {
                    const isActive = activePage === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.id);
                        }}
                        className={`w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center ${
                          isActive
                            ? 'bg-[#0A0A0A] text-white border-l-4 border-[#7C3AED] shadow-sm'
                            : 'text-[#111111] hover:bg-slate-100'
                        }`}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {link.name}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-col gap-2.5">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-[#25D366]/10 border border-[#25D366]/30 text-xs font-bold text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenProposal();
                  }}
                  className="w-full py-3.5 px-4 min-h-[44px] rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#7C3AED] border-2 border-[#7C3AED] shadow-lg shadow-[#7C3AED]/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#C4B5FD]" />
                  <span>Request Custom Proposal</span>
                </button>

                {/* Mobile Quick Legal Nav */}
                <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-2">
                  <a
                    href="#terms"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('terms');
                    }}
                    className="hover:text-[#7C3AED] transition-colors py-1"
                  >
                    Terms & Conditions
                  </a>
                  <span>•</span>
                  <a
                    href="#privacy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('privacy');
                    }}
                    className="hover:text-[#7C3AED] transition-colors py-1"
                  >
                    Privacy Policy
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

