import { describe, expect, it } from 'vitest';
import { PORTFOLIO_ITEMS } from '../site/data';
import { CREATIVE_PORTFOLIO_ITEMS, replaceCreativePortfolio } from '../site/data/creativePortfolio';

describe('Requested creative gallery replacements', () => {
  for (const category of ['brochure', 'banners', 'seo', 'marketing']) {
    it(`contains six distinct ${category} samples`, () => {
      const items = PORTFOLIO_ITEMS.filter(item => item.category === category);
      expect(items).toHaveLength(6);
      expect(new Set(items.map(item => item.image)).size).toBe(6);
    });
  }
  it('completes the twenty festival and business social samples', () => {
    expect(PORTFOLIO_ITEMS.filter(item => item.category === 'social')).toHaveLength(20);
  });
  it('replaces targeted galleries without changing other saved categories', () => {
    const fixture = CREATIVE_PORTFOLIO_ITEMS[0];
    if (!fixture) throw new Error('Missing sample');
    const saved = { ...fixture, id: 'custom-website', category: 'web', title: 'User edited website' };
    const video = { ...fixture, id: 'custom-video', category: 'video' };
    const migrated = replaceCreativePortfolio([saved, { ...fixture, id: 'old-brochure' }, video]);
    expect(migrated[0]).toEqual(saved);
    expect(migrated.at(-1)).toEqual(video);
    expect(migrated.some(item => item.id === 'old-brochure')).toBe(false);
    expect(replaceCreativePortfolio(migrated)).toEqual(migrated);
  });
});