import React, { useState, useEffect, useLayoutEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PricingPage } from './pages/PricingPage';
import { AreasWeServePage } from './pages/AreasWeServePage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { EducationPage } from './pages/EducationPage';
import { SitemapPage } from './pages/SitemapPage';
import { AdminDashboard } from './admin/AdminDashboard';
import { ProposalModal } from './components/ProposalModal';
import { EnquiryPopupModal } from './components/EnquiryPopupModal';
import { Footer } from './components/Footer';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { Phone } from 'lucide-react';
import { COMPANY_INFO } from './data';
import { PageId } from './types';
import { SEO } from './components/SEO';
import { PAGE_SEO } from './seo/seoData';
import { RisingParticlesCanvas } from './components/RisingParticlesCanvas';
import { ThemeFramingManager } from './components/ThemeFramingManager';
import { WelcomeScreen } from './components/WelcomeScreen';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [targetServiceId, setTargetServiceId] = useState<string | null>(null);
  const [pricingDetailServiceId, setPricingDetailServiceId] = useState<string | null>(null);
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);

  // Automated Enquiry Popup: Appears exactly 1 time, 50 seconds after website is opened (no recurring repeat)
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [hasSubmittedEnquiry, setHasSubmittedEnquiry] = useState(false);
  const hasTriggeredOnce = React.useRef(false);

  // Expose global trigger for manual testing if needed
  useEffect(() => {
    if (typeof window !== 'undefined') {
      (window as any).openEnquiryPopup = () => setIsEnquiryModalOpen(true);
    }
  }, []);

  // Timer: Single trigger, exactly 1 time, 50s after website opens
  useEffect(() => {
    if (hasTriggeredOnce.current) return;

    const timer = setTimeout(() => {
      if (hasTriggeredOnce.current) return;
      hasTriggeredOnce.current = true;

      const currentHash = window.location.hash.toLowerCase();
      if (!currentHash.includes('admin') && !hasSubmittedEnquiry) {
        setIsEnquiryModalOpen(true);
      }
    }, 50000); // Exactly 50 seconds

    return () => {
      clearTimeout(timer);
    };
  }, [hasSubmittedEnquiry]);
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.location.hash.toLowerCase().includes('admin')) {
      return false;
    }
    return true;
  });

  // Hash links can target section IDs (such as #portfolio). Reset only after
  // the selected page commits, so native anchor scrolling cannot leave it mid-page.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const pageSEO = PAGE_SEO[activePage];
    if (pageSEO) document.title = pageSEO.title;
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (pageSEO) document.title = pageSEO.title;
    });
    return () => cancelAnimationFrame(frame);
  }, [activePage]);

  // Modern smooth top scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Synchronize hash on load and hashchange
  useEffect(() => {
    const handleHashChange = () => {
      let hash = window.location.hash.replace('#', '').toLowerCase();

      // If no hash present, inspect pathname for clean URLs (e.g. /services, /about, /contact)
      if (!hash && typeof window !== 'undefined' && window.location.pathname) {
        const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
        if (cleanPath) {
          hash = cleanPath;
        }
      }
      if (!hash) hash = 'home';

      if (hash === 'careers') hash = 'career';
      if (hash === 'blogs' || hash === 'insights' || hash === 'articles') hash = 'blog';
      if (hash === 'areas' || hash === 'area-we-serve' || hash === 'areasweserve') hash = 'areas-we-serve';
      if (hash === 'terms-and-conditions' || hash === 'terms-conditions' || hash === 'term' || hash === 'client-terms') hash = 'terms';
      if (hash === 'privacy-policy' || hash === 'privacypolicy' || hash === 'privacy-notice' || hash === 'policy') hash = 'privacy';

      if (hash.startsWith('pricing-')) {
        const sId = hash.replace('pricing-', '');
        setActivePage('pricing');
        setPricingDetailServiceId(sId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (hash === 'pricing') {
        setActivePage('pricing');
        setPricingDetailServiceId(null);
        return;
      }

      if (hash.startsWith('service-')) {
        const sId = hash.replace('service-', '');
        setActivePage('services');
        setTargetServiceId(sId);
        setTimeout(() => {
          const el = document.getElementById(`service-${sId}`);
          if (el) {
            const yOffset = -90;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 150);
        return;
      }

      const validPages: PageId[] = ['home', 'about', 'services', 'areas-we-serve', 'portfolio', 'pricing', 'career', 'contact', 'blog', 'admin', 'terms', 'privacy', 'education', 'sitemap'];
      if (validPages.includes(hash as PageId)) {
        setActivePage(hash as PageId);
        if (hash !== 'pricing') {
          setPricingDetailServiceId(null);
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page === 'pricing') {
      setPricingDetailServiceId(null);
    }
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateToService = (serviceId: string) => {
    setTargetServiceId(serviceId);
    setActivePage('services');
    window.location.hash = 'services';

    setTimeout(() => {
      const el = document.getElementById(`service-${serviceId}`);
      if (el) {
        const yOffset = -90;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 150);
  };

  const handleOpenProposal = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    setIsProposalModalOpen(true);
  };

  // If viewing admin dashboard, render dedicated admin view
  if (activePage === 'admin') {
    return (
      <div className="min-h-screen bg-slate-900 text-white selection:bg-[#7C3AED] selection:text-white">
        <SEO
          title="Admin Dashboard | SMD Nexa Solution"
          description="Internal administration dashboard for SMD Nexa Solution."
          canonicalUrl="https://smdnexasolution.com/#admin"
          noindex={true}
        />
        <AdminDashboard onNavigateHome={() => handleNavigate('home')} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col selection:bg-[#7C3AED] selection:text-white relative">
      {/* High-Performance Welcome Splash Screen rendered before website content */}
      {showWelcome && (
        <WelcomeScreen onComplete={() => setShowWelcome(false)} />
      )}

      {/* Sleek luxury top scroll reading progress bar with logo colors and glowing head */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-[#00D2FF] via-[#0052FF] via-[#7C3AED] to-[#D900FF] origin-left z-[9999] pointer-events-none shadow-[0_0_14px_rgba(0,210,255,0.8),0_0_8px_rgba(217,0,255,0.6)]"
        style={{ scaleX }}
      />

      {/* Global Multi-Colored Upward Rising Floating Particles - active across all pages with smart content & image exclusion */}
      <RisingParticlesCanvas
        isGlobal={true}
        density="normal"
        transparentBg={true}
        fadeEdges="none"
        zIndex={15}
      />

      {/* Dynamic Purple Border Framing & Hover Color Transformation Manager */}
      <ThemeFramingManager />

      {/* Fixed Header with 1-Line Logo & Tagline + About/Pricing Menus */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenProposal={handleOpenProposal}
      />

      {/* Main Separate Page View with Smooth Cross-Fade and Slide-Up Page Transition */}
      <main className="relative z-10 flex-1" id="main-content" role="main">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            {activePage === 'home' && (
              <HomePage
                onOpenProposal={handleOpenProposal}
                onNavigatePage={handleNavigate}
                onNavigateToService={handleNavigateToService}
              />
            )}

            {activePage === 'about' && (
              <AboutPage
                onContactClick={() => {
                  handleOpenProposal('Discovery Consultation');
                }}
              />
            )}

            {activePage === 'services' && (
              <ServicesPage
                targetServiceId={targetServiceId}
                onSelectService={(service) => {
                  handleOpenProposal(service);
                }}
              />
            )}

            {activePage === 'areas-we-serve' && (
              <AreasWeServePage
                onOpenProposal={handleOpenProposal}
                onNavigateToService={handleNavigateToService}
              />
            )}

            {activePage === 'portfolio' && (
              <PortfolioPage
                onSelectProjectForQuote={(project) => {
                  handleOpenProposal(project);
                }}
              />
            )}

            {activePage === 'pricing' && (
              <PricingPage
                onSelectPlan={(plan) => {
                  handleOpenProposal(plan);
                }}
                initialServiceId={pricingDetailServiceId}
                onDetailServiceChange={(sId) => setPricingDetailServiceId(sId)}
              />
            )}

            {activePage === 'career' && (
              <CareersPage
                onContactClick={() => {
                  handleNavigate('contact');
                }}
              />
            )}

            {activePage === 'contact' && (
              <ContactPage
                preselectedService={preselectedService}
                onClearPreselected={() => setPreselectedService(undefined)}
              />
            )}

            {activePage === 'blog' && (
              <BlogPage
                onNavigate={handleNavigate}
                onOpenProposal={handleOpenProposal}
              />
            )}

            {activePage === 'education' && (
              <EducationPage
                onContactClick={() => {
                  handleNavigate('contact');
                }}
              />
            )}

            {activePage === 'terms' && (
              <TermsPage
                onNavigate={handleNavigate}
              />
            )}

            {activePage === 'privacy' && (
              <PrivacyPolicyPage
                onNavigate={handleNavigate}
              />
            )}

            {activePage === 'sitemap' && (
              <SitemapPage
                onNavigate={handleNavigate}
                onNavigateToService={handleNavigateToService}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Proposal Pop-up Modal */}
      <ProposalModal
        isOpen={isProposalModalOpen}
        onClose={() => setIsProposalModalOpen(false)}
        preselectedService={preselectedService}
        onClearPreselected={() => setPreselectedService(undefined)}
      />

      {/* Automated Enquire Now Pop-up Modal (Triggers 40s after load, and then every 30s after closing) */}
      <EnquiryPopupModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        onSuccessSubmit={() => {
          setHasSubmittedEnquiry(true);
        }}
      />


      {/* Floating Instant WhatsApp / Call Action for Mobile & Quick Inquiries with Ambient Attention Pulse */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end">
        <motion.a
          href={COMPANY_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.12, rotate: 3 }}
          whileTap={{ scale: 0.92 }}
          className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-[#25D366] text-white shadow-[0_4px_20px_rgba(37,211,102,0.45)] hover:shadow-[0_6px_28px_rgba(37,211,102,0.7)] transition-shadow cursor-pointer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
        >
          {/* Subtle pulse ring animation */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping pointer-events-none" />
          <WhatsAppIcon className="w-6 h-6 text-white relative z-10" />
        </motion.a>

        <motion.a
          href={`tel:${COMPANY_INFO.phone}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          className="flex sm:hidden items-center justify-center w-11 h-11 rounded-full bg-[#1E5FFF] text-white shadow-lg cursor-pointer"
          title="Call Now"
          aria-label="Call Now"
        >
          <Phone className="w-5 h-5" />
        </motion.a>
      </div>
    </div>
  );
}
