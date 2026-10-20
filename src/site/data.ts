import { ServiceItem, PortfolioItem, TestimonialItem, FaqItem, StatItem, ProcessStep, PricingPlan, PricingAddon, JobOpening, TeamMember, FounderInfo, CoFounderInfo } from './types';
import { SERVICE_RATE_CARD } from './data/rateCardData';
import founderMaitriImg from './assets/images/founder_maitri_mehta_1788583226115.jpg';
import socialImg_ganesh from './assets/portfolio/social-ganesh.jpg';
import socialImg_diwali from './assets/portfolio/social-diwali.jpg';
import socialImg_holi from './assets/portfolio/social-holi.jpg';
import socialImg_navratri from './assets/portfolio/social-navratri.jpg';
import socialImg_dussehra from './assets/portfolio/social-dussehra.jpg';
import socialImg_janmashtami from './assets/portfolio/social-janmashtami.jpg';
import socialImg_rakhi from './assets/portfolio/social-rakhi.jpg';
import socialImg_eid from './assets/portfolio/social-eid.jpg';
import socialImg_christmas from './assets/portfolio/social-christmas.jpg';
import socialImg_newyear from './assets/portfolio/social-newyear.jpg';
import socialImg_independence from './assets/portfolio/social-independence.jpg';
import socialImg_bridal_offer from './assets/portfolio/social-bridal-offer.jpg';
import socialImg_interior_promo from './assets/portfolio/social-interior-promo.jpg';
import socialImg_astro_offer from './assets/portfolio/social-astro-offer.jpg';
import socialImg_packaging from './assets/portfolio/social-packaging.jpg';
import socialImg_digital_marketing from './assets/portfolio/social-digital-marketing.jpg';
import socialImg_website_offer from './assets/portfolio/social-website-offer.jpg';
import socialImg_restaurant from './assets/portfolio/social-restaurant.jpg';
import socialImg_realestate from './assets/portfolio/social-realestate.jpg';
import socialImg_gym from './assets/portfolio/social-gym.jpg';
import videoDiwali from './assets/portfolio/videos/video-diwali.mp4.asset.json';
import videoHoli from './assets/portfolio/videos/video-holi.mp4.asset.json';


export { SERVICE_RATE_CARD };

const getRateCard = (id: string) => SERVICE_RATE_CARD.find((r) => r.id === id);

export const COMPANY_INFO = {
  name: 'SMD Nexa Solution',
  founder: 'Maitri Mehta',
  founderRole: 'Founder & Managing Director',
  phone: '8460107287',
  formattedPhone: '+91 84601 07287',
  whatsapp: '918460107287',
  email: 'smdnexasolution@gmail.com',
  careersEmail: 'smdnexasolution@gmail.com',
  tagline: 'Transforming Ideas Into Digital Reality',
  subTagline: 'Web Development • Performance Marketing • SEO • Brand Identity',
  brandTagline: 'Transforming Ideas Into Digital Reality',
  location: 'Halol, Gujarat & Global Remote',
  whatsappUrl: 'https://wa.me/918460107287?text=Hello%20SMD%20Nexa%20Solution,%20I%20would%20like%20to%20discuss%20a%20project.',
  facebookUrl: 'https://facebook.com/smdnexasolution',
  instagramUrl: 'https://instagram.com/smdnexasolution',
  threadsUrl: 'https://threads.net/@smdnexasolution',
  linkedinUrl: 'https://linkedin.com/company/smdnexasolution',
  youtubeUrl: 'https://youtube.com/@smdnexasolution',
  workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    shortDesc: 'Business websites, corporate platforms, e-commerce stores, custom web apps, landing pages, CMS, and redesign.',
    fullDesc: 'We engineer fast, scalable, and responsive web platforms using modern stacks like React, Next.js, and TypeScript. From conversion-engineered landing pages and corporate sites to custom web applications and full CMS platforms, every build delivers sub-second speeds and flawless user experiences.',
    icon: 'Code2',
    metrics: '< 1.2s Load • 99.9% Uptime',
    startingPrice: 'Starting ₹25,000',
    popular: true,
    category: 'development',
    categoryLabel: 'Engineering & Tech',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'High-performance web development workstation with responsive code, React components, and modern developer tooling',
    features: [
      'Business & Corporate Website Development',
      'E-commerce & Custom Web Applications',
      'Landing Page & CMS Development',
      'Website Redesign & Speed Optimization',
      'Ongoing Website Maintenance & Security'
    ],
    subServices: getRateCard('web-development')?.subServices || [],
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDesc: 'Native & cross-platform Android, iOS, Flutter, and React Native mobile applications with custom UI/UX.',
    fullDesc: 'We build intuitive, fluid, and high-performance native and cross-platform mobile apps for Android and iOS using Flutter and React Native. Built for smooth 60fps performance, offline caching, secure backend API integration, and guaranteed store approvals.',
    icon: 'Smartphone',
    metrics: '60fps Smooth • 4.9★ App Store',
    startingPrice: 'Starting ₹50,000',
    popular: true,
    category: 'development',
    categoryLabel: 'Engineering & Tech',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Native and cross-platform mobile application development interface on smartphone devices',
    features: [
      'Android & iOS Native App Development',
      'Cross-Platform Flutter & React Native Engineering',
      'Mobile App UI/UX & Ergonomic Touch Flow',
      'Secure App API Integration & Cloud Sync',
      'Dedicated App Maintenance & Store Support'
    ],
    subServices: getRateCard('mobile-app-development')?.subServices || [],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDesc: 'Website & mobile UI/UX, SaaS product design, user research, wireframing, prototyping, and design systems.',
    fullDesc: 'We craft intuitive, research-backed digital product interfaces that captivate users and streamline customer journeys. Grounded in behavioral psychology and conversion rate optimization (CRO), we produce clickable Figma prototypes, scalable design systems, and delightful usability experiences.',
    icon: 'Layout',
    metrics: '+45% Conversion Lift',
    startingPrice: 'Starting ₹15,000',
    popular: true,
    category: 'design',
    categoryLabel: 'Design & Creative',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'UI/UX designer crafting interactive mobile and web wireframes, Figma prototypes, and design systems',
    features: [
      'Website & Mobile App UI/UX Design',
      'SaaS & Product Interface Architecture',
      'User Research, Wireframing & Prototyping',
      'Scalable Figma Design Systems & Tokens',
      'Usability & Experience Optimization'
    ],
    subServices: getRateCard('ui-ux-design')?.subServices || [],
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    shortDesc: 'Custom business software, CRM, ERP, SaaS products, inventory management, POS, and API integrations.',
    fullDesc: 'We engineer robust, enterprise-grade custom business software, ERP platforms, multi-tenant SaaS products, and workflow automation. Designed for data integrity, maximum throughput, and zero recurring vendor lock-in.',
    icon: 'Terminal',
    metrics: '100% Custom Architecture • Scalable Cloud',
    startingPrice: 'Starting ₹1,00,000',
    popular: true,
    category: 'development',
    categoryLabel: 'Engineering & Tech',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Custom software architecture, CRM dashboard, and backend database code development',
    features: [
      'Custom Business Software & Workflow Automation',
      'Custom CRM & Enterprise ERP Systems',
      'Full-Stack SaaS Product Engineering',
      'Inventory Management & Cloud POS Software',
      'API Development & Third-Party Integrations'
    ],
    subServices: getRateCard('custom-software')?.subServices || [],
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    shortDesc: 'AI-powered applications, AI chatbots, Generative AI, custom assistants, and intelligent business workflow automation.',
    fullDesc: 'Empower your business with cutting-edge AI chatbots, workflow automation, and custom machine learning pipelines. We automate repetitive operational tasks, streamline customer support, and build generative AI assistants that work 24/7 without payroll overhead.',
    icon: 'Bot',
    metrics: '24/7 Response • 60%+ Auto-Resolution',
    startingPrice: 'Starting ₹40,000',
    popular: true,
    category: 'ai',
    categoryLabel: 'AI & Automation',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'AI neural network visualization, machine learning pipelines, and automated intelligent business workflows',
    features: [
      'AI-Powered Applications & Custom Assistants',
      'AI Chatbot Development & Knowledge Bases',
      'Generative AI Solutions & Content Systems',
      'Seamless AI Integration with Existing Stacks',
      'Workflow & Intelligent Business Automation'
    ],
    subServices: getRateCard('ai-automation')?.subServices || [],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    shortDesc: 'Digital marketing strategy, social media campaigns, content marketing, performance marketing, and lead generation.',
    fullDesc: 'We architect and execute end-to-end digital marketing strategies that attract qualified prospects, nurture brand consideration, and drive revenue growth across paid, owned, and earned channels with full-funnel analytics.',
    icon: 'TrendingUp',
    metrics: '3.8x Average Pipeline Growth',
    startingPrice: 'Starting ₹12,000/month',
    popular: true,
    category: 'marketing',
    categoryLabel: 'Marketing & Ads',
    requiresAdSpend: true,
    adSpendNote: 'Note: Platform ad spend budget (Google / Meta) is paid directly by the client. Listed prices cover expert campaign management, strategy & handling charges.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Digital marketing performance dashboard, omnichannel campaigns, and conversion analytics',
    features: [
      'Comprehensive Digital Marketing Strategy',
      'Social Media Marketing & Management',
      'Performance Marketing & Lead Generation',
      'Influencer Marketing & Email Flows',
      'Marketing Analytics & Transparent Reporting'
    ],
    subServices: getRateCard('digital-marketing')?.subServices || [],
  },
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortDesc: 'Social media strategy, management, creative content, audience growth, advertising, and creator marketing.',
    fullDesc: 'We turn passive social feeds into thriving brand communities. From scroll-stopping content creation and viral short-form reels to influencer collaborations and data-driven engagement campaigns across Instagram, LinkedIn, Facebook, and YouTube.',
    icon: 'Share2',
    metrics: '+320% Community Reach',
    startingPrice: 'Starting ₹15,000/month',
    popular: false,
    category: 'marketing',
    categoryLabel: 'Marketing & Ads',
    requiresAdSpend: true,
    adSpendNote: 'Note: For paid advertising campaigns, official ad spend is paid directly by the client to Meta/Instagram. Listed rates cover our management and handling fees.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Social media marketing feeds, viral creator content, and mobile engagement analytics',
    features: [
      'Social Media Strategy & Content Calendars',
      'Full-Service Social Media Management',
      'High-Growth Content & Community Outreach',
      'Targeted Social Media Advertising',
      'Influencer & Creator Campaign Collaborations'
    ],
    subServices: getRateCard('social-media-marketing')?.subServices || [],
  },
  {
    id: 'seo',
    title: 'SEO',
    shortDesc: 'SEO strategy, technical audits, on-page & off-page optimization, local SEO, keyword research, and link building.',
    fullDesc: 'Rank on page 1 of Google and capture high-intent organic search volume. We combine technical SEO fixes, high-value keyword targeting, authoritative link building, and local Google Map Pack domination for sustainable compounding growth.',
    icon: 'Search',
    metrics: 'Top 3 Rankings • +210% Organic Traffic',
    startingPrice: 'Starting ₹8,000/month',
    popular: true,
    category: 'marketing',
    categoryLabel: 'Marketing & Ads',
    image: 'https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Search engine optimization dashboard with Google ranking charts, organic traffic growth, and keyword analysis',
    features: [
      'Technical SEO & Comprehensive Site Audits',
      'On-Page & Off-Page Search Optimization',
      'Local SEO & Google Business Profile Ranking',
      'Keyword Research & Competitor Gap Analysis',
      'White-Hat Link Building & Performance Tracking'
    ],
    subServices: getRateCard('seo')?.subServices || [],
  },
  {
    id: 'google-meta-ads',
    title: 'Google & Meta Ads',
    shortDesc: 'Google Search, Display, Shopping, Performance Max, YouTube, Meta, Facebook, Instagram, and retargeting ads.',
    fullDesc: 'Transform ad spend into scalable revenue. We architect, launch, and ruthlessly optimize paid advertising campaigns across Google Search, Shopping, Performance Max, Meta (Facebook/Instagram), and YouTube with server-side tracking.',
    icon: 'Target',
    metrics: '4.5x Average Verified ROAS',
    startingPrice: 'Starting ₹8,000/month',
    popular: true,
    category: 'marketing',
    categoryLabel: 'Marketing & Ads',
    requiresAdSpend: true,
    adSpendNote: 'Important: Official platform ad spend budget is paid directly by the client to Google / Meta. Our listed charges strictly cover agency campaign setup, strategy, ad design, A/B testing & ongoing optimization handling.',
    image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Paid advertising campaign management, Google and Meta ad sets, and ROAS conversion optimization',
    features: [
      'Google Search, Display, Shopping & P-Max',
      'Meta (Facebook & Instagram) Targeted Ads',
      'High-Intent Lead Generation Campaigns',
      'Retargeting & Dynamic Conversion Funnels',
      'Ads Performance Optimization & GTM Telemetry'
    ],
    subServices: getRateCard('google-meta-ads')?.subServices || [],
  },
  {
    id: 'brand-creative',
    title: 'Brand & Creative',
    shortDesc: 'Brand strategy, positioning, logo design, visual identity, brand guidelines, marketing collateral, and creative direction.',
    fullDesc: 'Elevate your business from a commodity to an unforgettable market leader. We construct iconic brand identities, bespoke logos, authoritative guidelines, and cohesive marketing collateral that commands premium pricing.',
    icon: 'Palette',
    metrics: '100% Vector Bespoke Design',
    startingPrice: 'Starting ₹7,500',
    popular: false,
    category: 'design',
    categoryLabel: 'Design & Creative',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Brand identity guidelines, logo typography, color swatches, and corporate stationery design suite',
    features: [
      'Brand Strategy & Market Positioning',
      'Signature Logo Design & Vector Master Files',
      'Comprehensive Visual Identity & Brand Guidelines',
      'Print & Digital Marketing Collateral',
      'Presentation Decks & Creative Direction'
    ],
    subServices: getRateCard('brand-creative')?.subServices || [],
  },
  {
    id: 'content-video',
    title: 'Content & Video',
    shortDesc: 'Content strategy, website copy, SEO blogs, video content, corporate & promotional films, reels, and motion graphics.',
    fullDesc: 'Captivate attention and drive action with cinematic video production, dynamic motion graphics, and persuasive copywriting. From corporate brand films and viral short-form reels to conversion-focused website copy and SEO articles.',
    icon: 'Video',
    metrics: '+85% Viewer Retention',
    startingPrice: 'Starting ₹1,500',
    popular: false,
    category: 'design',
    categoryLabel: 'Design & Creative',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Video production editing suite with motion graphics timeline, 4K color grading, and audio mastering',
    features: [
      'Strategic Content Strategy & Copywriting',
      'Website Content & Long-Form SEO Blog Writing',
      'Corporate & Promotional Video Production',
      'High-Retention Short-Form Reels & Social Videos',
      'Motion Graphics, 2D Explainers & Pro Video Editing'
    ],
    subServices: getRateCard('content-video')?.subServices || [],
  },
  {
    id: 'reputation-conversion',
    title: 'Reputation & Conversion',
    shortDesc: 'Online reputation management (ORM), review management, CRO, landing page optimization, A/B testing, and funnels.',
    fullDesc: 'Protect your brand authority, turn negative feedback into positive advocacy, and maximize the percentage of visitors who convert into paying customers through scientific A/B testing, CRO audits, and Google Business Profile reputation building.',
    icon: 'Award',
    metrics: '+65% Verified Conversion Lift',
    startingPrice: 'Starting ₹5,000/month',
    popular: false,
    category: 'growth',
    categoryLabel: 'Growth & Conversion',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Conversion rate optimization dashboard with A/B test heatmaps, review management, and funnel analytics',
    features: [
      'Online Reputation Management & Sentiment Defense',
      'Review & Rating Management & Google Profile ORM',
      'Conversion Rate Optimization (CRO) Audits',
      'Landing Page & Website Conversion Optimization',
      'A/B Testing, User Journey & Funnel Optimization'
    ],
    subServices: getRateCard('reputation-conversion')?.subServices || [],
  }
];

export const STATS: StatItem[] = [
  {
    value: 6,
    suffix: '+',
    label: 'Years of Experience',
    description: 'Relentless execution delivering digital acceleration.'
  },
  {
    value: 250,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'High-performing web platforms & growth campaigns.'
  },
  {
    value: 140,
    suffix: '+',
    label: 'Global Clients Served',
    description: 'Startups, SMBs, and scale-ups thriving worldwide.'
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Retention Rate',
    description: 'Long-term partners who scale their revenue with us.'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Audit',
    tagline: 'Unearthing hidden growth bottlenecks',
    duration: 'Sprint 1 • 3-5 Days',
    objective: 'Pinpoint friction points, benchmark competitors, and establish ironclad KPI targets before allocating build resources.',
    description: 'We dissect your current market position, conduct forensic analysis of top 10 competitors, map high-intent customer personas, and audit your tech stack and SEO to establish baseline performance metrics.',
    deliverables: [
      '360° Competitor Intelligence & White-Space Matrix',
      'Technical Codebase, Speed & SEO Baseline Audit',
      'Ideal Customer Persona (ICP) Psychology Profile',
      'Growth Opportunity Blueprint & Target KPI Roadmap'
    ],
    stages: [
      {
        title: 'Kickoff Discovery Workshop',
        description: 'Deep-dive session with leadership to align on commercial goals, revenue targets, unit economics, and target audience segments.'
      },
      {
        title: 'Competitor Reverse-Engineering',
        description: 'Analyzing competitor ad creatives, search rankings, traffic sources, tech stacks, and pricing tiers to find vulnerable white-space.'
      },
      {
        title: 'Technical Forensic Audit',
        description: 'Benchmarking Core Web Vitals, server response times (TTFB), tracking pixel health, bounce rate hotspots, and mobile usability.'
      },
      {
        title: 'Strategic Baseline Roadmap',
        description: 'Delivering a prioritized findings report with actionable recommendations and a sprint schedule for design and development.'
      }
    ],
    tools: ['Semrush', 'Google Lighthouse', 'Hotjar', 'Screaming Frog', 'Figma'],
    verificationGate: 'Founder & stakeholder approval on the Growth Opportunity Blueprint and target conversion benchmarks before moving to design.',
    icon: 'Compass'
  },
  {
    step: '02',
    title: 'Strategy & Blueprint',
    tagline: 'Architecting your unfair advantage',
    duration: 'Sprint 2 • 5-7 Days',
    objective: 'Design high-converting UX/UI wireframes, craft persuasive copy hooks, and architect full multi-channel conversion funnels.',
    description: 'We formulate the tactical growth masterplan—from wireframing the user journey and conversion funnels to defining messaging hooks, zero-resistance booking flows, and paid ad budget allocation.',
    deliverables: [
      'High-Fidelity Interactive Figma Wireframes & Prototypes',
      'Persuasive Direct-Response Copywriting & Value Propositions',
      'Full-Funnel Lead Routing & CRM Architecture Blueprint',
      'Multi-Channel Advertising Budget & Target CAC Model'
    ],
    stages: [
      {
        title: 'Information Architecture & Wireframing',
        title_description: 'Mapping page hierarchies, user decision paths, friction reduction, and primary call-to-action placement.'
      },
      {
        title: 'Interactive UI/UX Design System',
        title_description: 'Crafting responsive desktop and mobile designs with modern typography, micro-interactions, and brand-consistent styling.'
      },
      {
        title: 'Conversion Copywriting Master',
        title_description: 'Drafting benefit-driven headlines, social proof placements, risk-reversal guarantees, and FAQ objection handlers.'
      },
      {
        title: 'Interactive Prototype Review',
        title_description: 'Clickable prototype walkthrough with stakeholders to fine-tune usability before a single line of production code is written.'
      }
    ].map(s => ({ title: s.title, description: s.title_description || '' })),
    tools: ['Figma', 'Miro', 'Notion', 'Typeform', 'Whimsical'],
    verificationGate: '100% sign-off on interactive Figma prototypes and finalized copy hierarchy before sprint code hand-off.',
    icon: 'Layers'
  },
  {
    step: '03',
    title: 'Rapid Development',
    tagline: 'Engineering high-velocity digital assets',
    duration: 'Sprint 3 • 7-14 Days',
    objective: 'Build enterprise-grade, sub-second web platforms and automated workflows powered by modern clean TypeScript code.',
    description: 'Our engineering team develops blazing-fast web architectures, integrated CMS systems, and responsive layouts built with modern production-grade code, server-side rendering, and Core Web Vitals at 95+.',
    deliverables: [
      'Production-Grade Next.js & React Web Application',
      'Core Web Vitals 95+ Performance & Latency Optimization',
      'Headless CMS / Database & Instant Lead Capture Sync',
      'Server-Side Conversion APIs (Meta CAPI & GA4 Server)',
      'Automated WhatsApp & Email Lead Notifications'
    ],
    stages: [
      {
        title: 'Frontend Component Architecture',
        description: 'Writing clean, modular React and Tailwind CSS components following strict design-system token specifications.'
      },
      {
        title: 'Backend & CRM Webhook Integration',
        description: 'Configuring edge serverless functions, database connections, form validations, and multi-service webhook pipelines.'
      },
      {
        title: 'Cross-Browser & Mobile QA Testing',
        description: 'Rigorous regression testing across iOS Safari, Android Chrome, tablet devices, and all major desktop viewports.'
      },
      {
        title: 'Speed Hardening & Security Deployment',
        description: 'Image CDN optimization, script deferral, SSL certificate provisioning, and automated continuous deployment (CI/CD).'
      }
    ],
    tools: ['Next.js / React', 'Tailwind CSS', 'TypeScript', 'Vercel Edge', 'n8n', 'Stripe API'],
    verificationGate: 'Passes Lighthouse 95+ score, mobile usability audit, and zero-defect QA checklist on production staging environment.',
    icon: 'Code2'
  },
  {
    step: '04',
    title: 'Multi-Channel Launch',
    tagline: 'Igniting market traction and traffic',
    duration: 'Sprint 4 • 3-5 Days',
    objective: 'Deploy synchronized paid ad campaigns, launch technical SEO schemas, and capture high-intent inbound customer traffic.',
    description: 'We orchestrate simultaneous launch sequences: deploying SEO foundations, activating high-ROAS Google & Meta ad campaigns, connecting real-time lead notifications, and launching social media schedules.',
    deliverables: [
      'Live Multi-Channel Ad Setups (Google Ads & Meta Ads Manager)',
      'Technical SEO Schema & XML Sitemap Indexing on Google Search Console',
      'Real-Time Executive Conversion Tracking Dashboard',
      'Direct WhatsApp Click-to-Chat & Lead Qualification Bots',
      'Automated Retargeting Audience Pixels & Event Verification'
    ],
    stages: [
      {
        title: 'Technical Go-Live & DNS Cutover',
        description: 'Zero-downtime domain pointing, SSL verification, production caching, and 301 redirect mapping for legacy URLs.'
      },
      {
        title: 'Paid Ads Campaign Activation',
        description: 'Pushing tested creative ad variations, setting bid caps, negative keyword filters, and launching custom lookalike audiences.'
      },
      {
        title: 'Pixel & Telemetry Health Check',
        description: 'Verifying end-to-end purchase/lead tracking across Meta Pixel, Google Tag Manager, GA4, and server-side conversion APIs.'
      },
      {
        title: 'Initial Traffic Stress & Conversion Watch',
        description: 'Real-time observation of first 1,000 live visitors to ensure instant form deliveries, zero form errors, and fast response times.'
      }
    ],
    tools: ['Google Ads', 'Meta Ads Manager', 'Google Tag Manager', 'GA4', 'Search Console', 'WhatsApp Cloud API'],
    verificationGate: 'Live transaction/lead test verification across all active channels with verified tracking receipts in CRM.',
    icon: 'Rocket'
  },
  {
    step: '05',
    title: 'Continuous Optimization',
    tagline: 'Perpetual growth through empirical data',
    duration: 'Sprint 5 • Ongoing Bi-Weekly Sprints',
    objective: 'Systematically drive down Cost Per Acquisition (CAC), boost conversion rates, and compound recurring lifetime value (LTV).',
    description: 'Growth never stands still. We conduct systematic A/B split tests on headlines, funnels, and keywords to continuously lower CAC, boost average order values, and expand gross margins month-after-month.',
    deliverables: [
      'Bi-Weekly Executive Growth Audits & Spend Pacing Ledgers',
      'Systematic A/B Split-Testing on Hooks, Creatives & Landing Pages',
      'Ongoing SEO Authority Building & Keyword Cluster Expansion',
      'Customer Retention, WhatsApp Win-Back & Referral Workflows',
      'Direct Strategy Reviews with Founder Maitri Mehta'
    ],
    stages: [
      {
        title: 'Weekly Attribution & ROAS Analysis',
        description: 'Dissecting campaign spend efficiency, click-through rates (CTR), cost per qualified lead, and closed revenue yields.'
      },
      {
        title: 'Continuous A/B Conversion Sprints',
        description: 'Testing high-impact variables—call-to-action phrasing, pricing presentation, hero headlines, and checkout steps.'
      },
      {
        title: 'Organic Search Authority Scaling',
        description: 'Publishing targeted programmatic SEO landing pages and acquiring high-relevance domain backlinks.'
      },
      {
        title: 'Retention & Referral Engine',
        description: 'Automating post-delivery nurture emails, customer satisfaction check-ins, Google review requests, and repeat offers.'
      }
    ],
    tools: ['Google Analytics 4', 'Looker Studio', 'Hotjar Heatmaps', 'BigQuery', 'Postmark'],
    verificationGate: 'Bi-weekly performance review with positive ROAS pacing and documented conversion rate uplift reports.',
    icon: 'LineChart'
  }
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // =========================================================================
  // 1. LIVE CLIENT WEBSITES (Requested by User with Live URLs)
  // =========================================================================
  {
    id: 'web-makeuptherapy',
    title: 'Make Up Therapy By Madhu - Luxury Bridal & Beauty Web Portal',
    client: 'Make Up Therapy By Madhu (Founder: Madhu Priya)',
    category: 'web',
    categoryLabel: 'Live Client Website',
    image: '/__l5e/assets-v1/dd844699-e221-427b-8c4e-65154d46464d/site-makeuptherapy.jpg',
    liveUrl: 'https://www.makeuptherapy.in',
    tags: ['Next.js', 'Bridal Booking UI', 'Glamour Aesthetics', 'WhatsApp CRM', 'SEO Optimized'],
    results: '+240% Inbound Bridal Bookings • 99/100 Mobile Speed',
    description: 'Custom-crafted glamorous portfolio and online appointment booking website for premier bridal makeup artist Madhu Priya. Features dynamic lookbooks, instant service quotation, and mobile-optimized bride inquiry routing.'
  },
  {
    id: 'web-astrowithhrishi',
    title: 'Shop At Astro With Hrishi - Vedic Astrology & Spiritual E-Commerce',
    client: 'Astro With Hrishi',
    category: 'web',
    categoryLabel: 'Live Client Website',
    image: '/__l5e/assets-v1/aefcb544-7999-4b89-a9bc-4fdbd041b757/site-shopatastrowithhrishi.jpg',
    liveUrl: 'https://www.shopatastrowithhrishi.com',
    tags: ['E-Commerce', 'Vedic Astrology', 'Razorpay & Stripe', 'Kundali Consultations', 'Fast Checkout'],
    results: '+340% Consultation Bookings • Global NRI Inquiries',
    description: 'Complete digital ecosystem combining high-converting Vedic astrology consultation booking funnels with a premium e-commerce marketplace for energized gemstones, rudraksha, and personalized horoscope reports.'
  },
  {
    id: 'web-superindiainterior',
    title: 'Super India Interior - Luxury Architecture & Living Space Portal',
    client: 'Super India Interior (Founder: Babar Saifi)',
    category: 'web',
    categoryLabel: 'Live Client Website',
    image: '/__l5e/assets-v1/b8138ac3-7b22-4547-909b-a88b9ddbf175/site-superindiainterior.jpg',
    liveUrl: 'https://www.superindiainterior.com',
    tags: ['Luxury Architecture', '3D Project Galleries', 'Turnkey Estimator', 'High-Res CDN', 'Lead Gen'],
    results: '18+ Commercial Contracts Closed • 4.9★ Client Rating',
    description: 'Bespoke architectural & interior design portal engineered for Founder Babar Saifi. Features dynamic 3D rendering project galleries, turnkey estimate calculators, and commercial design proposal generators.'
  },
  {
    id: 'web-abfiinterior',
    title: 'ABFI Interior - Corporate & Turnkey Architecture Portfolio Engine',
    client: 'ABFI Interior (Founder: Usman Ali)',
    category: 'web',
    categoryLabel: 'Live Client Website',
    image: '/__l5e/assets-v1/64c8d801-5cf4-4b47-8387-2c0e6459fdb2/site-abfiinterior.jpg',
    liveUrl: 'https://www.abfiinterior.com',
    tags: ['Corporate Interior', 'Executive Architecture', 'Sub-second Load', 'B2B RFQ Engine'],
    results: '+280% High-Ticket Lead Flow • 1.2s Page Load',
    description: 'Corporate interior architectural showcase engineered for Founder Usman Ali. Delivers ultra-clean minimalist elegance, swift mobile rendering of heavy portfolio imagery, and direct institutional client onboarding.'
  },
  {
    id: 'web-premiumpackco',
    title: 'Premium Pack Co - Industrial Packaging & B2B Product Catalog',
    client: 'Premium Pack Co (Founder: Mayank Arora)',
    category: 'web',
    categoryLabel: 'Live Client Website',
    image: '/__l5e/assets-v1/bf939ff9-cc03-4688-ab4c-e6b9217dbfc5/site-premiumpackco.jpg',
    liveUrl: 'https://www.premiumpackco.com',
    tags: ['B2B Product Catalog', 'Instant Quote Calculator', 'Industrial Packaging', 'Bulk Inquiry RFQ'],
    results: '4.6x B2B Inquiries • Pan-India Factory RFQs',
    description: 'High-capacity industrial catalog website engineered for Founder Mayank Arora. Structures dozens of custom corrugated, eco-friendly, and mono-carton packaging solutions with bulk RFQ and sample dispatch forms.'
  },
  {
    id: 'web-digibasera',
    title: 'DigiBasera - Next-Gen Digital Platform & Marketing Portal',
    client: 'DigiBasera (Founder: Firasat Ali)',
    category: 'web',
    categoryLabel: 'Live Client Website',
    image: '/__l5e/assets-v1/4a6ec3ab-9c14-40e3-8225-0c292923f72e/site-digibasera.jpg',
    liveUrl: 'https://www.digibasera.com',
    tags: ['React Architecture', 'Modern UI/UX', 'Cloud Infrastructure', 'SEO Framework', 'Fluid Animation'],
    results: '+410% Organic Reach • 100% Client Satisfaction',
    description: 'Futuristic digital platform and agency website engineered for Founder Firasat Ali. Built with modern UI micro-interactions, responsive design systems, and rapid cloud deployment.'
  },

  // =========================================================================
  // 2. LOGO DESIGN PROJECTS (4-5 Logos)
  // =========================================================================
  {
    id: 'logo-occohomes',
    title: 'Occo Homes - Luxury Geometric Monogram & Identity',
    client: 'Occo Homes Real Estate',
    category: 'branding',
    categoryLabel: 'Logo & Brand Identity',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1000&auto=format&fit=crop',
    tags: ['Golden Ratio', 'Luxury Monogram', 'Minimalist Serif', 'Brand Guidelines'],
    results: '100% Brand Recall • Architectural Elegance',
    description: 'Prestige geometric monogram crafted with golden ratio symmetry and timeless typography, representing luxury high-rise developments and opulent living.'
  },
  {
    id: 'logo-nexavibe',
    title: 'NexaVibe Audio - Modern Acoustic Tech Emblem',
    client: 'NexaVibe Sound Technologies',
    category: 'branding',
    categoryLabel: 'Logo & Brand Identity',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    tags: ['Vector Waveform', 'Cyber Blue & Violet', 'Hardware Emblem', 'App Iconography'],
    results: 'Awwwards Mobile Identity Nominee',
    description: 'Dynamic neon vector soundwave symbol engineered for next-generation spatial audio technology and smart IoT consumer hardware.'
  },
  {
    id: 'logo-verdant',
    title: 'Verdant Organics - Botanical Eco Brandmark',
    client: 'Verdant Herbal Essentials',
    category: 'branding',
    categoryLabel: 'Logo & Brand Identity',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1000&auto=format&fit=crop',
    tags: ['Eco Botanical', 'Earth Tones', 'Sustainable Packaging', 'Clean Vector'],
    results: 'Featured in Sustainable Packaging Showcase',
    description: 'Clean botanical minimalism crafted with organic geometry and nature-inspired typography, communicating pure sustainability and authenticity.'
  },
  {
    id: 'logo-finpeak',
    title: 'FinPeak Capital - Fiduciary Abstract Monolith Crest',
    client: 'FinPeak Wealth Management',
    category: 'branding',
    categoryLabel: 'Logo & Brand Identity',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop',
    tags: ['Fiscal Trust', 'Geometric Ascent', 'Corporate Navy & Gold', 'Institutional Mark'],
    results: '$40M+ AUM Institutional Trust Achieved',
    description: 'High-authority geometric crest signifying fiscal security, upward portfolio ascent, and enterprise fiduciary stability for private equity clients.'
  },
  {
    id: 'logo-auraluxe',
    title: 'Aura Luxe - Haute Parfumerie & Salon Crest',
    client: 'Aura Luxe International',
    category: 'branding',
    categoryLabel: 'Logo & Brand Identity',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop',
    tags: ['Rose Gold Foil', 'French Typography', 'Luxury Cosmetic Seal', 'Monogram'],
    results: 'Selected for National Luxury Retail Launch',
    description: 'Sleek metallic typography and hand-tuned crest embodying clinical aesthetic precision, Parisian elegance, and high-end salon experience.'
  },

  // =========================================================================
  // 3. VISITING CARDS (5-6 Visiting Cards)
  // =========================================================================
  {
    id: 'card-occohomes',
    title: 'Occo Homes - Gold Foil Letterpress Visiting Card',
    client: 'Occo Homes Executive Suite',
    category: 'visiting-card',
    categoryLabel: 'Visiting Card Design',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1000&auto=format&fit=crop',
    tags: ['600 GSM Cotton Paper', 'Matte Gold Foil', 'Debossed Monogram', 'Gilded Edges'],
    results: 'Supreme Tactile Finish • Executive Impact',
    description: 'Ultra-luxurious dual-sided executive visiting card printed on 600 GSM pure cotton stock with deep letterpress debossing, matte gold foil stamping, and gold gilded bevel edges.'
  },
  {
    id: 'card-studioform',
    title: 'Studio Form - Obsidian Matte Minimalist Architectural Card',
    client: 'Studio Form Architecture',
    category: 'visiting-card',
    categoryLabel: 'Visiting Card Design',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1000&auto=format&fit=crop',
    tags: ['450 GSM Black Stock', 'Spot UV Varnish', 'Swiss Typography', 'Ultra Clean'],
    results: 'Distinctive Monochromatic Presence',
    description: 'Striking monochromatic business card emphasizing spacious negative space, Swiss grid typography, and raised clear spot UV over pitch black velvety texture.'
  },
  {
    id: 'card-pankajpatel',
    title: 'Pankaj Patel Tax - Executive Corporate Card with Dynamic QR',
    client: 'Pankaj Patel Tax Consultant',
    category: 'visiting-card',
    categoryLabel: 'Visiting Card Design',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
    tags: ['Digital QR vCard', 'Royal Navy & Gold', 'Soft-Touch Matte', 'Fiduciary Print'],
    results: '1-Tap Smartphone Contact Saving',
    description: 'Distinguished tax and corporate advisory card integrating custom high-density QR code for instant smartphone address book synchronization and crisp corporate layout.'
  },
  {
    id: 'card-vividvisuals',
    title: 'Vivid Visuals - Duplex Laminated Electric Foil Card',
    client: 'Vivid Visuals Creative Studio',
    category: 'visiting-card',
    categoryLabel: 'Visiting Card Design',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1000&auto=format&fit=crop',
    tags: ['Duplex Paper', 'Holographic Foil', 'Color Core Edge', 'Creative Flare'],
    results: 'Instant Attention at Networking Events',
    description: 'Bold dual-ply laminated creative business card featuring electric cyan core cardstock and iridescent holographic typography that refracts ambient light.'
  },
  {
    id: 'card-artisanwood',
    title: 'Pure Artisan - Botanical Kraft Letterpress Card',
    client: 'Pure Artisan Woodworks',
    category: 'visiting-card',
    categoryLabel: 'Visiting Card Design',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop',
    tags: ['Recycled Kraft 500 GSM', 'Soy Inks', 'Deep Impression', 'Handcrafted'],
    results: '100% Eco-Friendly & Sustainable Finish',
    description: 'Handcrafted card printed on 100% recycled textured kraft stock utilizing non-toxic botanical soy inks and deep vintage platen press relief printing.'
  },
  {
    id: 'card-cybernexa',
    title: 'CyberNexa - Smart NFC Embedded Frosted Card',
    client: 'CyberNexa Tech Labs',
    category: 'visiting-card',
    categoryLabel: 'Visiting Card Design',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop',
    tags: ['NFC Smart Chip', 'Frosted Polymer', 'Instant Web Link', 'Contactless'],
    results: '3,000+ Taps Transferred Seamlessly',
    description: 'Futuristic translucent frosted polymer business card embedded with rewritable NFC chip, letting clients tap any phone to instantly open websites and verified portfolios.'
  },

  // =========================================================================
  // 4. BROCHURES & CATALOGS (3-4 Brochures)
  // =========================================================================
  {
    id: 'brochure-superindia',
    title: 'Super India Interior - Luxury Project Lookbook & Catalogue',
    client: 'Super India Interior',
    category: 'brochure',
    categoryLabel: 'Brochure & Catalog',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop',
    tags: ['28-Page Hardbound', '170 GSM Pearl Art', 'Interior Lookbook', 'Turnkey Finishes'],
    results: 'Showcase in 40+ Luxury High-Rise Inquiries',
    description: 'Opulent editorial architectural catalog showcasing turnkey residential villas, penthouse transformations, modular kitchen systems, and luxury imported materials.'
  },
  {
    id: 'brochure-premiumpack',
    title: 'Premium Pack Co - Industrial Packaging Technical Brochure',
    client: 'Premium Pack Co',
    category: 'brochure',
    categoryLabel: 'Brochure & Catalog',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop',
    tags: ['B2B Manufacturing Guide', 'Flute & GSM Specs', 'Fold-out Technicals', 'Industrial RFQ'],
    results: 'Used at Major Pan-India Packaging Expos',
    description: 'Comprehensive industrial B2B catalog detailing corrugated flute specifications, burst factor tables, customized printing methods, and bulk supply agreements.'
  },
  {
    id: 'brochure-astrowithhrishi',
    title: 'Astro With Hrishi - Vedic Heritage Tri-Fold Spiritual Guide',
    client: 'Astro With Hrishi',
    category: 'brochure',
    categoryLabel: 'Brochure & Catalog',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=1000&auto=format&fit=crop',
    tags: ['Tri-Fold Brochure', 'Gold Foil Motifs', 'Gemstone Science', 'Remedial Astrology'],
    results: '5,000+ Distributed at Spiritual Seminars',
    description: 'Lavish gold-embossed tri-fold brochure breaking down planetary transits, certified Vedic gemstone therapy, Kundali dosha remedies, and consultation tiers.'
  },
  {
    id: 'brochure-enterprisetech',
    title: 'Enterprise Tech Solutions - Corporate Capabilities Profile',
    client: 'Apex Enterprise Group',
    category: 'brochure',
    categoryLabel: 'Brochure & Catalog',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop',
    tags: ['16-Page Saddle Stitch', 'SLA Frameworks', 'Cloud Architecture', 'B2B Pitch Deck'],
    results: 'Facilitated Enterprise Multi-Year Contracts',
    description: 'Authoritative corporate capabilities deck and print brochure presenting cloud consulting services, cybersecurity infrastructure, and SLA frameworks to Fortune-500 executives.'
  },

  // =========================================================================
  // 5. BANNERS (3-4 Banners - Web & Large Format)
  // =========================================================================
  {
    id: 'banner-makeuptherapy',
    title: 'Make Up Therapy - High-Glamour Bridal Season Web Banner',
    client: 'Make Up Therapy By Madhu',
    category: 'banners',
    categoryLabel: 'Web & Event Banners',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop',
    tags: ['Widescreen Hero Banner', 'High Glamour', 'Bridal Campaign', 'WhatsApp CTA'],
    results: '4.8% Click-Through Rate • 120+ Bookings Captured',
    description: 'High-converting widescreen promotional banner deployed across website hero sections and digital wedding ad networks, featuring vivid bridal imagery and instant booking triggers.'
  },
  {
    id: 'banner-premiumpack',
    title: 'Premium Pack Co - Industrial Exhibition Stall & Flex Banner',
    client: 'Premium Pack Co',
    category: 'banners',
    categoryLabel: 'Web & Event Banners',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000&auto=format&fit=crop',
    tags: ['10x8ft Large Format', 'High-Res Flex Print', 'Exhibition Roll-up', 'Factory Credentials'],
    results: 'Anchor Display at National Trade Expo',
    description: 'Large-scale high-resolution trade convention flex banners and retractable roll-up displays designed for pan-India packaging conventions and manufacturer expos.'
  },
  {
    id: 'banner-superindia',
    title: 'Super India Interior - Backlit LED Showroom Facade Banner',
    client: 'Super India Interior',
    category: 'banners',
    categoryLabel: 'Web & Event Banners',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop',
    tags: ['Backlit LED Signage', 'Architectural Renders', 'Outdoor Facade', 'Ultra Sharp'],
    results: 'Noticeable Footfall Spike to Experience Center',
    description: 'Architectural streetfront illuminated display banner highlighting hyper-realistic 3D interior renders, lighting warmth, and turnkey renovation authority.'
  },
  {
    id: 'banner-finpeak',
    title: 'FinPeak Wealth - Programmatic Google Display Banner Suite',
    client: 'FinPeak Growth Technologies',
    category: 'banners',
    categoryLabel: 'Web & Event Banners',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    tags: ['Google Display Network', 'Leaderboard 728x90', 'Square 300x250', 'Skyscraper 160x600'],
    results: '5.2x Verified ROAS Across Finance Portals',
    description: 'Cohesive programmatic display ad banner suite crafted in standard IAB responsive sizes for high-CTR retargeting campaigns across high-net-worth finance portals.'
  },

  // 6. SOCIAL MEDIA POSTS & VIDEOS
  {
    id: 'social-ganesh',
    title: "Ganesh Chaturthi Festival Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_ganesh,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Ganesh Chaturthi Festival Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-diwali',
    title: "Diwali Festival of Lights Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_diwali,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Diwali Festival of Lights Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-holi',
    title: "Holi Festival of Colours Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_holi,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Holi Festival of Colours Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-navratri',
    title: "Navratri Garba Festival Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_navratri,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Navratri Garba Festival Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-dussehra',
    title: "Dussehra Victory Celebration Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_dussehra,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Dussehra Victory Celebration Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-janmashtami',
    title: "Janmashtami Divine Blessings Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_janmashtami,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Janmashtami Divine Blessings Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-rakhi',
    title: "Raksha Bandhan Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_rakhi,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Raksha Bandhan Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-eid',
    title: "Eid Mubarak Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_eid,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Eid Mubarak Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-christmas',
    title: "Merry Christmas Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_christmas,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Merry Christmas Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-newyear',
    title: "Happy New Year 2027 Corporate Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_newyear,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Happy New Year 2027 Corporate Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-independence',
    title: "Independence Day Digital India Greeting",
    client: "Festival Wishing",
    category: 'social',
    categoryLabel: 'Festival Wishing Post',
    image: socialImg_independence,
    tags: ["Festival Post", 'Instagram & Facebook', 'Custom Design'],
    results: 'High Engagement • Strong Brand Recall',
    description: "Independence Day Digital India Greeting designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-bridal-offer',
    title: "Bridal Bookings Open Promotion",
    client: "Make Up Therapy By Madhu",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_bridal_offer,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Bridal Bookings Open Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-interior-promo',
    title: "Dream Interiors Turnkey Delivery Promotion",
    client: "Super India Interior",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_interior_promo,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Dream Interiors Turnkey Delivery Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-astro-offer',
    title: "Energised Crystals 20% Off Promotion",
    client: "Shop At Astro With Hrishi",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_astro_offer,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Energised Crystals 20% Off Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-packaging',
    title: "Custom Packaging Bulk Orders Promotion",
    client: "Premium Pack Co",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_packaging,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Custom Packaging Bulk Orders Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-digital-marketing',
    title: "Grow Your Business Online Promotion",
    client: "DigiBasera",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_digital_marketing,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Grow Your Business Online Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-website-offer',
    title: "Website in 7 Days Launch Offer",
    client: "SMD Nexa Solution",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_website_offer,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Website in 7 Days Launch Offer designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-restaurant',
    title: "Weekend Combo Offer Food Promotion",
    client: "Restaurant Client",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_restaurant,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "Weekend Combo Offer Food Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-realestate',
    title: "2 & 3 BHK Homes Booking Open Promotion",
    client: "Real Estate Client",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_realestate,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "2 & 3 BHK Homes Booking Open Promotion designed by SMD Nexa Solution for social media."
  },
  {
    id: 'social-gym',
    title: "New Year Gym Membership Offer",
    client: "Fitness Client",
    category: 'social',
    categoryLabel: 'Business Promotion Post',
    image: socialImg_gym,
    tags: ["Business Promotion", 'Instagram & Facebook', 'Custom Design'],
    results: 'More Enquiries • Higher Reach',
    description: "New Year Gym Membership Offer designed by SMD Nexa Solution for social media."
  },
  {
    id: 'video-diwali',
    title: "Diwali Festival Video for Business",
    client: 'Festival Video Series',
    category: 'video',
    categoryLabel: 'AI Festival Video',
    mediaType: 'video',
    image: socialImg_diwali,
    videoUrl: videoDiwali.url,
    tags: ['AI Video', 'Festival Reel', 'Instagram Reels'],
    results: 'Reel-Ready • Animated Greeting',
    description: "Diwali Festival Video for Business \u2014 animated AI reel for Instagram and WhatsApp status."
  },
  {
    id: 'video-holi',
    title: "Holi Festival Video for Business",
    client: 'Festival Video Series',
    category: 'video',
    categoryLabel: 'AI Festival Video',
    mediaType: 'video',
    image: socialImg_holi,
    videoUrl: videoHoli.url,
    tags: ['AI Video', 'Festival Reel', 'Instagram Reels'],
    results: 'Reel-Ready • Animated Greeting',
    description: "Holi Festival Video for Business \u2014 animated AI reel for Instagram and WhatsApp status."
  },

  // =========================================================================
  // 7. SEO RELATED PROOF & RANK-1 GRAPHICS (5-6 SEO Related Images)
  // =========================================================================
  {
    id: 'seo-gscgrowth',
    title: 'Google Search Console - +350K Organic Impression Surge',
    client: 'Apex Global & Client Retainers',
    category: 'seo',
    categoryLabel: 'SEO Keyword & Traffic Growth',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    tags: ['Google Search Console', 'Organic Impressions', 'Click-Through Surge', 'Technical SEO'],
    results: '+350,000 Organic Impressions • 8.4% Average CTR',
    description: 'Google Search Console verified performance graph exhibiting continuous upward trajectory in organic impressions and search clicks over 180 days of schema optimization.'
  },
  {
    id: 'seo-rank1serp',
    title: 'Rank #1 Google SERP Positions for 48 High-Commercial Keywords',
    client: 'Lumina Aesthetic Clinic',
    category: 'seo',
    categoryLabel: 'SEO Keyword & Traffic Growth',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop',
    tags: ['SERP Dominance', 'Ahrefs Tracking', 'Rank 1 Keywords', 'High Commercial Intent'],
    results: '#1 Ranking for 48 High-Value Keywords',
    description: 'Ahrefs and SEMrush keyword audit verifying position 1.0 dominance for premier cosmetic and surgical procedures across target metropolitan search corridors.'
  },
  {
    id: 'seo-googlemaps3pack',
    title: 'Google Business Profile - Local 3-Pack Maps Dominance',
    client: 'Super India Interior & Make Up Therapy',
    category: 'seo',
    categoryLabel: 'SEO Keyword & Traffic Growth',
    image: 'https://images.unsplash.com/photo-1524850011238-e3d235c7d4c9?q=80&w=1000&auto=format&fit=crop',
    tags: ['Local SEO', 'Google Maps 3-Pack', 'Geo-Tagging', 'Review Acceleration'],
    results: '+480% Phone Calls & Direct Direction Requests',
    description: 'Local map pack rankings verification with verified Google reviews, optimized geo-tags, and top 3 placement across a 15km commercial service radius.'
  },
  {
    id: 'seo-corewebvitals',
    title: 'Core Web Vitals - 100/100 Google Lighthouse Scorecard',
    client: 'DigiBasera & ABFI Interior',
    category: 'seo',
    categoryLabel: 'SEO Keyword & Traffic Growth',
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1000&auto=format&fit=crop',
    tags: ['Core Web Vitals', '0.6s LCP', 'Zero CLS', 'Lighthouse 100/100'],
    results: '0.6s LCP • 0 Cumulative Layout Shift (CLS)',
    description: 'Comprehensive Google PageSpeed Insights & Lighthouse verification reporting perfect 100/100 scores in Performance, Accessibility, Best Practices, and SEO.'
  },
  {
    id: 'seo-backlinksdr',
    title: 'High-Authority Backlink Acquisition & Domain Rating Spike',
    client: 'FinPeak SaaS & E-Commerce Retainers',
    category: 'seo',
    categoryLabel: 'SEO Keyword & Traffic Growth',
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop',
    tags: ['Ahrefs DR Spike', 'White-Hat Backlinks', 'Contextual PR', 'High Tier-1 Publications'],
    results: 'Domain Rating Grew from 12 to 44 • 180+ DoFollow Links',
    description: 'Targeted editorial backlink building campaign acquiring contextual links from tier-1 industry trade journals, establishing permanent search engine trust.'
  },
  {
    id: 'seo-organicrevenue',
    title: 'E-Commerce Organic Revenue & Non-Brand Traffic Breakdown',
    client: 'Astro With Hrishi & Retailers',
    category: 'seo',
    categoryLabel: 'SEO Keyword & Traffic Growth',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1000&auto=format&fit=crop',
    tags: ['GA4 Revenue Tracking', 'Non-Brand Traffic', 'E-Commerce Organic ROI', 'Conversion Funnel'],
    results: '+290% Organic Revenue YoY • 62% Non-Brand Traffic',
    description: 'Google Analytics 4 revenue report proving sustainable month-over-month growth in organic non-brand visitors directly converting into paid transactions.'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'client-ahajoliya-jikin',
    name: 'Ahajoliya Jikin',
    role: 'CEO & Founder',
    company: 'Madhav Plasto Mould',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop',
    content: 'Madhav plasto mould is very supar quality mould and very different work to tha standard ☺',
    rating: 5,
    highlight: 'Super Quality & Standard Work',
    serviceCategory: 'Website Development',
    isRealClient: true,
  },
  {
    id: 'client-makeup-therapy',
    name: 'Madhu Priya',
    role: 'Founder & Lead MUA',
    company: 'Make Up Therapy By Madhu',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop',
    content: 'SMD Nexa Solution designed and developed an absolutely stunning website for Make Up Therapy By Madhu. The visual aesthetics, smooth mobile booking interface, and bridal showcase gallery brought a direct surge in inquiries. Maitri Mehta’s execution was top-notch!',
    rating: 5,
    highlight: 'Bespoke Beauty & Bridal Website',
    serviceCategory: 'Website Development',
    isRealClient: true,
  },
  {
    id: 'client-super-india-interior',
    name: 'Babar Saifi',
    role: 'Founder',
    company: 'Super India Interior',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=250&auto=format&fit=crop',
    content: 'Our interior design projects required a luxury, high-speed website to exhibit our commercial and residential transformations. SMD Nexa Solution created a fast, visually captivating portal with interactive quote requests that our clients love.',
    rating: 5,
    highlight: 'Luxury Interior Showcase Portal',
    serviceCategory: 'Website Development',
    isRealClient: true,
  },
  {
    id: 'client-abfi-interior',
    name: 'Usman Ali',
    role: 'Founder',
    company: 'ABFI Interior',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=250&auto=format&fit=crop',
    content: 'The custom corporate website engineered by SMD Nexa Solution for ABFI Interior perfectly conveys our architectural elegance. From portfolio speed to clean client inquiry routing, it gives our brand undeniable authority in the luxury interior space.',
    rating: 5,
    highlight: 'Architectural Portfolio & Lead Engine',
    serviceCategory: 'Website Development',
    isRealClient: true,
  },
  {
    id: 'client-premium-pack-co',
    name: 'Mayank Arora',
    role: 'Founder',
    company: 'Premium Pack Co',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=250&auto=format&fit=crop',
    content: 'We needed a modern B2B packaging catalog website for Premium Pack Co. SMD Nexa Solution structured our extensive manufacturing product line into a lightning-fast catalog with instant quotation triggers. Our B2B inquiries have expanded substantially!',
    rating: 5,
    highlight: 'High-Converting B2B Catalog Website',
    serviceCategory: 'Website Development',
    isRealClient: true,
  },
  {
    id: 'client-digibasera',
    name: 'Firasat Ali',
    role: 'Founder',
    company: 'DigiBasera',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=250&auto=format&fit=crop',
    content: 'Working with Maitri Mehta and the SMD Nexa Solution squad for the DigiBasera platform website was a seamless experience. They delivered clean code, contemporary UI/UX, and flawless responsive layouts with zero downtime. Highly recommended!',
    rating: 5,
    highlight: 'Modern Platform Architecture & Web',
    serviceCategory: 'Website Development',
    isRealClient: true,
  },
  {
    id: 'client-pankaj-patel-tax',
    name: 'Pankaj Patel',
    role: 'Founder & Senior Tax Advisor',
    company: 'Pankaj Patel Tax Consultant',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop',
    content: 'SMD Nexa Solution designs all our financial advisory and taxation social media posts, carousels, and seasonal creatives. The graphics are sharp, informative, and authoritative, helping us consistently attract high-intent tax consultation clients.',
    rating: 5,
    highlight: 'High-Authority Tax Social Media Creatives',
    serviceCategory: 'Social Media Post & Design',
    isRealClient: true,
  },
  {
    id: 'client-occo-homes',
    name: 'Executive Leadership',
    role: 'Founding Team',
    company: 'Occo Homes',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=250&auto=format&fit=crop',
    content: 'The luxury visiting card design and corporate stationery crafted for Occo Homes by SMD Nexa Solution embodies pure refinement. Minimalist typography, premium print finish specifications, and an executive presence that leaves a lasting impression.',
    rating: 5,
    highlight: 'Luxury Visiting Card & Corporate Print',
    serviceCategory: 'Visiting Card & Brand Identity',
    isRealClient: true,
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What sets SMD Nexa Solution apart from traditional digital agencies?',
    answer: 'We operate as your dedicated growth engineering partner, not just a service vendor. Founded by Maitri Mehta, we fuse modern web engineering (sub-second load speeds, clean React/Next.js architectures) with ruthless performance marketing. We do not hide behind vanity impressions—we align every campaign directly to revenue, pipeline velocity, and measurable ROAS.'
  },
  {
    id: 'faq-2',
    question: 'How quickly can you launch my new website or marketing campaign?',
    answer: 'Our agile sprint timeline typically delivers custom high-performance landing pages in 7 to 10 days, comprehensive corporate websites in 2 to 4 weeks, and targeted ad campaigns within 48 to 72 hours of asset approval. We share live staging environments so you witness progress in real time.'
  },
  {
    id: 'faq-3',
    question: 'What technologies and frameworks does your engineering team build with?',
    answer: 'We build with cutting-edge, production-tested stacks including React, Next.js, TypeScript, Tailwind CSS, Node.js, and headless CMS integrations (Sanity, Strapi, WordPress REST). Our architectures achieve 95+ Google Lighthouse scores, instant mobile load speeds, and enterprise-level security.'
  },
  {
    id: 'faq-4',
    question: 'How do you structure pricing and project proposals?',
    answer: 'We offer tailored fixed-price milestone packages for custom web design, development, and branding, as well as transparent monthly growth retainers for integrated SEO, PPC, and social media management. Every proposal clearly delineates exact deliverables, milestones, and KPI goals—with zero hidden fees.'
  },
  {
    id: 'faq-5',
    question: 'Is founder Maitri Mehta directly involved in client projects?',
    answer: 'Yes, 100%. Founder Maitri Mehta personally leads the initial discovery audit, strategic growth roadmap formulation, and ongoing quality assurance checks for every partner engagement. You always have direct executive access rather than being handed off to junior coordinators.'
  },
  {
    id: 'faq-6',
    question: 'Do I own 100% of the website code, design assets, and ad accounts?',
    answer: 'Yes, absolutely. You retain 100% full intellectual property ownership of all custom source code, vector Figma design files, graphic assets, and ad account setups. We never lock clients into proprietary closed ecosystems.'
  },
  {
    id: 'faq-7',
    question: 'How do you measure and report progress during active campaigns?',
    answer: 'You receive access to a real-time analytics dashboard tracking sessions, conversion events, keyword rankings, and ad spend ROI. Additionally, we conduct bi-weekly strategic sync calls and deliver executive summary digests with actionable takeaways.'
  },
  {
    id: 'faq-8',
    question: 'How do we get started with SMD Nexa Solution?',
    answer: 'Simply click "Let\'s Talk" or "Request a Proposal", fill out your basic project details, or reach out to us directly via phone (+91 8460107287) or email (smdnexasolution@gmail.com). We will schedule a free 30-minute discovery call within 24 hours.'
  }
];

export const PARTNER_BRANDS = [
  { name: 'Make Up Therapy By Madhu', category: 'Beauty & Bridal Website' },
  { name: 'Super India Interior', category: 'Interior Design Website' },
  { name: 'ABFI Interior', category: 'Architectural Website' },
  { name: 'Premium Pack Co', category: 'Packaging B2B Website' },
  { name: 'DigiBasera', category: 'Digital Platform Website' },
  { name: 'Pankaj Patel Tax Consultant', category: 'Financial Social Media' },
  { name: 'Occo Homes', category: 'Luxury Brand Identity' },
  { name: 'Apex Global', category: 'Logistics Portal' },
  { name: 'Lumina Clinic', category: 'Healthcare SEO' },
  { name: 'FinPeak Wealth', category: 'FinTech Growth' }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter Launchpad',
    tagline: 'Perfect for startups & local businesses needing a fast, high-converting digital foundation.',
    badge: 'Fast Launch',
    popular: false,
    priceMonthly: '₹24,999',
    priceOneTime: '₹44,999',
    period: 'per month',
    description: 'A focused sprint delivering a modern, high-speed custom web presence with foundational SEO and local search ranking setup.',
    features: [
      'Custom React/Next.js Landing Page or 5-Page Web Architecture',
      'Ultra-Fast Sub-second Loading Speed (< 1.2s)',
      '100% Mobile & Tablet Responsive Layout',
      'Basic On-Page SEO & Meta Architecture',
      'Google Search Console & Analytics 4 Setup',
      'Lead Capture Forms with Direct Email/WhatsApp Routing',
      'Free SSL & High-Security Deployment',
      'Founder Maitri Mehta Quality Review'
    ],
    deliverables: [
      'Live Staging Link in 5 Days',
      'Production Launch in 10-14 Days',
      '30-Day Post-Launch Maintenance'
    ],
    ctaText: 'Start with Launchpad'
  },
  {
    id: 'growth',
    name: 'Growth Accelerator',
    tagline: 'Our flagship revenue package: integrated custom web engineering + performance marketing + technical SEO.',
    badge: 'Most Popular',
    popular: true,
    priceMonthly: '₹54,999',
    priceOneTime: '₹99,999',
    period: 'per month',
    description: 'Designed for ambitious brands ready to scale acquisition, dominate organic search, and run profitable ad campaigns.',
    features: [
      'Complete Custom Full-Stack Web Application / Corporate Site (Up to 12 Pages)',
      'Headless CMS or E-Commerce Architecture (Payment Gateway Included)',
      'Advanced Technical SEO, Schema Markup & Core Web Vitals Optimization',
      'High-ROAS Google Search & Meta Ad Campaign Engineering',
      'High-Converting Creative Ad Copies & Graphic Variations',
      'Real-Time Live Analytics KPI Telemetry Dashboard',
      'A/B Split Testing & Conversion Rate Optimization (CRO)',
      'Bi-Weekly Strategic Growth Sync Call with Founder Maitri Mehta'
    ],
    deliverables: [
      'Continuous Bi-Weekly Sprints',
      'Dedicated Slack / WhatsApp VIP Channel',
      'Complete IP & Code Ownership'
    ],
    ctaText: 'Scale with Growth Accelerator'
  },
  {
    id: 'enterprise',
    name: 'Enterprise Dominance',
    tagline: 'Custom-built dedicated squad for market leaders and high-volume corporate organizations.',
    badge: 'Custom Architecture',
    popular: false,
    priceMonthly: '₹1,24,999',
    priceOneTime: 'Custom Quote',
    period: 'per month',
    description: 'Full-spectrum bespoke engineering, omni-channel acquisition funnels, international SEO, and dedicated priority support.',
    features: [
      'Bespoke Enterprise Web & SaaS Architecture with Microservices / Cloud APIs',
      'Multi-Market & International Multilingual SEO Structure',
      'Omni-Channel Performance Ad Engine (Google, Meta, LinkedIn, YouTube)',
      'Custom Interactive Funnels, Calculators & Web Portals',
      '24/7 Priority SLA & Dedicated Senior Engineering Squad',
      'Advanced Server Infrastructure & Edge CDN Optimization',
      'Weekly Executive Leadership Reviews with Managing Director Maitri Mehta',
      'Custom SLA & Guaranteed Uptime Compliance'
    ],
    deliverables: [
      'Dedicated Project Manager & Lead Architect',
      'Unlimited Revisions during Active Sprints',
      'Comprehensive IP, Repositories & Vector Assets'
    ],
    ctaText: 'Request Enterprise Consultation'
  }
];

export const PRICING_ADDONS: PricingAddon[] = [
  {
    id: 'cro-audit',
    name: 'Full Conversion Rate Optimization (CRO) Audit',
    price: '₹14,999',
    description: 'Heatmap session recording analysis, user drop-off telemetry, and high-impact UX UI friction removal roadmap.',
    icon: 'BarChart3'
  },
  {
    id: 'seo-sprint',
    name: 'Rapid Technical SEO & Authority Backlink Sprint',
    price: '₹22,500',
    description: 'Fixing all indexation hurdles, Core Web Vitals, high-DR backlink placements, and keyword cluster targeting.',
    icon: 'Search'
  },
  {
    id: 'ecommerce-cart',
    name: 'Advanced E-Commerce & Checkout Optimization',
    price: '₹29,999',
    description: 'Custom Shopify / WooCommerce / Headless cart integration, 1-click checkout, and abandoned cart recovery sequences.',
    icon: 'ShoppingBag'
  },
  {
    id: 'branding-kit',
    name: 'Complete Corporate Brand Identity System',
    price: '₹19,999',
    description: 'Vector logo guidelines, typography hierarchy, UI design tokens, brand book, and print-ready business stationery.',
    icon: 'Sparkles'
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'fullstack-react-dev',
    title: 'Senior Full-Stack Web Engineer (React / Next.js / Node)',
    department: 'Engineering',
    location: 'Remote / Halol Hub',
    type: 'Full-time',
    experience: '3+ Years',
    compensation: '₹8,00,000 - ₹15,00,000 PA + Performance Equity',
    description: 'Lead modern web builds, craft buttery-smooth UI interactions, architect scalable backends, and maintain 99.9% uptime for global enterprise clients.',
    requirements: [
      'Strong mastery over React, TypeScript, Next.js (App Router), and Tailwind CSS',
      'Proficiency in REST/GraphQL APIs, Node.js, and relational/document databases',
      'Proven portfolio of responsive, ultra-fast web apps with 90+ Google Lighthouse scores',
      'Passion for direct client impact, clean code, and engineering velocity'
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vercel']
  },
  {
    id: 'performance-marketer',
    title: 'Performance Marketing Specialist & Media Buyer',
    department: 'Marketing',
    location: 'Remote (India)',
    type: 'Full-time',
    experience: '2+ Years',
    compensation: '₹6,00,000 - ₹12,00,000 PA + RoAS Incentives',
    description: 'Own paid ad acquisition across Meta Ads (Facebook & Instagram), Google Search/PMax, and LinkedIn Ads, managing budgets with rigorous ROAS targets.',
    requirements: [
      'Proven track record of managing ₹5L+ monthly ad spend profitably',
      'Deep expertise in Meta Pixel, CAPI, Google Ads Conversion tracking, and GA4 telemetry',
      'Hands-on creative copywriting, A/B ad creative testing, and CRO landing page alignment',
      'Data-driven decision making with weekly cohort ROI reporting'
    ],
    skills: ['Meta Ads', 'Google Ads', 'GA4', 'CRO', 'Attribution Modeling', 'Copywriting']
  },
  {
    id: 'technical-seo-growth',
    title: 'Technical SEO Strategist & Growth Marketer',
    department: 'Marketing',
    location: 'Remote',
    type: 'Full-time',
    experience: '2+ Years',
    compensation: '₹5,00,000 - ₹9,50,000 PA',
    description: 'Drive organic search dominance for client portals through programmatic SEO, Core Web Vitals optimization, entity search architectures, and authoritative link engineering.',
    requirements: [
      'Expertise in Screaming Frog, Ahrefs, SEMrush, and Google Search Console',
      'Understanding of Schema.org structured data, international hreflang, and JavaScript rendering',
      'Track record of taking non-ranking domains to top 3 SERP positions',
      'Content cluster architecture and search intent mapping'
    ],
    skills: ['Technical SEO', 'Schema Markup', 'Search Console', 'Ahrefs', 'Content Clusters']
  },
  {
    id: 'ui-ux-designer',
    title: 'Lead UI/UX & Product Visual Designer',
    department: 'Design',
    location: 'Remote / Hybrid',
    type: 'Full-time',
    experience: '2+ Years',
    compensation: '₹6,00,000 - ₹11,00,000 PA',
    description: 'Create high-converting, modern design systems in Figma. Balance visual aesthetics with mathematical spacing, conversion psychology, and seamless developer handoff.',
    requirements: [
      'Exceptional Figma portfolio demonstrating SaaS dashboards, luxury landing pages, and responsive mobile UX',
      'Knowledge of atomic design tokens, micro-interactions, and motion design prototypes',
      'Strong typography, color harmony, and visual rhythm instincts',
      'Empathy for end-users and alignment with business KPIs'
    ],
    skills: ['Figma', 'UI/UX Design', 'Design Systems', 'Prototyping', 'Wireframing']
  },
  {
    id: 'client-strategist',
    title: 'Business Development & Growth Consultant',
    department: 'Operations',
    location: 'Halol, Gujarat / Remote',
    type: 'Full-time',
    experience: '1-3 Years',
    compensation: '₹4,50,000 - ₹8,50,000 PA + High Uncapped Commission',
    description: 'Spearhead enterprise client outreach, conduct discovery audits with founder Maitri Mehta, and tailor high-value digital acceleration proposals.',
    requirements: [
      'Impeccable communication in English (written and spoken) and executive presence',
      'Prior experience in B2B digital agency sales or SaaS consultative selling',
      'Ability to understand client pain points and map them to technical solutions',
      'Self-driven pipeline management and deal closure abilities'
    ],
    skills: ['B2B Sales', 'Consultative Selling', 'Proposal Crafting', 'CRM Management']
  }
];

export const DEFAULT_FOUNDER_INFO: FounderInfo = {
  name: 'Maitri Mehta',
  role: 'Founder, Managing Director & Main Designer',
  image: founderMaitriImg,
  bio: 'Leading SMD Nexa Solution’s vision with direct client accountability as Founder & Main Designer. Personally guides brand identity, creative UI/UX systems, architectural quality, and milestone delivery.',
  philosophy: 'We reject sluggish agency timelines and vanity impressions. Every platform, user experience, and growth campaign is engineered for commercial velocity, radical transparency, and tangible business scaling.',
  phone: '8460107287',
  email: 'smdnexasolution@gmail.com',
  highlights: [
    'Direct Founder Strategic Consultation & Oversight',
    'Main Designer & Creative Direction for UI/UX Systems',
    'Architectural Code Reviews & Production Standards',
    'High-ROAS Ad Funnels & Attribution Models',
    '100% Client IP Ownership & Long-Term Partnerships'
  ]
};

export const DEFAULT_COFOUNDER_INFO: CoFounderInfo = {
  isPublished: false,
  name: 'Keval Patel',
  role: 'Co-Founder & Chief Operating Officer',
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
  bio: 'Co-directs SMD Nexa Solution’s global project delivery, client operations, and technical infrastructure. Champions high-velocity engineering, streamlined delivery sprints, and flawless quality execution.',
  philosophy: 'Operational discipline is what turns ambitious visions into high-impact reality. We eliminate bottlenecks so our partners experience seamless, predictable growth.',
  phone: '8460107287',
  email: 'smdnexasolution@gmail.com',
  highlights: [
    'Scalable Operations & Sprint Delivery',
    'Cross-Functional Engineering Architecture',
    'Enterprise SLA Guarantees & Client Growth',
    'Technical Excellence & Security Standards'
  ]
};

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'maitri-mehta',
    name: 'Maitri Mehta',
    role: 'Founder, Managing Director & Main Designer',
    department: 'Leadership',
    bio: 'Leading SMD Nexa Solution’s vision with direct client accountability as Founder and Main Designer. Personally guides brand aesthetics, UI/UX systems, architectural quality standards, and milestone delivery.',
    image: founderMaitriImg,
    specialties: ['Main Designer & UI/UX', 'Enterprise Strategy', 'Brand Identity', 'Full-Stack Architecture'],
    featured: true
  },
  {
    id: 'aarav-sharma',
    name: 'Aarav Sharma',
    role: 'Lead Full-Stack & Cloud Architect',
    department: 'Engineering',
    bio: 'Specializes in high-velocity React, Next.js, and cloud backend engineering. Focuses on sub-second Core Web Vitals and resilient microservices.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    specialties: ['React / Next.js', 'TypeScript', 'Cloud Infrastructure']
  },
  {
    id: 'priya-patel',
    name: 'Priya Patel',
    role: 'Head of UI/UX & Design Systems',
    department: 'Design',
    bio: 'Crafts research-backed user journeys, interactive Figma prototypes, and modular design systems grounded in conversion psychology.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
    specialties: ['Figma Design Systems', 'User Research', 'CRO & Wireframing']
  },
  {
    id: 'rohan-desai',
    name: 'Rohan Desai',
    role: 'Head of Performance Marketing',
    department: 'Growth',
    bio: 'Drives high-ROAS paid media campaigns across Meta, Google Ads, and LinkedIn. Master of attribution modeling and creative testing funnels.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    specialties: ['Meta & Google Ads', 'Funnel Optimization', 'Attribution Analytics']
  },
  {
    id: 'ananya-iyer',
    name: 'Ananya Iyer',
    role: 'Senior AI & Automation Engineer',
    department: 'Engineering',
    bio: 'Develops enterprise workflow automations, custom AI agents, and seamless CRM integrations that eliminate repetitive manual business friction.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80',
    specialties: ['Workflow Automation', 'AI Integration', 'CRM Pipelines']
  },
  {
    id: 'kavita-joshi',
    name: 'Kavita Joshi',
    role: 'Lead Technical SEO Strategist',
    department: 'Growth',
    bio: 'Orchestrates comprehensive technical SEO audits, schema architecture, and programmatic content engines to capture high-intent organic rankings.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    specialties: ['Core Web Vitals SEO', 'Semantic Schema', 'Keyword Authority']
  }
];

