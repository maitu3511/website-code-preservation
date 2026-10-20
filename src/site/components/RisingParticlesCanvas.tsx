import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export interface RisingParticlesCanvasProps {
  className?: string;
  transparentBg?: boolean;
  density?: 'low' | 'normal' | 'high';
  fadeEdges?: 'white' | 'dark' | 'none';
  speedMultiplier?: number;
  isGlobal?: boolean;
  zIndex?: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  baseX: number;
  vx: number;
  vy: number; // Negative for upward drift
  speed: number;
  size: number;
  baseSize: number;
  colorType: 'golden' | 'purple' | 'blue' | 'light-purple' | 'light-blue';
  coreColor: string;
  glowColor: string;
  alpha: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  swayAmplitude: number;
  swaySpeed: number;
  swayPhase: number;
  shape: 'circle' | 'sparkle' | 'bokeh';
}

interface ClickSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  glowColor: string;
  alpha: number;
  life: number;
  maxLife: number;
}

const COLOR_PALETTES = [
  {
    type: 'golden' as const,
    core: '#E5A93B',
    glow: 'rgba(229, 169, 59, 0.45)',
  },
  {
    type: 'golden' as const,
    core: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.42)',
  },
  {
    type: 'purple' as const,
    core: '#8B2FE8',
    glow: 'rgba(139, 47, 232, 0.42)',
  },
  {
    type: 'purple' as const,
    core: '#9333EA',
    glow: 'rgba(147, 51, 234, 0.4)',
  },
  {
    type: 'blue' as const,
    core: '#2563EB',
    glow: 'rgba(37, 99, 235, 0.42)',
  },
  {
    type: 'blue' as const,
    core: '#1D4ED8',
    glow: 'rgba(29, 78, 216, 0.4)',
  },
  {
    type: 'light-purple' as const,
    core: '#C084FC',
    glow: 'rgba(192, 132, 252, 0.45)',
  },
  {
    type: 'light-purple' as const,
    core: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.42)',
  },
  {
    type: 'light-blue' as const,
    core: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.45)',
  },
  {
    type: 'light-blue' as const,
    core: '#60A5FA',
    glow: 'rgba(96, 165, 250, 0.42)',
  },
];

export const RisingParticlesCanvas: React.FC<RisingParticlesCanvasProps> = ({
  className = '',
  transparentBg = true,
  density = 'normal',
  fadeEdges = 'none',
  speedMultiplier = 1.0,
  isGlobal = false,
  zIndex,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    let mouseX = -1000;
    let mouseY = -1000;
    let targetMouseX = -1000;
    let targetMouseY = -1000;
    let isHovering = false;

    const particles: Particle[] = [];
    const clickSparks: ClickSpark[] = [];

    const createParticle = (id: number, initialY?: number): Particle => {
      const palette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
      const isMobile = width < 768;

      const randType = Math.random();
      let shape: Particle['shape'] = 'circle';
      let baseSize = Math.random() * 2 + 1.8; // 1.8 - 3.8px
      let baseAlpha = Math.random() * 0.35 + 0.6; // 0.6 - 0.95

      if (randType < 0.15) {
        // Star sparkle glint
        shape = 'sparkle';
        baseSize = Math.random() * 2.5 + 3.2;
        baseAlpha = 0.9;
      } else if (randType < 0.26) {
        // Soft ambient bokeh sphere
        shape = 'bokeh';
        baseSize = Math.random() * 4 + 5.5;
        baseAlpha = Math.random() * 0.2 + 0.28;
      }

      // Upward floating velocity (rising towards top)
      const baseSpeed = isMobile ? Math.random() * 0.55 + 0.3 : Math.random() * 0.75 + 0.4;
      const speed = baseSpeed * speedMultiplier;
      const x = Math.random() * width;
      const y = initialY !== undefined ? initialY : height + Math.random() * 30;

      return {
        id,
        x,
        y,
        baseX: x,
        vx: 0,
        vy: -speed,
        speed,
        size: baseSize,
        baseSize,
        colorType: palette.type,
        coreColor: palette.core,
        glowColor: palette.glow,
        alpha: baseAlpha,
        baseAlpha,
        twinkleSpeed: Math.random() * 0.04 + 0.02,
        twinklePhase: Math.random() * Math.PI * 2,
        swayAmplitude: Math.random() * 16 + 6,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayPhase: Math.random() * Math.PI * 2,
        shape,
      };
    };

    const initParticles = () => {
      particles.length = 0;
      const area = width * height;
      let count = 45;

      if (isGlobal) {
        if (density === 'low') {
          count = Math.max(35, Math.min(65, Math.floor(area / 30000)));
        } else if (density === 'high') {
          count = Math.max(70, Math.min(130, Math.floor(area / 15000)));
        } else {
          count = Math.max(50, Math.min(95, Math.floor(area / 20000)));
        }
      } else {
        if (density === 'low') {
          count = Math.max(12, Math.min(30, Math.floor(area / 22000)));
        } else if (density === 'high') {
          count = Math.max(35, Math.min(80, Math.floor(area / 9000)));
        } else {
          count = Math.max(22, Math.min(55, Math.floor(area / 14000)));
        }
      }

      for (let i = 0; i < count; i++) {
        const initialY = Math.random() * height;
        particles.push(createParticle(i, initialY));
      }
    };

    const handleResize = () => {
      if (!container || !canvas) return;
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
      initParticles();
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      if (isGlobal) {
        targetMouseX = clientX;
        targetMouseY = clientY;
        isHovering = true;
        return;
      }

      const rect = container.getBoundingClientRect();

      // Check if pointer is reasonably near this container
      if (
        clientX >= rect.left - 100 &&
        clientX <= rect.right + 100 &&
        clientY >= rect.top - 100 &&
        clientY <= rect.bottom + 100
      ) {
        targetMouseX = clientX - rect.left;
        targetMouseY = clientY - rect.top;
        isHovering = true;
      } else {
        isHovering = false;
      }
    };

    const handlePointerLeave = () => {
      targetMouseX = -1000;
      targetMouseY = -1000;
      isHovering = false;
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const rect = container.getBoundingClientRect();
      let clientX = 0;
      let clientY = 0;

      if ('touches' in e && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else if ('clientX' in e) {
        clientX = e.clientX;
        clientY = e.clientY;
      }

      // Only trigger click sparks if click is inside container
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        const clickX = clientX - rect.left;
        const clickY = clientY - rect.top;

        const sparkCount = 16;
        for (let s = 0; s < sparkCount; s++) {
          const palette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
          const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
          const speed = Math.random() * 3.5 + 1.8;

          clickSparks.push({
            x: clickX,
            y: clickY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.2,
            size: Math.random() * 2.2 + 1.8,
            color: palette.core,
            glowColor: palette.glow,
            alpha: 1,
            life: 0,
            maxLife: Math.random() * 30 + 20,
          });
        }
      }
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('click', handlePointerDown, { passive: true });

    // Smart exclusion zones: Images & Content are protected so particles never float over them
    interface ExclusionRect {
      left: number;
      right: number;
      top: number;
      bottom: number;
    }
    let exclusionRects: ExclusionRect[] = [];
    let lastRectUpdate = 0;

    const updateExclusionRects = () => {
      if (!isGlobal) {
        exclusionRects = [];
        return;
      }
      const now = performance.now();
      if (now - lastRectUpdate < 100) return;
      lastRectUpdate = now;

      const vpW = window.innerWidth;
      const vpH = window.innerHeight;
      const rects: ExclusionRect[] = [];

      // 0. Complete Full-Width Exclusion for Footer and All Hero Sections across all pages
      // User request: "website ke background me jo animation add kiya vo footer and sare pages ke hero section ke background me nahi aana chahiye"

      // A. Footer exclusion - completely block particles from the entire footer zone
      const footers = document.querySelectorAll<HTMLElement>(
        'footer, [role="contentinfo"], #footer, #site-footer, .site-footer, [data-no-particles="footer"]'
      );
      footers.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.top <= vpH + 100 && r.bottom >= -50) {
          rects.push({
            left: -200,
            right: vpW + 200,
            top: r.top - 25,
            bottom: Math.max(vpH + 200, r.bottom + 150),
          });
        }
      });

      // B. All Page Hero sections exclusion - completely block particles from top hero/banner areas
      const heroSections = document.querySelectorAll<HTMLElement>(
        '[data-hero-section="true"], .page-hero-section, #home, [data-no-particles="hero"]'
      );
      heroSections.forEach((el) => {
        if (el.tagName === 'FOOTER' || el.id === 'site-footer') return;
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.top <= vpH + 50 && r.bottom >= -50) {
          rects.push({
            left: -200,
            right: vpW + 200,
            top: r.top <= 260 ? -120 : r.top - 25, // Cover entire top navbar down through the hero bottom
            bottom: r.bottom + 25,
          });
        }
      });

      // C. Dynamic Page Hero Fallback: Protect the first section/header inside #main-content
      const mainEl = document.getElementById('main-content');
      if (mainEl) {
        const firstSection = mainEl.querySelector<HTMLElement>('section, header, [role="region"], .page-hero-section');
        if (firstSection && firstSection.tagName !== 'FOOTER' && firstSection.id !== 'site-footer') {
          const r = firstSection.getBoundingClientRect();
          // If this section is located at the top hero zone (starts within top 350px)
          if (r.height > 0 && r.top <= 350 && r.bottom >= 0) {
            rects.push({
              left: -200,
              right: vpW + 200,
              top: -120,
              bottom: r.bottom + 25,
            });
          }
        }
      }

      // D. Team Member Cards, Details Text & Images (Keep animation in surrounding space, exclude only the card faces, text details, and images)
      // User request: "totaly remove nahi karna tha animation aaspasshona chahiye sirf details and image par na ho esa karo"
      const protectedTeamElements = document.querySelectorAll<HTMLElement>(
        '[data-team-card="true"], .team-card, [data-team-box="true"], [data-team-details="true"], [data-team-image="true"], [data-founder-card="true"], [data-founder-box="true"], .founder-spotlight-card, [data-founder-spotlight="true"], #founder-spotlight'
      );
      protectedTeamElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          // Precise tight bounding box protecting only the card face, details text and image
          rects.push({
            left: r.left - 6,
            right: r.right + 6,
            top: r.top - 6,
            bottom: r.bottom + 6,
          });
        }
      });

      // E. Service Cards, Service Details & Service Images across all service pages
      // User request: "service page me jo services di he usme images and details he usme website ke background me jo animation he vo ja raha he vo na jaye esa karo par animation remove nahi hona chahiye details and image ke aas pas se animation jaye esa karo or sab service vale page me bhi ye ho raha ho ho to same isi tarah karna"
      const protectedServiceElements = document.querySelectorAll<HTMLElement>(
        '[data-service-card="true"], .service-card, [data-service-image="true"], [data-service-details="true"], [data-service-box="true"], .service-image-box, .service-details-box, [data-subservice-card="true"]'
      );
      protectedServiceElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          // Precise tight bounding box protecting only the image and details text
          // Animation stays fully active in the surrounding space (aas-paas), margins, and gaps!
          rects.push({
            left: r.left - 2,
            right: r.right + 2,
            top: r.top - 2,
            bottom: r.bottom + 2,
          });
        }
      });

      // F. Portfolio Samples & Sample Cards
      // User request: "protfolio page me jo website ke background me animation add kiya he vo me sample pe na dikhe esa karo aaspas chalega"
      const protectedPortfolioElements = document.querySelectorAll<HTMLElement>(
        '[data-portfolio-card="true"], [data-portfolio-sample="true"], .portfolio-card, .portfolio-sample-card'
      );
      protectedPortfolioElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          // Precise tight bounding box protecting only the sample card itself
          // Animation flows seamlessly in the surrounding space (aas-paas), margins, and gaps!
          rects.push({
            left: r.left - 2,
            right: r.right + 2,
            top: r.top - 2,
            bottom: r.bottom + 2,
          });
        }
      });

      // G. Pricing Boxes, Cards & Details
      // User request: "pricing page me jo website ke background me animation add kiya he vo me pricing box and uski detail pe na dikhe esa karo aas pass chalega"
      const protectedPricingElements = document.querySelectorAll<HTMLElement>(
        '[data-pricing-box="true"], [data-pricing-card="true"], [data-pricing-detail="true"], .pricing-card, .pricing-box, .pricing-detail-card'
      );
      protectedPricingElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          // Precise tight bounding box protecting only the pricing box and its details
          // Animation stays fully active in the surrounding space (aas-paas)
          rects.push({
            left: r.left - 2,
            right: r.right + 2,
            top: r.top - 2,
            bottom: r.bottom + 2,
          });
        }
      });

      // H. Contact Form & Details
      // User request: "contact page me jo form he usme website ke background me jo animation add kiya he vo ja raha he to vo na jaye esa karo aas pass chalega animation"
      const protectedContactElements = document.querySelectorAll<HTMLElement>(
        '[data-contact-form="true"], [data-contact-details="true"], .contact-form-container, .contact-details-box, .contact-form-box, form'
      );
      protectedContactElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          // Precise tight bounding box protecting only the form and direct details
          // Animation flows seamlessly in the surrounding space (aas-paas)
          rects.push({
            left: r.left - 2,
            right: r.right + 2,
            top: r.top - 2,
            bottom: r.bottom + 2,
          });
        }
      });

      // I. Blog Cards, Spotlight Articles & Reading Modals
      const protectedBlogElements = document.querySelectorAll<HTMLElement>(
        '[data-blog-card="true"], [data-blog-modal="true"], .blog-card, .blog-article-box'
      );
      protectedBlogElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          // Precise tight bounding box protecting only the blog card face and modal
          // Animation stays fully active in the surrounding space (aas-paas)
          rects.push({
            left: r.left - 2,
            right: r.right + 2,
            top: r.top - 2,
            bottom: r.bottom + 2,
          });
        }
      });

      // 1. All images, avatars, picture elements, SVGs, and media
      const mediaElements = document.querySelectorAll<HTMLElement>(
        'img, video, picture, [role="img"], figure, .founder-avatar'
      );
      mediaElements.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          rects.push({
            left: r.left - 6,
            right: r.right + 6,
            top: r.top - 6,
            bottom: r.bottom + 6,
          });
        }
      });

      // 2. All text blocks, cards, headlines, paragraphs, form controls, buttons, and badges
      const contentElements = document.querySelectorAll<HTMLElement>(
        'h1, h2, h3, h4, p, [role="article"], article, [role="dialog"], form, input, textarea, select, button, a[class*="rounded"], [class*="rounded-2xl"], [class*="rounded-3xl"], [data-content-box], .content-box, .prose'
      );
      contentElements.forEach((el) => {
        if (
          el.tagName === 'SECTION' ||
          el.tagName === 'MAIN' ||
          el.tagName === 'BODY' ||
          el.id === 'root' ||
          el.id === 'main-content'
        ) {
          return;
        }
        const r = el.getBoundingClientRect();
        if (
          r.width > 0 &&
          r.height > 0 &&
          r.width < vpW * 0.98 &&
          r.height < vpH * 0.95 &&
          r.bottom >= -20 &&
          r.top <= vpH + 20 &&
          r.right >= -20 &&
          r.left <= vpW + 20
        ) {
          rects.push({
            left: r.left - 5,
            right: r.right + 5,
            top: r.top - 5,
            bottom: r.bottom + 5,
          });
        }
      });

      exclusionRects = rects;
    };

    const handleScrollOrResize = () => {
      if (isGlobal) updateExclusionRects();
    };
    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    updateExclusionRects();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    let mutationObserver: MutationObserver | null = null;
    if (isGlobal && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => {
        updateExclusionRects();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    let time = 0;

    const render = () => {
      time += prefersReducedMotion ? 0.008 : 0.02;

      // Periodic check for DOM updates/animations
      if (isGlobal && Math.floor(time * 60) % 15 === 0) {
        updateExclusionRects();
      }

      // Smooth mouse follow
      if (isHovering) {
        mouseX += (targetMouseX - mouseX) * 0.15;
        mouseY += (targetMouseY - mouseY) * 0.15;
      } else {
        mouseX += (-1000 - mouseX) * 0.15;
        mouseY += (-1000 - mouseY) * 0.15;
      }

      ctx.clearRect(0, 0, width, height);

      if (!transparentBg) {
        const bg = ctx.createLinearGradient(0, 0, 0, height);
        bg.addColorStop(0, '#FFFFFF');
        bg.addColorStop(0.5, '#FCFCFE');
        bg.addColorStop(1, '#FAFAFD');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, width, height);
      }

      // Render & update click sparks
      for (let s = clickSparks.length - 1; s >= 0; s--) {
        const spark = clickSparks[s];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vy -= 0.07;
        spark.vx *= 0.96;
        spark.life++;

        const progress = spark.life / spark.maxLife;
        spark.alpha = 1 - progress;

        if (progress >= 1) {
          clickSparks.splice(s, 1);
          continue;
        }

        // Never draw spark on top of content or images
        let sparkFade = 1.0;
        if (isGlobal && exclusionRects.length > 0) {
          for (let i = 0; i < exclusionRects.length; i++) {
            const rect = exclusionRects[i];
            if (spark.x >= rect.left && spark.x <= rect.right && spark.y >= rect.top && spark.y <= rect.bottom) {
              sparkFade = 0;
              break;
            }
          }
        }
        if (sparkFade <= 0.05) {
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(spark.x, spark.y, spark.size * (1 - progress * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = spark.color;
        ctx.globalAlpha = spark.alpha * sparkFade;
        ctx.shadowColor = spark.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      // Update & render rising particles
      particles.forEach((p) => {
        p.y += p.vy;

        p.swayPhase += p.swaySpeed;
        p.x = p.baseX + Math.sin(p.swayPhase) * p.swayAmplitude;

        p.twinklePhase += p.twinkleSpeed;
        const twinkle = Math.sin(p.twinklePhase) * 0.25 + 0.75;

        // Check if particle is inside or very close to any image or content rect
        let contentFade = 1.0;
        if (isGlobal && exclusionRects.length > 0) {
          for (let i = 0; i < exclusionRects.length; i++) {
            const rect = exclusionRects[i];
            if (p.x >= rect.left && p.x <= rect.right && p.y >= rect.top && p.y <= rect.bottom) {
              contentFade = 0;
              break;
            }
            // Smooth proximity dissolve (10px margin)
            const dx = Math.max(0, rect.left - p.x, p.x - rect.right);
            const dy = Math.max(0, rect.top - p.y, p.y - rect.bottom);
            const dist = Math.hypot(dx, dy);
            if (dist < 10) {
              contentFade = Math.min(contentFade, dist / 10);
            }
          }
        }

        // Particle is inside/behind content or image - skip rendering completely so it never overlaps
        if (contentFade <= 0.05) {
          return;
        }

        const currentAlpha = p.baseAlpha * twinkle * contentFade;

        if (isHovering) {
          const dx = p.x - mouseX;
          const dy = p.y - mouseY;
          const dist = Math.hypot(dx, dy);
          const influenceRadius = 110;

          if (dist < influenceRadius && dist > 0) {
            const factor = 1 - dist / influenceRadius;
            p.x += (dx / dist) * factor * 2.2;
            p.y -= factor * 2.0;
          }
        }

        if (p.y < -25) {
          p.y = height + Math.random() * 25;
          p.baseX = Math.random() * width;
          p.x = p.baseX;
          const palette = COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
          p.colorType = palette.type;
          p.coreColor = palette.core;
          p.glowColor = palette.glow;
        }

        ctx.save();

        if (p.shape === 'sparkle') {
          const s = p.size * (twinkle * 0.3 + 0.85);
          ctx.translate(p.x, p.y);
          ctx.rotate(time * 0.5 + p.id);

          ctx.beginPath();
          ctx.moveTo(0, -s * 1.5);
          ctx.quadraticCurveTo(0, 0, s * 1.5, 0);
          ctx.quadraticCurveTo(0, 0, 0, s * 1.5);
          ctx.quadraticCurveTo(0, 0, -s * 1.5, 0);
          ctx.quadraticCurveTo(0, 0, 0, -s * 1.5);
          ctx.closePath();

          ctx.fillStyle = p.coreColor;
          ctx.globalAlpha = currentAlpha;
          ctx.shadowColor = p.coreColor;
          ctx.shadowBlur = 10;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(0, 0, s * 0.35, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.globalAlpha = 0.95;
          ctx.fill();
        } else if (p.shape === 'bokeh') {
          const haloGrad = ctx.createRadialGradient(
            p.x,
            p.y,
            p.size * 0.2,
            p.x,
            p.y,
            p.size
          );
          haloGrad.addColorStop(0, p.coreColor);
          haloGrad.addColorStop(0.5, p.glowColor);
          haloGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = haloGrad;
          ctx.globalAlpha = currentAlpha * 0.7;
          ctx.fill();
        } else {
          const haloRadius = p.size * 3.0;
          const haloGrad = ctx.createRadialGradient(
            p.x,
            p.y,
            p.size * 0.3,
            p.x,
            p.y,
            haloRadius
          );
          haloGrad.addColorStop(0, p.glowColor);
          haloGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.beginPath();
          ctx.arc(p.x, p.y, haloRadius, 0, Math.PI * 2);
          ctx.fillStyle = haloGrad;
          ctx.globalAlpha = currentAlpha * 0.85;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.coreColor;
          ctx.globalAlpha = currentAlpha;
          ctx.shadowColor = p.coreColor;
          ctx.shadowBlur = 6;
          ctx.fill();

          if (p.size >= 2.8) {
            ctx.beginPath();
            ctx.arc(p.x - p.size * 0.28, p.y - p.size * 0.28, p.size * 0.26, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.globalAlpha = 0.9;
            ctx.fill();
          }
        }

        ctx.restore();
      });

      if (isHovering) {
        ctx.save();
        const cursorGrad = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 32);
        cursorGrad.addColorStop(0, 'rgba(168, 85, 247, 0.2)');
        cursorGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.1)');
        cursorGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 32, 0, Math.PI * 2);
        ctx.fillStyle = cursorGrad;
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      mutationObserver?.disconnect();
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('click', handlePointerDown);
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [prefersReducedMotion, transparentBg, density, speedMultiplier, isGlobal]);

  return (
    <div
      ref={containerRef}
      className={`${isGlobal ? 'fixed inset-0 pointer-events-none' : 'absolute inset-0 pointer-events-none'} overflow-hidden ${className ?? ''}`}
      style={{ zIndex: zIndex ?? (isGlobal ? 15 : 0) }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none" />
      {!isGlobal && fadeEdges === 'white' && (
        <>
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/40 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none" />
        </>
      )}
      {!isGlobal && fadeEdges === 'dark' && (
        <>
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/50 to-transparent pointer-events-none" />
        </>
      )}
    </div>
  );
};
