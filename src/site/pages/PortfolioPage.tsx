import React from 'react';
import { Portfolio } from '../components/Portfolio';
import { PartnerLogos } from '../components/PartnerLogos';
import { Testimonials } from '../components/Testimonials';
import { CtaBanner } from '../components/CtaBanner';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { CompanyVirtualTourHero } from '../components/CompanyVirtualTourHero';

interface PortfolioPageProps {
  onSelectProjectForQuote: (projectName?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onSelectProjectForQuote }) => {
  return (
    <div className="pb-20 bg-white">
      {/* Search Engine Optimization for Portfolio */}
      <SEO {...PAGE_SEO.portfolio} />

      {/* Hero Section with Interactive 360° Walkthrough of SMD Nexa Solution: Gate -> Front Desk -> Dev Bay -> AI Room */}
      <CompanyVirtualTourHero />

      {/* Main Portfolio Grid */}
      <Portfolio onSelectProjectForQuote={onSelectProjectForQuote} />

      {/* Partner Logos */}
      <PartnerLogos />

      {/* Client Testimonials */}
      <Testimonials />

      {/* Spacer between Testimonials and Next Section matching site background */}
      <div className="py-8 sm:py-12 bg-white" />

      {/* CTA Banner */}
      <CtaBanner onRequestProposal={() => onSelectProjectForQuote('Portfolio Project')} />
    </div>
  );
};
