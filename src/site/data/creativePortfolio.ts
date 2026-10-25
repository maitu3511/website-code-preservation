import type { PortfolioItem } from '../types';
import brochure1 from '../assets/portfolio/brochure-sample-1.jpg';
import brochure2 from '../assets/portfolio/brochure-sample-2.jpg';
import brochure3 from '../assets/portfolio/brochure-sample-3.jpg';
import brochure4 from '../assets/portfolio/brochure-sample-4.jpg';
import brochure5 from '../assets/portfolio/brochure-sample-5.jpg';
import brochure6 from '../assets/portfolio/brochure-sample-6.jpg';
import banner1 from '../assets/portfolio/banner-sample-1.jpg';
import banner2 from '../assets/portfolio/banner-sample-2.jpg';
import banner3 from '../assets/portfolio/banner-sample-3.jpg';
import banner4 from '../assets/portfolio/banner-sample-4.jpg';
import banner5 from '../assets/portfolio/banner-sample-5.jpg';
import banner6 from '../assets/portfolio/banner-sample-6.jpg';
import report1 from '../assets/portfolio/report-sample-1.jpg';
import report2 from '../assets/portfolio/report-sample-2.jpg';
import report3 from '../assets/portfolio/report-sample-3.jpg';
import report4 from '../assets/portfolio/report-sample-4.jpg';
import report5 from '../assets/portfolio/report-sample-5.jpg';
import report6 from '../assets/portfolio/report-sample-6.jpg';
import report7 from '../assets/portfolio/report-sample-7.jpg';
import report8 from '../assets/portfolio/report-sample-8.jpg';
import report9 from '../assets/portfolio/report-sample-9.jpg';
import report10 from '../assets/portfolio/report-sample-10.jpg';
import report11 from '../assets/portfolio/report-sample-11.jpg';
import report12 from '../assets/portfolio/report-sample-12.jpg';
import promo1 from '../assets/portfolio/promo-sample-1.jpg';
import promo2 from '../assets/portfolio/promo-sample-2.jpg';
import promo3 from '../assets/portfolio/promo-sample-3.jpg';
import promo4 from '../assets/portfolio/promo-sample-4.jpg';
import promo5 from '../assets/portfolio/promo-sample-5.jpg';
import promo6 from '../assets/portfolio/promo-sample-6.jpg';
import promo7 from '../assets/portfolio/promo-sample-7.jpg';
import promo8 from '../assets/portfolio/promo-sample-8.jpg';
import social0 from '../assets/portfolio/social-ganesh.jpg';
import social1 from '../assets/portfolio/social-diwali.jpg';
import social2 from '../assets/portfolio/social-holi.jpg';
import social3 from '../assets/portfolio/social-navratri.jpg';
import social4 from '../assets/portfolio/social-dussehra.jpg';
import social5 from '../assets/portfolio/social-janmashtami.jpg';
import social6 from '../assets/portfolio/social-rakhi.jpg';
import social7 from '../assets/portfolio/social-eid.jpg';
import social8 from '../assets/portfolio/social-christmas.jpg';
import social9 from '../assets/portfolio/social-newyear.jpg';
import social10 from '../assets/portfolio/social-bridal-offer.jpg';
import social11 from '../assets/portfolio/social-interior-promo.jpg';

function sample(id: string, title: string, category: string, image: string, tags: string[]): PortfolioItem {
  return { id, title, category, image, tags, client: 'Illustrative design concept',
    categoryLabel: category === 'seo' ? 'SEO & Growth Sample' : category === 'marketing' ? 'PPC Campaign Sample' : category === 'social' ? 'Social Media Sample' : category === 'brochure' ? 'Brochure Design Sample' : 'Banner Design Sample',
    results: category === 'seo' || category === 'marketing' ? 'Illustrative report • Sample data' : 'Original portfolio design concept',
    description: `${title}. A sample creative for portfolio presentation; brands, offers and figures are illustrative, not verified client outcomes.` };
}
export const CREATIVE_PORTFOLIO_ITEMS: PortfolioItem[] = [
  sample('brochure-sample-1', 'Leafora Botanical Skincare Trifold', 'brochure', brochure1, ['Brochure Design', 'Concept Sample']),
  sample('brochure-sample-2', 'Urban Nest Property Brochure', 'brochure', brochure2, ['Brochure Design', 'Concept Sample']),
  sample('brochure-sample-3', 'Vitalis Dental Services Brochure', 'brochure', brochure3, ['Brochure Design', 'Concept Sample']),
  sample('brochure-sample-4', 'Pixelforge Corporate Capabilities', 'brochure', brochure4, ['Brochure Design', 'Concept Sample']),
  sample('brochure-sample-5', 'Savora Cafe Menu Brochure', 'brochure', brochure5, ['Brochure Design', 'Concept Sample']),
  sample('brochure-sample-6', 'Axion Engineering Product Catalogue', 'brochure', brochure6, ['Brochure Design', 'Concept Sample']),
  sample('banners-sample-1', 'Peakfit Fitness Membership Banner', 'banners', banner1, ['Banner Design', 'Concept Sample']),
  sample('banners-sample-2', 'Savora Weekend Feast Banner', 'banners', banner2, ['Banner Design', 'Concept Sample']),
  sample('banners-sample-3', 'Urban Nest Property Launch Banner', 'banners', banner3, ['Banner Design', 'Concept Sample']),
  sample('banners-sample-4', 'Leafora Botanical Product Banner', 'banners', banner4, ['Banner Design', 'Concept Sample']),
  sample('banners-sample-5', 'Pixelforge Digital Services Banner', 'banners', banner5, ['Banner Design', 'Concept Sample']),
  sample('banners-sample-6', 'Cafe Mira Coffee Banner', 'banners', banner6, ['Banner Design', 'Concept Sample']),
  sample('seo-sample-1', 'Organic Traffic Growth Chart', 'seo', report1, ['SEO Design', 'Concept Sample']),
  sample('seo-sample-2', 'Keyword Position Distribution', 'seo', report2, ['SEO Design', 'Concept Sample']),
  sample('seo-sample-3', 'Local Search Visibility Heatmap', 'seo', report3, ['SEO Design', 'Concept Sample']),
  sample('seo-sample-4', 'Technical Site Health Audit', 'seo', report4, ['SEO Design', 'Concept Sample']),
  sample('seo-sample-5', 'Referring Domain Growth Chart', 'seo', report5, ['SEO Design', 'Concept Sample']),
  sample('seo-sample-6', 'Organic Conversion Funnel', 'seo', report6, ['SEO Design', 'Concept Sample']),
  sample('marketing-sample-1', 'Paid Search Performance Overview', 'marketing', report7, ['PPC Design', 'Concept Sample']),
  sample('marketing-sample-2', 'Meta Ads Reach & Leads Report', 'marketing', report8, ['PPC Design', 'Concept Sample']),
  sample('marketing-sample-3', 'Campaign ROAS Comparison', 'marketing', report9, ['PPC Design', 'Concept Sample']),
  sample('marketing-sample-4', 'Ad Creative A/B Test Results', 'marketing', report10, ['PPC Design', 'Concept Sample']),
  sample('marketing-sample-5', 'Audience Demographic Breakdown', 'marketing', report11, ['PPC Design', 'Concept Sample']),
  sample('marketing-sample-6', 'Budget & Cost Per Lead Report', 'marketing', report12, ['PPC Design', 'Concept Sample']),
  sample('social-new-ganesh', 'Ganesh Chaturthi Greeting', 'social', social0, ['Festival Wishing', 'Social Media']),
  sample('social-new-diwali', 'Diwali Festival Greeting', 'social', social1, ['Festival Wishing', 'Social Media']),
  sample('social-new-holi', 'Holi Festival Greeting', 'social', social2, ['Festival Wishing', 'Social Media']),
  sample('social-new-navratri', 'Navratri Greeting', 'social', social3, ['Festival Wishing', 'Social Media']),
  sample('social-new-dussehra', 'Dussehra Greeting', 'social', social4, ['Festival Wishing', 'Social Media']),
  sample('social-new-janmashtami', 'Janmashtami Greeting', 'social', social5, ['Festival Wishing', 'Social Media']),
  sample('social-new-rakhi', 'Raksha Bandhan Greeting', 'social', social6, ['Festival Wishing', 'Social Media']),
  sample('social-new-eid', 'Eid Mubarak Greeting', 'social', social7, ['Festival Wishing', 'Social Media']),
  sample('social-new-christmas', 'Christmas Greeting', 'social', social8, ['Festival Wishing', 'Social Media']),
  sample('social-new-newyear', 'New Year 2027 Greeting', 'social', social9, ['Festival Wishing', 'Social Media']),
  sample('social-new-bridal-offer', 'Bridal Bookings Promotion', 'social', social10, ['Business Promotion', 'Social Media']),
  sample('social-new-interior-promo', 'Dream Interiors Promotion', 'social', social11, ['Business Promotion', 'Social Media']),
  sample('social-promo-1', 'New Crystal Collection Promotion', 'social', promo1, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-2', 'Custom Packaging Promotion', 'social', promo2, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-3', 'Grow Your Business Online', 'social', promo3, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-4', 'New Website Launch Offer', 'social', promo4, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-5', 'Weekend Combo Offer', 'social', promo5, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-6', '2 & 3 BHK Bookings Open', 'social', promo6, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-7', 'New Gym Membership Offer', 'social', promo7, ['Business Promotion & Offer', 'Social Media']),
  sample('social-promo-8', 'Independence Day Greeting', 'social', promo8, ['Festival Wishing', 'Social Media']),
 ];
const REPLACED = new Set(['brochure', 'banners', 'social', 'seo', 'marketing']);
/** Run once when moving saved portfolios to the new storage version. */
export function replaceCreativePortfolio(items: PortfolioItem[]): PortfolioItem[] {
  const result: PortfolioItem[] = [];
  let inserted = false;
  for (const item of items) {
    if (REPLACED.has(item.category)) {
      if (!inserted) { result.push(...CREATIVE_PORTFOLIO_ITEMS); inserted = true; }
    } else result.push(item);
  }
  if (!inserted) result.push(...CREATIVE_PORTFOLIO_ITEMS);
  return result;
}
