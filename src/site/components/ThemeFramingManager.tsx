import React, { useEffect } from 'react';

/**
 * ThemeFramingManager
 * Ensures that EVERY box, card, image container, and video framing across the entire website
 * receives the purple framing border (2.5px solid #9333EA) by default,
 * and dynamically transforms into glowing Electric Cyan (#00F2FE) when the cursor hovers over it.
 */
export const ThemeFramingManager: React.FC = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyThemeFraming = () => {
      // 1. All Boxes, Cards, Panels, Modules, and Modal Dialogs
      const boxSelectors = [
        '.pricing-card',
        '.pricing-box',
        '.portfolio-card',
        '.portfolio-sample-card',
        '.blog-card',
        '[data-portfolio-card]',
        '[data-portfolio-sample]',
        '[data-pricing-card]',
        '[data-blog-card]',
        // Content cards across all pages & sections
        'main section div[class*="rounded-3xl"]',
        'main section div[class*="rounded-2xl"]',
        'main section button[class*="rounded-2xl"]',
        'main section div[class*="rounded-xl"]',
        'main section button[class*="rounded-xl"]',
        // Modals & Popups
        'div[role="dialog"]',
        'div[class*="fixed"] div[class*="rounded-3xl"]',
        'div[class*="fixed"] div[class*="rounded-2xl"]',
      ];

      // 2. All Images & Image Framing Containers (excluding nested card images)
      const imageSelectors = [
        'figure',
        'img.theme-frame-target',
      ];

      // 3. All Video Elements & Video Framing Wrappers
      const videoSelectors = [
        'video',
        'iframe',
        '[class*="HeroPresenterVideo"]',
        '.video-frame',
        'div:has(> video)',
        'div:has(> iframe)',
      ];

      const allSelectors = [...boxSelectors, ...imageSelectors, ...videoSelectors].join(', ');

      try {
        const elements = document.querySelectorAll(allSelectors);
        elements.forEach((el) => {
          // Exclude header navbar, navigation menus, input fields, labels, text tags, or tiny icon buttons
          if (
            el.closest('nav') ||
            el.closest('header') ||
            el.tagName === 'INPUT' ||
            el.tagName === 'TEXTAREA' ||
            el.tagName === 'LABEL' ||
            el.tagName === 'SPAN' ||
            el.tagName === 'P' ||
            el.classList.contains('no-theme-frame')
          ) {
            return;
          }

          if (!el.getAttribute('data-theme-frame')) {
            el.setAttribute('data-theme-frame', 'true');
          }
        });
      } catch (err) {
        // Fallback gracefully if any selector isn't supported
      }
    };

    // Run immediately
    applyThemeFraming();

    // Observe DOM modifications (tab changes, modal popups, dynamic loading)
    const observer = new MutationObserver(() => {
      applyThemeFraming();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
};
