import { describe, expect, it } from 'vitest';
import { PORTFOLIO_ITEMS } from '../site/data';
import { ADVAY_PORTFOLIO_ITEM, addAdvayToSavedPortfolio } from '../site/data/advayPortfolio';
import { DEFAULT_PORTFOLIO_CATEGORY, PORTFOLIO_CATEGORIES, getPortfolioCategoryItems } from '../site/data/portfolioCategories';

describe('Category-only portfolio and Advay Engineers', () => {
  it('offers only individual categories and starts with client websites', () => {
    expect(PORTFOLIO_CATEGORIES.map((category) => category.id)).not.toContain('all');
    expect(DEFAULT_PORTFOLIO_CATEGORY).toBe('web');
    const websites = getPortfolioCategoryItems(PORTFOLIO_ITEMS, DEFAULT_PORTFOLIO_CATEGORY);
    expect(websites).toHaveLength(7);
    expect(websites.every((item) => item.category === 'web')).toBe(true);
    expect(getPortfolioCategoryItems(PORTFOLIO_ITEMS, 'all')).toEqual([]);
    expect(getPortfolioCategoryItems(PORTFOLIO_ITEMS, 'branding')).toHaveLength(12);
  });

  it('adds the correct live website and homepage photo', () => {
    expect(PORTFOLIO_ITEMS.find((item) => item.id === 'web-advayengineers')).toEqual(ADVAY_PORTFOLIO_ITEM);
    expect(ADVAY_PORTFOLIO_ITEM.liveUrl).toBe('https://www.advayengineers.com');
    expect(ADVAY_PORTFOLIO_ITEM.image).toMatch(/site-advayengineers\.jpg$/);
  });

  it('preserves saved content and adds Advay only once', () => {
    const website = PORTFOLIO_ITEMS.find((item) => item.category === 'web');
    if (!website) throw new Error('Missing website fixture');
    const saved = { ...website, title: 'Saved website edit' };
    const migrated = addAdvayToSavedPortfolio([saved]);
    expect(migrated).toEqual([saved, ADVAY_PORTFOLIO_ITEM]);
    expect(addAdvayToSavedPortfolio(migrated)).toEqual(migrated);
  });
});