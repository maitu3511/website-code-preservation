import { SubServiceItem } from '../types';
import { SERVICE_RATE_CARD } from './rateCardData';

export interface DetailedSubService extends SubServiceItem {
  id: string;
  name: string;
  parentServiceId: string;
  parentServiceName: string;
  image: string;
  imageAlt: string;
  shortDesc: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  timeline: string;
  keyHighlights: string[];
  popular?: boolean;
}

export const DETAILED_SUB_SERVICES: Record<string, DetailedSubService[]> = {
  'web-development': [
    {
      id: 'landing-page-development',
      parentServiceId: 'web-development',
      parentServiceName: 'Web Development',
      name: 'Landing Page Development',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'High converting landing page wireframe and analytics',
      shortDesc: 'Single-page high-converting sales funnels designed for maximum lead capture and lightning load speeds.',
      description: 'We build ultra-fast, conversion-focused landing pages engineered specifically for paid ad traffic, product launches, and high-ticket service bookings. Built with modern React and Tailwind CSS, each page delivers sub-second load times and seamless lead routing.',
      deliverables: [
        'Custom Responsive React / Next.js Architecture',
        'Direct WhatsApp & Email Lead Capture Form Routing',
        'Sub-second Core Web Vitals Optimization (<1.2s)',
        'Integrated Pixel, GA4 & UTM Tracking Tags',
        'Engaging Hero Section with High-Impact CTA'
      ],
      techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
      timeline: '5-7 Business Days',
      keyHighlights: ['+45% Conversion Lift', 'Mobile-First Fluid UX', 'A/B Test Ready'],
      popular: true
    },
    {
      id: 'business-website',
      parentServiceId: 'web-development',
      parentServiceName: 'Web Development',
      name: 'Business Website',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Corporate architecture and executive business headquarters',
      shortDesc: 'Complete corporate multi-page websites showcasing company services, trust proof, and brand authority.',
      description: 'Elevate your enterprise presence with a sleek, trustworthy corporate website. Features dedicated pages for services, case studies, team profiles, and lead booking, crafted with meticulous typography and responsive precision.',
      deliverables: [
        'Multi-Page Structured Architecture (Home, About, Services, Case Studies, Contact)',
        'Headless CMS or Easy Content Editor Integration',
        'SEO-Optimized Metadata and Structured Schema Markup',
        'Interactive Team and Client Testimonial Showcases',
        'SSL Security and Cloudflare CDN Configuration'
      ],
      techStack: ['React', 'Tailwind CSS', 'Node.js', 'Sanity/Strapi', 'Netlify'],
      timeline: '10-14 Business Days',
      keyHighlights: ['100% Mobile Responsive', 'Search Engine Ready', 'High Brand Trust'],
      popular: true
    },
    {
      id: 'ecommerce-website',
      parentServiceId: 'web-development',
      parentServiceName: 'Web Development',
      name: 'E-commerce Website',
      image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Modern e-commerce retail store and checkout interface',
      shortDesc: 'High-velocity online storefronts with seamless product catalogs, 1-click checkout, and payment gateways.',
      description: 'Turn visitors into loyal buyers with a custom e-commerce solution. We build fast, mobile-first retail experiences with intuitive product filtering, secure UPI/card payment gateways, automated invoice generation, and abandoned cart alerts.',
      deliverables: [
        'Dynamic Product Catalog with Variants & Instant Search',
        '1-Click Checkout & Multi-Gateway Integration (Razorpay, Stripe, UPI)',
        'Automated Order Tracking & Customer Account Portals',
        'Inventory Sync & Abandoned Cart Recovery Sequences',
        'Full E-Commerce GA4 Funnel Telemetry Setup'
      ],
      techStack: ['Shopify Liquid', 'WooCommerce', 'React', 'Node.js', 'Razorpay/Stripe'],
      timeline: '14-21 Business Days',
      keyHighlights: ['3.8% Avg Conversion', 'Automated Notifications', 'Zero Friction Checkout'],
      popular: true
    },
    {
      id: 'custom-web-application',
      parentServiceId: 'web-development',
      parentServiceName: 'Web Development',
      name: 'Custom Web Application & Portal',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'SaaS dashboard and complex enterprise web application interface',
      shortDesc: 'Bespoke web apps, client portals, SaaS dashboards, and workflow automation tools.',
      description: 'Transform complex business logic into an intuitive, scalable web application. We architect full-stack solutions with role-based authentication, real-time database synchronizations, third-party API integrations, and intuitive dashboards.',
      deliverables: [
        'Secure Role-Based Authentication & User Permissions',
        'Custom Admin Dashboard with Real-Time Data Tables',
        'RESTful / GraphQL API Endpoints & Webhook Handlers',
        'Cloud Database Modeling (PostgreSQL / MongoDB / Supabase)',
        'Comprehensive Automated Unit & Integration Tests'
      ],
      techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind'],
      timeline: '3-6 Weeks',
      keyHighlights: ['99.9% Cloud Uptime', 'Role-Based Access', 'Enterprise Scalability']
    },
    {
      id: 'website-redesign',
      parentServiceId: 'web-development',
      parentServiceName: 'Web Development',
      name: 'Website Redesign & Modernization',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Website redesign and visual overhaul concept',
      shortDesc: 'Transform outdated, slow websites into modern, lightning-fast conversion engines.',
      description: 'Upgrade your aging website into a cutting-edge digital asset without losing your existing SEO rankings. We overhaul visual aesthetics, optimize performance scores to 95+, and implement modern UX patterns.',
      deliverables: [
        'Complete UI/UX Visual Revamp and Brand Alignment',
        '301 SEO Redirect Strategy & Rank Preservation Audit',
        'Core Web Vitals Optimization to 90+ Lighthouse Score',
        'Clean Re-Engineering in Modern Lightweight Code',
        'Cross-Browser & Cross-Device Compatibility Verification'
      ],
      techStack: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'Google Lighthouse'],
      timeline: '8-12 Business Days',
      keyHighlights: ['Preserves SEO Rankings', 'Sub-second Load Speeds', 'Modern Visual Feel']
    },
    {
      id: 'speed-optimization',
      parentServiceId: 'web-development',
      parentServiceName: 'Web Development',
      name: 'Website Speed & Core Web Vitals',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Speedometer and performance speed metrics',
      shortDesc: 'Turbocharge page speed, compress assets, and achieve 90+ Google PageSpeed scores.',
      description: 'Slow websites bleed revenue and organic rankings. Our speed specialists analyze render-blocking scripts, optimize caching, compress heavy images to modern WebP/AVIF formats, and eliminate layout shifts (CLS).',
      deliverables: [
        'Google PageSpeed & Lighthouse Score Audit Report',
        'Image Compression, Next-Gen Formatting & Lazy Loading',
        'CSS / JS Code Minification & Critical CSS Inlining',
        'Server Caching & CDN Edge Network Implementation',
        'Database Query Optimization & TTFB Reduction'
      ],
      techStack: ['Cloudflare CDN', 'WebP/AVIF Tools', 'Webpack/Vite Optimizers', 'Lighthouse'],
      timeline: '3-5 Business Days',
      keyHighlights: ['<1.2s Load Speeds', '90+ Lighthouse Score', 'Lower Bounce Rate']
    }
  ],

  'ui-ux-design': [
    {
      id: 'website-ui-ux',
      parentServiceId: 'ui-ux-design',
      parentServiceName: 'UI/UX Design',
      name: 'Website UI/UX Design',
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'UI UX designer crafting Figma wireframes and prototypes',
      shortDesc: 'Research-backed web page layouts and interactive Figma wireframes crafted for maximum conversion.',
      description: 'We design stunning, conversion-optimized web interfaces. Based on user psychology and behavioral analytics, we create low-fidelity wireframes, interactive high-fidelity prototypes, and design systems in Figma ready for seamless developer handoff.',
      deliverables: [
        'In-Depth Competitor & User Journey Research',
        'Low-Fidelity Structure Wireframes & Content Flow',
        'High-Fidelity Interactive Clickable Figma Prototypes',
        'Full Responsive Breakpoints (Desktop, Tablet, Mobile)',
        'Design Asset Export Package & Handoff Specs'
      ],
      techStack: ['Figma', 'FigJam', 'Adobe XD', 'Miro', 'Hotjar Analytics'],
      timeline: '7-12 Business Days',
      keyHighlights: ['Clickable Figma Prototypes', 'Mathematical Grid Systems', 'Conversion-Optimized'],
      popular: true
    },
    {
      id: 'mobile-app-ui-ux',
      parentServiceId: 'ui-ux-design',
      parentServiceName: 'UI/UX Design',
      name: 'Mobile App UI/UX Design',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Smartphones showing mobile app UI and touch interactions',
      shortDesc: 'Intuitive iOS & Android mobile interfaces with fluid micro-interactions and native guidelines.',
      description: 'Craft mobile experiences users love opening every day. We design following Apple Human Interface Guidelines and Google Material Design 3, creating seamless onboarding screens, checkout flows, and gesture-friendly interactions.',
      deliverables: [
        'iOS & Android Native Guideline Compliant Screens',
        'User Onboarding & Authentication Flow UX',
        'Clickable Touch Prototypes for Mobile Testing',
        'Micro-Interactions & Animation Specs',
        'Component Library with Color & Typography Tokens'
      ],
      techStack: ['Figma', 'Principle', 'Material Design 3', 'Apple HIG'],
      timeline: '10-15 Business Days',
      keyHighlights: ['Native Touch Ergonomics', '44px+ Touch Targets', 'Seamless Onboarding'],
      popular: true
    },
    {
      id: 'saas-dashboard-ui-ux',
      parentServiceId: 'ui-ux-design',
      parentServiceName: 'UI/UX Design',
      name: 'SaaS & Dashboard UI/UX',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'SaaS dashboard data visualization and clean tables',
      shortDesc: 'Complex data tables, analytics dashboards, and productivity tool workflows made clean and effortless.',
      description: 'Turn complicated data into clear, actionable dashboards. We design information architecture for B2B SaaS platforms, enterprise portals, and CRM tools that enable users to accomplish tasks faster with zero cognitive overload.',
      deliverables: [
        'Information Architecture & Data Hierarchy Mapping',
        'Interactive Data Tables with Filters, Sorting & Pagination',
        'Clean Chart & Telemetry Visualization Layouts',
        'Modal Dialogs, Slide-Over Drawers & Settings Panels',
        'Light and Dark Theme Color Token Specifications'
      ],
      techStack: ['Figma', 'Tailwind Tokens', 'Chart.js Guidelines', 'Lucide Icons'],
      timeline: '12-18 Business Days',
      keyHighlights: ['Zero Cognitive Friction', 'Dense Data Scalability', 'Dark & Light Mode']
    },
    {
      id: 'design-system-creation',
      parentServiceId: 'ui-ux-design',
      parentServiceName: 'UI/UX Design',
      name: 'Design System & Component Library',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Design system components, buttons, and design tokens',
      shortDesc: 'Scalable atomic design systems in Figma with standardized buttons, forms, typography, and colors.',
      description: 'Build your digital products 3x faster with a unified design system. We construct reusable Figma component libraries with auto-layout, interactive variants, design tokens, and documentation for designers and developers alike.',
      deliverables: [
        'Atomic Component Library (Buttons, Inputs, Modals, Cards)',
        'Standardized Typography Scale & Color Palette Tokens',
        'Auto-Layout & Interactive Variants in Figma',
        'Accessibility (WCAG 2.1 AA) Contrast Audit',
        'Developer Implementation Guide & CSS Token Mapping'
      ],
      techStack: ['Figma Variants', 'Design Tokens', 'Tailwind Harmony', 'Storybook Specs'],
      timeline: '10-14 Business Days',
      keyHighlights: ['3x Faster Dev Sprints', 'Consistent Brand DNA', 'WCAG AA Compliant']
    }
  ],

  'graphic-design': [
    {
      id: 'logo-brand-identity',
      parentServiceId: 'graphic-design',
      parentServiceName: 'Graphic Design',
      name: 'Logo Design & Brand Identity',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Graphic designer sketches and vector brand identity',
      shortDesc: 'Bespoke vector logo design, brand guidelines, typography pairings, and complete visual identity systems.',
      description: 'Establish an unforgettable visual identity that commands premium perception. We develop versatile vector logos, distinctive color palettes, font systems, and brand style guides engineered for web, mobile, and print.',
      deliverables: [
        '3 Distinct Creative Logo Concepts with Revisions',
        'Vector Source Files (AI, EPS, SVG, High-Res PNG, PDF)',
        'Full Brand Identity Guidelines (Colors, Fonts, Clear Space)',
        'Monochrome, Inverted & Favicon Variations',
        'Social Media Profile Avatar & Banner Kit'
      ],
      techStack: ['Adobe Illustrator', 'Photoshop', 'Figma', 'Vector Engines'],
      timeline: '5-8 Business Days',
      keyHighlights: ['100% Bespoke Vector Art', 'Full IP Rights', 'Print & Digital Ready'],
      popular: true
    },
    {
      id: 'social-media-creatives',
      parentServiceId: 'graphic-design',
      parentServiceName: 'Graphic Design',
      name: 'Social Media Creatives & Ad Banners',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Social media post mockups on smartphone',
      shortDesc: 'High-converting social posts, Instagram carousels, ad banners, and promotional graphics.',
      description: 'Stop the scroll and drive clicks. We produce on-brand visual creatives tailored for Instagram, LinkedIn, Facebook, and YouTube that communicate value clearly and trigger audience action.',
      deliverables: [
        'Monthly or Sprint Bundles of Static & Carousel Posts',
        'High-CTR Paid Ad Banners (1:1, 9:16, 16:9 Ratios)',
        'Branded Typography, Badges & Promotional Stickers',
        'Editable Source Files and High-Resolution Exports',
        'Content Grid Planning and Aesthetic Layout Alignment'
      ],
      techStack: ['Photoshop', 'Illustrator', 'Figma', 'After Effects'],
      timeline: '3-5 Business Days',
      keyHighlights: ['High Click-Through Rate', 'Consistent Visual Style', 'Platform-Optimized'],
      popular: true
    },
    {
      id: 'pitch-deck-presentations',
      parentServiceId: 'graphic-design',
      parentServiceName: 'Graphic Design',
      name: 'Pitch Decks & Presentations',
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Investor pitch deck presentation slide deck',
      shortDesc: 'Executive investor pitch decks, sales presentations, and corporate slide designs that win deals.',
      description: 'Captivate investors and enterprise clients with slide decks that present your vision with clarity and authority. We combine structured data diagrams, clean infographics, and compelling visual hierarchy.',
      deliverables: [
        '10-25 Custom Designed Slide Layouts in PowerPoint / Figma',
        'Custom Data Infographics, Charts & Process Flows',
        'Investor Problem-Solution-Market Narrative Alignment',
        'Editable Master Template Slides with Fonts & Color Themes',
        'Print-Ready PDF and Web Presentation Formats'
      ],
      techStack: ['Figma', 'PowerPoint', 'Keynote', 'Google Slides', 'Illustrator'],
      timeline: '5-9 Business Days',
      keyHighlights: ['Investor Grade Polish', 'Custom Infographics', 'Deal-Closing Impact']
    },
    {
      id: 'marketing-collateral-print',
      parentServiceId: 'graphic-design',
      parentServiceName: 'Graphic Design',
      name: 'Brochures, Flyers & Marketing Collateral',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Brochures and printed brand identity stationery',
      shortDesc: 'Print-ready corporate brochures, tri-folds, event flyers, business cards, and packaging.',
      description: 'Make a tangible impression at trade shows, meetings, and retail stores. We design high-resolution print collateral with exact bleed and color calibration for flawless production.',
      deliverables: [
        'Bi-fold, Tri-fold, or Multi-Page Corporate Brochure Layouts',
        'Executive Business Cards with Spot-UV & Foil Specs',
        'Event Banners, Standees & Exhibition Graphics',
        'Print-Ready CMYK 300 DPI PDF Files with Bleeds',
        'Digital PDF Versions for Email Distribution'
      ],
      techStack: ['Adobe InDesign', 'Illustrator', 'Photoshop', 'CMYK Pre-Press'],
      timeline: '4-7 Business Days',
      keyHighlights: ['300 DPI Pre-Press Ready', 'Flawless Color Accuracy', 'Commercial Quality']
    }
  ],

  'digital-marketing': [
    {
      id: 'complete-seo-campaign',
      parentServiceId: 'digital-marketing',
      parentServiceName: 'Digital Marketing',
      name: 'Complete SEO Campaign',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Search engine optimization rankings and analytics',
      shortDesc: 'Full-spectrum organic search dominance combining technical SEO, keyword clusters, and high-authority backlinks.',
      description: 'Achieve sustainable top 3 rankings for your most profitable customer search queries. We execute comprehensive technical fixes, create topic clusters, and build high-DR contextual backlinks that turn Google into your #1 customer acquisition channel.',
      deliverables: [
        'Comprehensive Technical Site Health & Speed Audit',
        'Keyword Opportunity Clustering & Search Intent Mapping',
        'On-Page Optimization (Meta, H1-H3, Image Alt, Internal Links)',
        'High-Authority Domain Contextual Link Building',
        'Monthly Live Ranking & Traffic Growth KPI Dashboard'
      ],
      techStack: ['Ahrefs', 'SEMrush', 'Screaming Frog', 'Google Search Console', 'GA4'],
      timeline: 'Ongoing Monthly Sprints',
      keyHighlights: ['Page 1 Google Rankings', 'High-Intent Buyer Traffic', 'Compounding ROI'],
      popular: true
    },
    {
      id: 'local-seo-gmb',
      parentServiceId: 'digital-marketing',
      parentServiceName: 'Digital Marketing',
      name: 'Local SEO & Google Business Profile',
      image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Location map pin and local business discovery',
      shortDesc: 'Dominate Google Maps 3-Pack and capture local high-intent customers in your city.',
      description: 'Be the first business local customers see when searching on Google Maps and mobile search. We optimize your Google Business Profile, build local citations, manage review velocity, and rank your geo-targeted pages.',
      deliverables: [
        'Google Business Profile (GBP) 100% Verification & Optimization',
        'Local Map 3-Pack Proximity & Keyword Optimization',
        'NAP Consistency Audit Across 40+ Top Local Directories',
        'Review Acceleration Strategy & Automated QR Funnels',
        'Geo-Tagged Content & City-Specific Landing Page Structure'
      ],
      techStack: ['Google Business Profile', 'BrightLocal', 'Whitespark', 'G-Maps API'],
      timeline: '2-4 Weeks Initial / Monthly Growth',
      keyHighlights: ['Top 3 Map Pack Spots', '+180% Phone Calls', 'Local Foot Traffic'],
      popular: true
    },
    {
      id: 'social-media-management',
      parentServiceId: 'digital-marketing',
      parentServiceName: 'Digital Marketing',
      name: 'Social Media Management & Growth',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Social media management and content scheduling',
      shortDesc: 'Consistent, engaging organic social presence across Instagram, LinkedIn, Facebook, and YouTube.',
      description: 'Build a passionate community and establish brand leadership without spending hours every day on social media. We handle content strategy, graphic creation, caption copywriting, hashtag research, and community engagement.',
      deliverables: [
        'Monthly Strategic Content Calendar (12-20 High-Value Posts)',
        'Custom Designed Carousels, Infographics & Video Thumbnails',
        'High-Converting Caption Copywriting & Call-to-Actions',
        'Hashtag & Keyword Optimization for Algorithm Reach',
        'Bi-Weekly Follower Growth & Engagement Reporting'
      ],
      techStack: ['Meta Business Suite', 'Buffer/Later', 'Canva Pro', 'Figma', 'Metricool'],
      timeline: 'Monthly Retainer Sprints',
      keyHighlights: ['Consistent Brand Presence', 'Community Engagement', 'Algorithmic Organic Reach']
    }
  ],

  'paid-advertising': [
    {
      id: 'google-ads-management',
      parentServiceId: 'paid-advertising',
      parentServiceName: 'Paid Advertising',
      name: 'Google Ads (Search, Display & PMax)',
      image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Google ads dashboard with conversion metrics and CPC charts',
      shortDesc: 'High-intent search campaigns targeting buyers ready to purchase right now with positive ROAS.',
      description: 'Capture customers at the exact moment they search for your solutions. We build granular Google Search and Performance Max campaigns with negative keyword filtering, automated bid strategies, and conversion tracking.',
      deliverables: [
        'In-Depth Commercial Intent Keyword Research',
        'High-Converting Ad Copy Variations with Dynamic Keywords',
        'Performance Max & Asset Group Optimization',
        'Negative Keyword Exclusion Lists to Prevent Wasted Spend',
        'Server-Side Conversion Tracking & Real-Time ROAS Telemetry'
      ],
      techStack: ['Google Ads Manager', 'Google Tag Manager', 'GA4', 'Keyword Planner'],
      timeline: 'Setup in 3-5 Days / Monthly Optimization',
      keyHighlights: ['4.2x Avg ROAS', 'Zero Wasted Ad Spend', 'Real-Time ROI Reporting'],
      popular: true
    },
    {
      id: 'meta-ads-facebook-instagram',
      parentServiceId: 'paid-advertising',
      parentServiceName: 'Paid Advertising',
      name: 'Meta Ads (Facebook & Instagram)',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Smartphone with Instagram feed and sponsored advertising banner',
      shortDesc: 'Laser-targeted paid ads on Instagram & Facebook to generate qualified leads and e-commerce sales.',
      description: 'Scale acquisition profitably on Meta platforms. We deploy structured funnels (Prospecting, Retargeting, Lookalikes) combined with continuous creative testing, persuasive copy, and Meta Conversions API (CAPI) tracking.',
      deliverables: [
        'Full Funnel Campaign Architecture (TOFU, MOFU, BOFU)',
        'Multiple Creative Formats (Single Image, Carousel, Reel Ads)',
        'Custom Lookalike & High-Value Retargeting Audiences',
        'Meta Pixel + Server-Side Conversions API (CAPI) Setup',
        'Weekly A/B Creative Testing & Ad Spend Scaling'
      ],
      techStack: ['Meta Ads Manager', 'Meta Pixel & CAPI', 'Figma', 'GA4 Attribution'],
      timeline: 'Setup in 3-5 Days / Ongoing Scaling',
      keyHighlights: ['High-Intent Leads', 'Profitable Customer Acquisition', 'Server-Side CAPI']
    }
  ],

  'ai-automation': [
    {
      id: 'custom-ai-chatbots',
      parentServiceId: 'ai-automation',
      parentServiceName: 'AI & Automation',
      name: 'Custom AI Chatbots & Agents',
      image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Futuristic AI neural network concept with chat interface',
      shortDesc: 'Intelligent AI agents trained on your business documents to handle customer inquiries 24/7.',
      description: 'Deploy 24/7 intelligent customer assistants that know your services inside out. Built with cutting-edge LLMs and custom knowledge bases, our agents answer FAQs, qualify prospects, and book appointments automatically.',
      deliverables: [
        'Custom LLM Knowledge Base Training on Company SOPs/Docs',
        'Website Floating Widget & WhatsApp API Integration',
        'Automated Lead Qualification & Contact Collection',
        'Human Hand-off Triggers & Real-Time Email Alerts',
        'Conversation History & Analytics Dashboard'
      ],
      techStack: ['OpenAI GPT-4o / Claude', 'LangChain', 'Pinecone', 'Next.js', 'WhatsApp Cloud API'],
      timeline: '7-12 Business Days',
      keyHighlights: ['24/7 Instant Responses', 'Zero Hallucinations', 'Automated Lead Qualification'],
      popular: true
    },
    {
      id: 'whatsapp-automation',
      parentServiceId: 'ai-automation',
      parentServiceName: 'AI & Automation',
      name: 'WhatsApp Business Automation',
      image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'WhatsApp communication on modern smartphone',
      shortDesc: 'Automated WhatsApp welcome messages, lead follow-ups, order notifications, and booking funnels.',
      description: 'Engage customers where they are most responsive. We set up official WhatsApp Cloud API integrations that instantly reply to new inquiries, send payment receipts, remind clients of appointments, and re-engage dormant leads.',
      deliverables: [
        'Official WhatsApp Cloud API & Meta Business Verification',
        'Instant Automated Welcome & FAQ Response Sequences',
        'CRM & Lead Form Webhook Sync (Instant Notification)',
        'Broadcast Campaign Setup & Green Tick Verification Support',
        'Interactive Button Messages & Menu Catalogs'
      ],
      techStack: ['WhatsApp Cloud API', 'Meta Graph API', 'Make / n8n', 'Zapier', 'PostgreSQL'],
      timeline: '5-8 Business Days',
      keyHighlights: ['98% Open Rate', 'Instant Lead Engagement', 'Official Cloud API']
    },
    {
      id: 'workflow-automation-n8n-make',
      parentServiceId: 'ai-automation',
      parentServiceName: 'AI & Automation',
      name: 'Business Workflow Automation (n8n / Make)',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Automated circuit board symbolizing connected workflows and automation',
      shortDesc: 'Connect spreadsheets, CRMs, email, payment systems, and databases to eliminate repetitive manual work.',
      description: 'Stop wasting hours copying and pasting data between tools. We engineer automated workflows that sync new orders into your accounting software, update your CRM, generate PDF invoices, and trigger alerts without human intervention.',
      deliverables: [
        'Multi-Step Automated Workflow Architecture (Make / n8n / Zapier)',
        'Automatic Lead Routing from Ads to WhatsApp & CRM',
        'PDF Invoice & Contract Generation Automations',
        'Error Handling & Fail-Safe Fallback Alert Mechanisms',
        'Comprehensive Workflow Documentation & Video Walkthrough'
      ],
      techStack: ['Make.com', 'n8n Self-Hosted', 'Zapier', 'Webhooks', 'REST APIs'],
      timeline: '5-10 Business Days',
      keyHighlights: ['Save 15+ Hours/Week', 'Zero Human Data Entry Errors', 'Real-Time Sync']
    }
  ],

  'software-it-solutions': [
    {
      id: 'custom-crm-erp',
      parentServiceId: 'software-it-solutions',
      parentServiceName: 'Software & IT Solutions',
      name: 'Custom CRM & ERP Development',
      image: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Software coding and enterprise IT system dashboard',
      shortDesc: 'Tailored client management, sales pipelines, inventory tracking, and billing software built for your exact business.',
      description: 'Generic software rarely fits unique business models. We develop bespoke CRM and ERP platforms featuring customizable sales stages, employee permissions, inventory ledgers, and automated invoicing that scale with your operations.',
      deliverables: [
        'Custom Lead & Client Management Lifecycle Pipeline',
        'Role-Based Access Control (Admin, Manager, Staff)',
        'Automated Invoicing, GST Billing & Payment Tracking',
        'Inventory Ledger & Multi-Branch Stock Synchronization',
        'Exportable Executive Financial & Sales Performance Reports'
      ],
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
      timeline: '4-8 Weeks',
      keyHighlights: ['100% Tailored to Workflow', 'No Monthly Per-User Fees', 'Secure Data Ownership'],
      popular: true
    }
  ],

  'mobile-app-development': [
    {
      id: 'cross-platform-react-native-flutter',
      parentServiceId: 'mobile-app-development',
      parentServiceName: 'Mobile App Development',
      name: 'Cross-Platform App (React Native & Flutter)',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Mobile developer building React Native and Flutter apps',
      shortDesc: 'Single codebase powering buttery-smooth native iOS and Android apps with 60 FPS animations.',
      description: 'Reach both Apple and Android customers with a single, cost-effective codebase. We build high-performance mobile apps with native capabilities including biometric authentication, push notifications, offline local caching, and payment integration.',
      deliverables: [
        'Single High-Performance Codebase for iOS and Android',
        'Biometric Sign-In (FaceID / Fingerprint) & Push Notifications',
        'Offline Data Storage & Seamless Background Synchronization',
        'In-App Payment Gateway & Subscription Integration',
        'App Store and Google Play Store Submission & Publishing'
      ],
      techStack: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'Fastlane'],
      timeline: '4-8 Weeks',
      keyHighlights: ['60 FPS Native Feel', 'Dual Store Publishing', 'Offline Support'],
      popular: true
    }
  ],

  'ecommerce': [
    {
      id: 'headless-shopify-woocommerce',
      parentServiceId: 'ecommerce',
      parentServiceName: 'E-Commerce',
      name: 'Custom Shopify & WooCommerce Stores',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Online shopping showcase and e-commerce product curation',
      shortDesc: 'Bespoke, high-converting online retail stores with custom theme engineering and checkout optimization.',
      description: 'Ditch boring cookie-cutter templates. We build custom Shopify and WooCommerce stores designed for high average order value (AOV), featuring instant page transitions, sticky add-to-cart bars, and automated upsells.',
      deliverables: [
        'Custom Shopify Liquid / WooCommerce Theme Development',
        'Instant Filter & Search Systems for Large Product Catalogs',
        '1-Click Checkout & UPI/Card Payment Gateways',
        'Automated Shipping, Courier Tracking & Return Workflows',
        'Post-Purchase Cross-Sell & Abandoned Cart Recovery Funnels'
      ],
      techStack: ['Shopify', 'Liquid', 'WooCommerce', 'WordPress', 'Stripe/Razorpay'],
      timeline: '2-3 Weeks',
      keyHighlights: ['+35% Checkout Lift', 'Instant Mobile Speeds', 'Custom Brand Look'],
      popular: true
    }
  ],

  'business-growth': [
    {
      id: 'high-intent-lead-generation',
      parentServiceId: 'business-growth',
      parentServiceName: 'Business Growth',
      name: 'High-Intent Lead Generation & Sales Funnels',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Business growth strategy session with charts and revenue graphs',
      shortDesc: 'End-to-end customer acquisition engines combining paid ads, high-converting landing pages, and automated follow-ups.',
      description: 'Fill your pipeline with ready-to-buy clients. We build predictable inbound acquisition funnels that capture prospects, nurture them via WhatsApp and email, and qualify them before they book a call with your sales team.',
      deliverables: [
        'End-to-End Sales Funnel Architecture & User Journey Map',
        'High-Converting Landing Page with Dynamic Form Capture',
        'Automated WhatsApp & Email Lead Nurturing Sequences',
        'Ad Campaign Alignment & Retargeting Infrastructure',
        'Weekly Qualified Lead Pipeline Telemetry & CAC Analysis'
      ],
      techStack: ['React Funnels', 'Meta Ads', 'WhatsApp Automation', 'HubSpot / CRM'],
      timeline: '2-3 Weeks Setup / Ongoing Execution',
      keyHighlights: ['Predictable Pipeline', 'Lower CAC', 'Pre-Qualified Prospects'],
      popular: true
    }
  ],

  'content-branding': [
    {
      id: 'brand-strategy-copywriting',
      parentServiceId: 'content-branding',
      parentServiceName: 'Content & Branding',
      name: 'Brand Strategy & Conversion Copywriting',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Writer crafting brand storytelling and persuasive copy',
      shortDesc: 'Compelling brand positioning, mission narrative, and high-conversion website copy that turns visitors into clients.',
      description: 'Design attracts attention, but words close deals. We craft crystal-clear value propositions, corporate narratives, and conversion-focused landing page copy that highlights your unique differentiation and crushes objections.',
      deliverables: [
        'Strategic Brand Positioning & Tone-of-Voice Playbook',
        'High-Converting Landing Page & Website Copywriting',
        'SEO-Optimized Editorial Content & Industry Article Clusters',
        'Email Welcome & Sales Follow-Up Sequence Copy',
        'Social Media Thought Leadership & Executive Bio Writing'
      ],
      techStack: ['Figma', 'Google Docs', 'SurferSEO', 'Hemingway Editor'],
      timeline: '5-9 Business Days',
      keyHighlights: ['Commands Premium Rates', 'Eliminates Jargon', 'High Emotional Hook']
    }
  ],

  'video-motion': [
    {
      id: 'explainer-video-reels',
      parentServiceId: 'video-motion',
      parentServiceName: 'Video & Motion',
      name: 'Product Explainers & High-Retention Reels',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Video editing suite with multi-track timeline and color grading',
      shortDesc: 'Kinetic 2D animated explainers, motion graphics, and viral short-form reels for Instagram, YouTube, and LinkedIn.',
      description: 'Explain complex products in seconds with captivating motion design. We produce dynamic 2D product animations, kinetic typography, and short-form video ads with professional sound design that keep viewers hooked till the final CTA.',
      deliverables: [
        'Scriptwriting, Visual Storyboarding & Voiceover Direction',
        'Custom 2D Vector Illustration & Kinetic Character Animation',
        'High-Retention Short-Form Vertical Reels (9:16 Format)',
        'Professional Sound FX, Audio Mixing & Color Grading',
        'Multi-Resolution Export Formats (YouTube, Insta, Website)'
      ],
      techStack: ['Adobe After Effects', 'Premiere Pro', 'DaVinci Resolve', 'Illustrator'],
      timeline: '7-14 Business Days',
      keyHighlights: ['+80% Watch Retention', 'Viral Visual Storytelling', 'Cinematic Polish'],
      popular: true
    }
  ],

  'analytics-tracking': [
    {
      id: 'ga4-gtm-server-tracking',
      parentServiceId: 'analytics-tracking',
      parentServiceName: 'Analytics & Tracking',
      name: 'Google Analytics 4 (GA4) & GTM Server Tracking',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      imageAlt: 'Analytics charts with conversion rates and visitor metrics',
      shortDesc: 'Pristine GA4 setup, custom event tracking, Google Tag Manager, and Looker Studio executive dashboards.',
      description: 'Stop guessing which marketing channels drive real revenue. We implement precision tracking with custom event parameters, server-side attribution, e-commerce funnel steps, and automated Looker Studio dashboards.',
      deliverables: [
        'Google Analytics 4 (GA4) Custom Event & Funnel Implementation',
        'Google Tag Manager (GTM) Container & Trigger Configuration',
        'Meta Conversions API (CAPI) & Pixel Verification',
        'Interactive Looker Studio KPI Telemetry Dashboard',
        'UTM Tracking Framework for Accurate Multi-Channel Attribution'
      ],
      techStack: ['GA4', 'Google Tag Manager', 'Looker Studio', 'BigQuery', 'Meta CAPI'],
      timeline: '3-6 Business Days',
      keyHighlights: ['99.8% Tracking Accuracy', 'Server-Side Attribution', 'Visual KPI Dashboards'],
      popular: true
    }
  ]
};

// Helper functions to generate domain-tailored visuals and scopes for all sub-services
function getContextualImage(serviceId: string, subName: string): { image: string; imageAlt: string } {
  const s = subName.toLowerCase();

  if (s.includes('landing page')) {
    return {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} high-converting wireframe and analytics layout`
    };
  }
  if (s.includes('ecommerce') || s.includes('e-commerce') || s.includes('shopify') || s.includes('woocommerce') || s.includes('store') || s.includes('cart') || s.includes('checkout')) {
    return {
      image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} online retail store and checkout interface`
    };
  }
  if (s.includes('corporate') || s.includes('business website') || s.includes('professional website')) {
    return {
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} corporate headquarters and modern digital interface`
    };
  }
  if (s.includes('redesign')) {
    return {
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} website visual overhaul and performance redesign`
    };
  }
  if (s.includes('saas') || s.includes('portal') || s.includes('admin panel') || s.includes('dashboard') || s.includes('web application') || s.includes('crm') || s.includes('erp') || s.includes('custom software') || s.includes('software') || s.includes('pos') || s.includes('billing')) {
    return {
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} enterprise dashboard and real-time management portal`
    };
  }
  if (s.includes('api') || s.includes('gateway') || s.includes('payment') || s.includes('database') || s.includes('backend') || s.includes('cloud') || s.includes('server') || s.includes('auth')) {
    return {
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} secure backend server infrastructure and API integration`
    };
  }
  if (s.includes('whatsapp') || s.includes('chat') || s.includes('bot') || s.includes('ai') || s.includes('agent') || s.includes('automation') || s.includes('lead qualification')) {
    return {
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} artificial intelligence and automated messaging workflow`
    };
  }
  if (s.includes('app') || s.includes('android') || s.includes('ios') || s.includes('mobile') || s.includes('flutter') || s.includes('react native') || s.includes('aso')) {
    return {
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} native smartphone user experience and interface`
    };
  }
  if (s.includes('ui') || s.includes('ux') || s.includes('wirefram') || s.includes('prototyp') || s.includes('design system') || s.includes('interaction')) {
    return {
      image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} interactive Figma UI/UX prototyping and design system`
    };
  }
  if (s.includes('logo') || s.includes('brand') || s.includes('identity') || s.includes('brochure') || s.includes('card') || s.includes('graphic') || s.includes('flyer') || s.includes('poster') || s.includes('packaging') || s.includes('label') || s.includes('banner')) {
    return {
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} vector graphic design, brand aesthetics, and typography`
    };
  }
  if (s.includes('seo') || s.includes('google search') || s.includes('keyword') || s.includes('ranking') || s.includes('traffic') || s.includes('link') || s.includes('console')) {
    return {
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} organic search engine ranking and traffic telemetry`
    };
  }
  if (s.includes('ad') || s.includes('ads') || s.includes('ppc') || s.includes('google ads') || s.includes('meta ads') || s.includes('lead generation') || s.includes('remarketing') || s.includes('conversion campaign')) {
    return {
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} performance advertising campaign and ROAS optimization`
    };
  }
  if (s.includes('analytics') || s.includes('tracking') || s.includes('ga4') || s.includes('gtm') || s.includes('pixel') || s.includes('attribution') || s.includes('capi') || s.includes('event')) {
    return {
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} data analytics dashboard and conversion telemetry`
    };
  }
  if (s.includes('video') || s.includes('motion') || s.includes('reel') || s.includes('animation') || s.includes('explainer') || s.includes('youtube') || s.includes('advertisement video')) {
    return {
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} high-retention video production and motion graphics`
    };
  }
  if (s.includes('maintenance') || s.includes('support') || s.includes('speed') || s.includes('security') || s.includes('backup') || s.includes('bug') || s.includes('hosting') || s.includes('ssl') || s.includes('migration')) {
    return {
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} 24/7 technical monitoring, security, and performance upkeep`
    };
  }
  if (s.includes('consulting') || s.includes('strategy') || s.includes('transformation') || s.includes('advisory') || s.includes('roadmap') || s.includes('optimization')) {
    return {
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} executive technology consultation and strategic planning`
    };
  }
  if (s.includes('content') || s.includes('copywriting') || s.includes('blog') || s.includes('article')) {
    return {
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80',
      imageAlt: `${subName} high-impact copywriting and editorial strategy`
    };
  }

  // Fallback by service category
  const fallbackImages: Record<string, string> = {
    'web-development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    'mobile-app-development': 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80',
    'ui-ux-design': 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    'ai-automation': 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    'digital-marketing': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    'social-media-marketing': 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    'seo': 'https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&w=800&q=80',
    'google-meta-ads': 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=800&q=80',
    'brand-creative': 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=800&q=80',
    'content-video': 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    'reputation-conversion': 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
  };

  return {
    image: fallbackImages[serviceId] || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    imageAlt: `${subName} specialized service solution by SMD Nexa Solution`
  };
}

function getContextualDeliverables(serviceId: string, subName: string): string[] {
  const s = subName.toLowerCase();

  if (s.includes('landing page')) {
    return [
      'High-Converting Hero Section with Compelling Value Proposition',
      'Custom React / Tailwind CSS Architecture (<1.2s Load Speed)',
      'Lead Capture Forms with Instant WhatsApp & Email Routing',
      'Meta Pixel, GA4 Event & UTM Conversion Tracking Tags',
      'A/B Testing Framework & Post-Launch Verification'
    ];
  }
  if (s.includes('ecommerce') || s.includes('shopify') || s.includes('woocommerce') || s.includes('store')) {
    return [
      'Full Product Catalog Architecture with Filters & Search',
      '1-Click Checkout & UPI/Card Payment Gateway Setup',
      'Automated Order Invoicing & Courier Tracking Notifications',
      'Abandoned Cart Recovery Email & WhatsApp Sequences',
      'Comprehensive E-commerce GA4 Funnel Telemetry'
    ];
  }
  if (s.includes('redesign')) {
    return [
      'Modern UI/UX Visual Revamp Matching Current Brand Aesthetics',
      'Complete SEO 301 Redirect Strategy to Preserve Rankings',
      'Core Web Vitals Optimization (Targeting 90+ Lighthouse Score)',
      'Mobile-First Layout Engineering & Cross-Device Compatibility',
      'Content Migration & Clean Codebase Modernization'
    ];
  }
  if (s.includes('api') || s.includes('integration') || s.includes('gateway')) {
    return [
      'RESTful / GraphQL Endpoint Architecture & Schema Validation',
      'Secure Token-Based Authentication (JWT / OAuth2 / API Keys)',
      'Third-Party Webhook Handlers with Automatic Retry Logic',
      'Comprehensive Interactive Postman / Swagger Documentation',
      'Latency Optimization, Error Telemetry & Production Staging'
    ];
  }
  if (s.includes('crm') || s.includes('erp') || s.includes('software') || s.includes('portal') || s.includes('admin panel')) {
    return [
      'Custom Business Workflow Architecture & Role-Based Permissions',
      'Responsive Management Dashboard with Searchable Data Tables',
      'Automated Invoicing, GST Calculation & Lead Status Pipeline',
      'Secure Cloud Database Schema & Automated Daily Backups',
      'Staff Training Guide, Admin Onboarding & Priority Support'
    ];
  }
  if (s.includes('chat') || s.includes('bot') || s.includes('ai') || s.includes('whatsapp') || s.includes('automation')) {
    return [
      'Custom AI Agent / LLM Knowledge Base Trained on Your Documents',
      'Official WhatsApp Cloud API or Embedded Web Widget Setup',
      'Automated Lead Qualification & CRM Contact Synchronization',
      'Real-Time Human Hand-off Notifications via Email / SMS',
      'Conversation Analytics, Transcript Logs & Accuracy Telemetry'
    ];
  }
  if (s.includes('app') || s.includes('ios') || s.includes('android') || s.includes('flutter') || s.includes('react native')) {
    return [
      'High-Performance Native / Cross-Platform Codebase Architecture',
      'Biometric Login, Push Notifications & Offline Caching',
      'Secure Backend API Integration & Real-Time Syncing',
      'Apple App Store & Google Play Store Submission Assistance',
      'Post-Launch Crashlytics Telemetry & 30-Day Stabilization Support'
    ];
  }
  if (s.includes('ui') || s.includes('ux') || s.includes('wireframe') || s.includes('prototype') || s.includes('design system')) {
    return [
      'In-Depth User Journey Mapping & Information Architecture',
      'Interactive High-Fidelity Figma Prototypes with Micro-Interactions',
      'Comprehensive Design System Tokens (Typography, Colors, Spacing)',
      'WCAG 2.1 AA Accessibility & Contrast Compliance Audit',
      'Developer Handoff Package with Clean CSS / React Specs'
    ];
  }
  if (s.includes('logo') || s.includes('brand') || s.includes('card') || s.includes('brochure') || s.includes('flyer')) {
    return [
      'Bespoke Creative Concepts Based on In-Depth Strategic Brief',
      'Vector Source Files (AI, EPS, SVG, High-Resolution PNG, PDF)',
      'Brand Identity Guidelines (Color Harmony, Typography, Safe Zones)',
      'Print-Ready 300 DPI CMYK Formats with Professional Bleed Specs',
      'Digital Web, Social Media & Favicon Asset Formats'
    ];
  }
  if (s.includes('seo') || s.includes('search') || s.includes('link') || s.includes('keyword')) {
    return [
      'Full Technical Site Health, Crawlability & Speed Audit',
      'High-Intent Commercial Keyword Clustering & Competitor Gap Analysis',
      'On-Page Optimization (Meta Tags, Schema Markup, Internal Links)',
      'High-Authority Domain Contextual Backlink Building Sprints',
      'Bi-Weekly Keyword Tracking & Google Search Console Reporting'
    ];
  }
  if (s.includes('ad') || s.includes('ads') || s.includes('ppc') || s.includes('campaign')) {
    return [
      'High-Intent Keyword & Target Audience Demographic Modeling',
      'Persuasive Ad Copywriting & High-CTR Creative Asset Direction',
      'Server-Side Conversion Tracking & Tag Manager Verification',
      'Negative Keyword Filtering & Automated Bid Strategy Tuning',
      'Weekly ROAS & Customer Acquisition Cost (CAC) Telemetry'
    ];
  }
  if (s.includes('analytics') || s.includes('tracking') || s.includes('ga4') || s.includes('gtm') || s.includes('pixel')) {
    return [
      'Google Analytics 4 Custom Event & Funnel Step Configuration',
      'Google Tag Manager Container Architecture & Trigger Auditing',
      'Server-Side Meta Conversions API (CAPI) & Pixel Setup',
      'Cross-Domain & Cross-Device Tracking Verification',
      'Interactive Looker Studio KPI Telemetry Dashboard'
    ];
  }
  if (s.includes('video') || s.includes('reel') || s.includes('animation') || s.includes('motion')) {
    return [
      'Strategic Scriptwriting, Hook Ideation & Storyboard Concept',
      'High-Retention Dynamic Editing with Kinetic Typography & SFX',
      'Color Grading, Audio Level Balancing & Branded Elements',
      'Platform-Specific Aspect Ratio Exports (9:16, 16:9, 1:1)',
      'Custom Thumbnail & High-CTR Cover Design Included'
    ];
  }
  if (s.includes('maintenance') || s.includes('security') || s.includes('speed') || s.includes('backup')) {
    return [
      '24/7 Automated Uptime & Critical Server Health Monitoring',
      'Daily Off-Site Cloud Backups with 1-Click Restore Protocols',
      'Core Web Vitals & Server Caching Speed Optimization',
      'Proactive Malware Scanning, SSL Renewals & Firewall Rules',
      'Dedicated Technical Helpdesk with Rapid Ticket Resolution'
    ];
  }
  if (s.includes('consulting') || s.includes('strategy') || s.includes('transformation') || s.includes('roadmap')) {
    return [
      'Comprehensive Technology Architecture & Codebase Health Audit',
      'Cloud & Third-Party SaaS Expense Optimization Analysis',
      'Future-Proof Technology Stack Evaluation & Selection Roadmap',
      'Security, Data Compliance & Scalability Best-Practice Blueprint',
      'Direct 1-on-1 Strategic Advisory Sessions with Founder Maitri Mehta'
    ];
  }

  // Fallback rich deliverables
  return [
    `Comprehensive Discovery & Scope Alignment for ${subName}`,
    'Enterprise-Standard Production Architecture & Engineering',
    'Rigorous Multi-Device Quality Assurance & Security Validation',
    'Live Deployment, Setup Verification & Telemetry Configuration',
    '30-Day Post-Launch Stabilization Guarantee & Dedicated Support'
  ];
}

function getContextualTimeline(subName: string): string {
  const s = subName.toLowerCase();
  if (s.includes('setup') || s.includes('audit') || s.includes('card') || s.includes('flyer') || s.includes('speed') || s.includes('ssl') || s.includes('backup')) {
    return '2-4 Business Days';
  }
  if (s.includes('landing page') || s.includes('logo') || s.includes('brochure') || s.includes('reel') || s.includes('video') || s.includes('wirefram') || s.includes('prototyp') || s.includes('api integration')) {
    return '5-7 Business Days';
  }
  if (s.includes('website') || s.includes('shopify') || s.includes('woocommerce') || s.includes('seo') || s.includes('bot') || s.includes('chatbot') || s.includes('redesign')) {
    return '10-14 Business Days';
  }
  if (s.includes('crm') || s.includes('erp') || s.includes('saas') || s.includes('portal') || s.includes('app') || s.includes('custom software') || s.includes('enterprise')) {
    return '14-24 Business Days';
  }
  return '7-12 Business Days';
}

function getContextualTechStack(serviceId: string, subName: string): string[] {
  const s = subName.toLowerCase();
  if (s.includes('landing page') || s.includes('website') || s.includes('redesign')) {
    return ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'];
  }
  if (s.includes('ecommerce') || s.includes('shopify')) {
    return ['Shopify Liquid', 'Headless Storefront', 'Razorpay', 'Tailwind', 'Klaviyo'];
  }
  if (s.includes('woocommerce')) {
    return ['WordPress', 'WooCommerce', 'PHP', 'MySQL', 'Stripe'];
  }
  if (s.includes('app') || s.includes('mobile') || s.includes('android') || s.includes('ios')) {
    return ['React Native', 'Flutter', 'iOS/Android SDK', 'Firebase', 'TypeScript'];
  }
  if (s.includes('ui') || s.includes('ux') || s.includes('figma') || s.includes('wirefram')) {
    return ['Figma', 'FigJam', 'Tokens Studio', 'Adobe CC', 'Miro'];
  }
  if (s.includes('logo') || s.includes('graphic') || s.includes('brand') || s.includes('brochure')) {
    return ['Adobe Illustrator', 'Photoshop', 'InDesign', 'Figma', 'Vector Formats'];
  }
  if (s.includes('seo') || s.includes('search')) {
    return ['Google Search Console', 'Ahrefs', 'Semrush', 'Screaming Frog', 'Schema.org'];
  }
  if (s.includes('ad') || s.includes('ads') || s.includes('ppc')) {
    return ['Google Ads Manager', 'Meta Ads Manager', 'Looker Studio', 'GA4', 'Conversions API'];
  }
  if (s.includes('analytics') || s.includes('tracking') || s.includes('ga4')) {
    return ['Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'BigQuery', 'Meta CAPI'];
  }
  if (s.includes('ai') || s.includes('chat') || s.includes('bot') || s.includes('automation')) {
    return ['OpenAI / Claude API', 'WhatsApp Cloud API', 'Make / n8n', 'Python', 'FastAPI'];
  }
  if (s.includes('cloud') || s.includes('backend') || s.includes('database') || s.includes('api')) {
    return ['Node.js', 'PostgreSQL', 'Supabase', 'AWS / GCP', 'Docker'];
  }
  if (s.includes('software') || s.includes('crm') || s.includes('erp') || s.includes('saas') || s.includes('inventory') || s.includes('pos')) {
    return ['Node.js', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS / GCP', 'Redis'];
  }
  if (s.includes('video') || s.includes('motion') || s.includes('animation')) {
    return ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Audition', 'Cinema 4D'];
  }
  return ['Modern Enterprise Frameworks', 'Production QA Tools', 'Cloud CI/CD'];
}

function getContextualHighlights(subName: string): string[] {
  const s = subName.toLowerCase();
  if (s.includes('landing') || s.includes('cro') || s.includes('conversion')) {
    return ['High Conversion Lift', 'Sub-Second Load Times', 'A/B Test Ready'];
  }
  if (s.includes('ecommerce') || s.includes('store') || s.includes('shopify')) {
    return ['1-Click Fast Checkout', 'UPI & Card Gateways', 'Inventory Automated Sync'];
  }
  if (s.includes('app') || s.includes('mobile')) {
    return ['iOS & Android Verified', 'Biometric Security', 'Offline-First Sync'];
  }
  if (s.includes('ui') || s.includes('design')) {
    return ['Figma Master Components', 'WCAG 2.1 AA Compliant', 'Pixel-Perfect System'];
  }
  if (s.includes('seo') || s.includes('organic')) {
    return ['Top 3-Pack Rankings', 'Zero Black-Hat Risk', 'Live Search Telemetry'];
  }
  if (s.includes('ai') || s.includes('automation') || s.includes('bot')) {
    return ['24/7 Automated Responses', 'Instant Lead Qualification', 'Zero Latency Sync'];
  }
  return ['100% Client IP Ownership', 'Enterprise Code Standards', 'Dedicated Launch Support'];
}

// Master function returning ALL sub-services for any given service without truncation
export function getSubServicesForService(serviceId: string, fallbackSubServices?: SubServiceItem[]): DetailedSubService[] {
  const rateCardEntry = SERVICE_RATE_CARD.find(r => r.id === serviceId);
  const rawList = (fallbackSubServices && fallbackSubServices.length > 0)
    ? fallbackSubServices
    : (rateCardEntry?.subServices || []);

  const curatedList = DETAILED_SUB_SERVICES[serviceId] || [];
  const parentName = rateCardEntry?.title || serviceId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  const usedCurated = new Set<string>();

  return rawList.map((sub, idx) => {
    const slug = sub.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    // Check if curated item exists
    const curated = curatedList.find(c => {
      const match = c.id === slug ||
        c.name.toLowerCase() === sub.name.toLowerCase() ||
        c.id.includes(slug) ||
        slug.includes(c.id);
      return match && !usedCurated.has(c.id);
    });

    if (curated) {
      usedCurated.add(curated.id);
      return {
        ...curated,
        name: sub.name,
        parentServiceId: serviceId,
        parentServiceName: parentName,
        popular: sub.popular !== undefined ? sub.popular : curated.popular
      };
    }

    const imgData = getContextualImage(serviceId, sub.name);
    return {
      id: slug || `sub-${serviceId}-${idx}`,
      parentServiceId: serviceId,
      parentServiceName: parentName,
      name: sub.name,
      image: imgData.image,
      imageAlt: imgData.imageAlt,
      shortDesc: `Specialized ${sub.name} engineered for high business velocity, seamless customer experience, and verified ROI.`,
      description: `Our specialized ${sub.name} solution provides end-to-end architecture, expert execution, and meticulous quality assurance. Backed by SMD Nexa's dedicated technology and marketing specialists, your business receives production-grade delivery built to scale reliably.`,
      deliverables: getContextualDeliverables(serviceId, sub.name),
      techStack: getContextualTechStack(serviceId, sub.name),
      timeline: getContextualTimeline(sub.name),
      keyHighlights: getContextualHighlights(sub.name),
      popular: sub.popular || false
    };
  });
}
