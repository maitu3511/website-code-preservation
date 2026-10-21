import React from 'react';
import { Portfolio } from '../components/Portfolio';
import { PartnerLogos } from '../components/PartnerLogos';
import { Testimonials } from '../components/Testimonials';
import { CtaBanner } from '../components/CtaBanner';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import portfolioShowcase from '../assets/images/portfolio_showcase_clear_1789540729007.jpg';

interface PortfolioPageProps {
  onSelectProjectForQuote: (projectName?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onSelectProjectForQuote }) => {
  return (
    <div className="pb-20 bg-white">
      {/* Search Engine Optimization for Portfolio */}
      <SEO {...PAGE_SEO.portfolio} />

      {/* Portfolio cover stays in normal flow, without the home office-tour scroll track. */}
      <section aria-label="Portfolio showcase" className="relative mt-[74px] h-[62svh] min-h-[260px] max-h-[720px] w-full overflow-hidden bg-background">
        <img
          src={portfolioShowcase}
          alt="Website, branding and mobile design portfolio displayed on laptops, tablets and phones"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
      </section>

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
