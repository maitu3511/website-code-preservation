import { describe, expect, it } from 'vitest';
import { PORTFOLIO_ITEMS } from '../site/data';
import { BRANDING_PORTFOLIO_ITEMS, replaceBrandingGallery } from '../site/data/brandingPortfolio';

describe('Requested portfolio replacements', () => {
  it('has 12 distinct new logo images and no old logo entries', () => {
    const logos = PORTFOLIO_ITEMS.filter((item) => item.category === 'branding');
    expect(logos).toHaveLength(12);
    expect(new Set(logos.map((item) => item.image)).size).toBe(12);
    expect(logos.every((item) => item.id.startsWith('logo-sample-'))).toBe(true);
  });

  it('has 12 distinct new visiting-card images and no old card entries', () => {
    const cards = PORTFOLIO_ITEMS.filter((item) => item.category === 'visiting-card');
    expect(cards).toHaveLength(12);
    expect(new Set(cards.map((item) => item.image)).size).toBe(12);
    expect(cards.every((item) => item.id.startsWith('card-sample-'))).toBe(true);
  });

  it('replaces both saved categories while preserving other saved content', () => {
    const website = { ...PORTFOLIO_ITEMS[0], id: 'saved-web', title: 'Saved website edit', category: 'web' };
    const oldLogo = { ...BRANDING_PORTFOLIO_ITEMS[0], id: 'logo-occohomes' };
    const oldCard = { ...BRANDING_PORTFOLIO_ITEMS[12], id: 'card-occohomes' };
    const migrated = replaceBrandingGallery([website, oldLogo, oldCard]);
    expect(migrated).toHaveLength(25);
    expect(migrated[0]).toEqual(website);
    expect(migrated.some((item) => item.id === oldLogo.id || item.id === oldCard.id)).toBe(false);
    expect(replaceBrandingGallery(migrated)).toEqual(migrated);
  });
});