import type { PortfolioItem } from '../types';
import homepage from '../assets/portfolio/site-advayengineers.jpg.asset.json';

export const ADVAY_PORTFOLIO_ITEM: PortfolioItem = {
  id: 'web-advayengineers',
  title: 'Advay Engineers - Precision Moulds & Manufacturing',
  client: 'Advay Engineers',
  category: 'web',
  categoryLabel: 'Live Client Website',
  image: homepage.url,
  liveUrl: 'https://www.advayengineers.com',
  tags: ['Engineering', 'Injection Moulds', 'OEM Manufacturing'],
  results: 'Live Engineering & Manufacturing Website',
  description: 'Advay Engineers website showcasing precision injection moulds, engineering plastic components, product development and OEM manufacturing capabilities.',
};

// One-time addition to older saved portfolios; leave unrelated edits untouched.
export function addAdvayToSavedPortfolio(items: PortfolioItem[]): PortfolioItem[] {
  if (items.some((item) => item.id === ADVAY_PORTFOLIO_ITEM.id || item.liveUrl?.replace(/\/$/, '') === ADVAY_PORTFOLIO_ITEM.liveUrl)) return items;
  const lastWebIndex = items.reduce((last, item, index) => item.category === 'web' ? index : last, -1);
  const index = lastWebIndex + 1;
  return [...items.slice(0, index), ADVAY_PORTFOLIO_ITEM, ...items.slice(index)];
}