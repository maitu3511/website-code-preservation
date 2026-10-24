import type { PortfolioItem } from '../types';

export const DEFAULT_PORTFOLIO_CATEGORY = 'web';
export const PORTFOLIO_CATEGORIES = [
  { id: 'web', label: 'Client Websites' },
  { id: 'branding', label: 'Logo Designs' },
  { id: 'visiting-card', label: 'Visiting Cards' },
  { id: 'brochure', label: 'Brochures' },
  { id: 'banners', label: 'Banners' },
  { id: 'social', label: 'Social Media Posts' },
  { id: 'video', label: 'Videos' },
  { id: 'seo', label: 'SEO & Growth' },
  { id: 'marketing', label: 'PPC & Ad Campaigns' },
];

export function getPortfolioCategoryItems(items: PortfolioItem[], category: string) {
  return items.filter((item) => item.category === category && category !== 'all');
}