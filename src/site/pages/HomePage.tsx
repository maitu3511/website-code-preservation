import React from 'react';
import { CompanyVirtualTourHero } from '../components/CompanyVirtualTourHero';
import { FounderSpotlight } from '../components/FounderSpotlight';
import { PartnerLogos } from '../components/PartnerLogos';
import { Services } from '../components/Services';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { Testimonials } from '../components/Testimonials';
import { CtaBanner } from '../components/CtaBanner';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';

interface HomePageProps {
  onOpenProposal: (serviceName?: string) => void;
  onNavigatePage: (page: string) => void;
  onNavigateToService?: (serviceId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenProposal,
  onNavigatePage,
  onNavigateToService
}) => {
  return (
    <div>
      {/* Search Engine Optimization for Home */}
      <SEO {...PAGE_SEO.home} />

      {/* 1. Hero Section */}
      <CompanyVirtualTourHero />

      {/* 2. Trusted-By / Partner Logos Marquee (Powering Visionary Brands & High-Growth Enterprises + Live Tracking Score) */}
      <PartnerLogos />

      {/* 3. Founder Spotlight: Maitri Mehta */}
      <FounderSpotlight onOpenProposal={onOpenProposal} />

      {/* 4. Flagship Services Deck & Full Spectrum Ecosystem */}
      <Services
        onSelectService={onOpenProposal}
        onNavigateToServices={() => onNavigatePage('services')}
        onNavigateToService={onNavigateToService}
      />

      {/* 5. Why Choose Us (Core Strategic Value Pillars & Synchronized Verified Metrics) */}
      <WhyChooseUs />

      {/* 6. How We Work (Transparent 5-Step Sprint Execution Roadmap) */}
      <ProcessTimeline onStartProject={() => onOpenProposal()} />

      {/* 7. Testimonials Slider */}
      <Testimonials />

      {/* Spacer between Client Reviews and Next Section matching site background */}
      <div className="py-8 sm:py-12 bg-white" />

      {/* 9. High-Impact CTA Banner */}
      <CtaBanner onRequestProposal={() => onOpenProposal()} />
    </div>
  );
};
