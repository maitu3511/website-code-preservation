import { COMPANY_INFO, SERVICES, FAQS, PRICING_PLANS } from '../data';
import { BreadcrumbItem } from '../components/SEO';

const SITE_URL = 'https://smdnexasolution.com';
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80';

// Global Organization & ProfessionalService Schema
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#organization`,
  name: COMPANY_INFO.name,
  alternateName: ['SMD Nexa', 'SMD Nexa Solution Agency'],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  image: DEFAULT_IMAGE,
  description:
    'Full-service digital engineering, web development, SEO, and performance marketing agency founded by Maitri Mehta in Halol, Gujarat, scaling global brands with high ROI.',
  founder: {
    '@type': 'Person',
    name: COMPANY_INFO.founder,
    jobTitle: COMPANY_INFO.founderRole,
    url: `${SITE_URL}/#about`,
    sameAs: [
      COMPANY_INFO.instagramUrl,
      COMPANY_INFO.facebookUrl,
    ],
  },
  telephone: `+91-${COMPANY_INFO.phone}`,
  email: COMPANY_INFO.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Halol',
    addressRegion: 'Gujarat',
    addressCountry: 'India',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 22.4975,
    longitude: 73.4422,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  priceRange: '₹₹ - ₹₹₹',
  currenciesAccepted: 'INR, USD',
  paymentAccepted: 'Cash, Credit Card, Bank Transfer, UPI',
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'United Arab Emirates' },
    { '@type': 'Country', name: 'Australia' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Digital Transformation & Growth Services',
    itemListElement: SERVICES.slice(0, 10).map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.title,
        description: s.shortDesc,
      },
    })),
  },
  sameAs: [
    COMPANY_INFO.facebookUrl,
    COMPANY_INFO.instagramUrl,
    COMPANY_INFO.threadsUrl,
  ],
};

// Global WebSite Schema
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: COMPANY_INFO.name,
  description: COMPANY_INFO.tagline,
  publisher: {
    '@id': `${SITE_URL}/#organization`,
  },
};

// FAQ Schema for Homepage / FAQ Section
export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};

// Page-specific SEO Configurations
export interface PageSEOConfig {
  title: string;
  description: string;
  keywords: string[];
  canonicalUrl: string;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  breadcrumbs: BreadcrumbItem[];
  structuredData: Record<string, any>[];
}

export const PAGE_SEO: Record<string, PageSEOConfig> = {
  home: {
    title: 'SMD Nexa Solution | Web Development, Performance Marketing & SEO Agency',
    description:
      'SMD Nexa Solution is an elite web development, SEO, and performance marketing agency founded by Maitri Mehta. We build sub-second web platforms, high-ROAS ad campaigns, and 24/7 AI automations that scale businesses.',
    keywords: [
      'SMD Nexa Solution',
      'digital marketing agency Ahmedabad',
      'web development company India',
      'best SEO agency Ahmedabad',
      'performance marketing agency',
      'custom React website development',
      'Next.js web developers',
      'UI UX design agency',
      'Maitri Mehta founder',
      'high ROAS Meta Google Ads',
      'AI workflow automation agency',
      'conversion rate optimization CRO',
    ],
    canonicalUrl: `${SITE_URL}/`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    breadcrumbs: [{ name: 'Home', item: `${SITE_URL}/` }],
    structuredData: [
      websiteSchema,
      organizationSchema,
      faqSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'AggregateRating',
        itemReviewed: {
          '@type': 'ProfessionalService',
          name: COMPANY_INFO.name,
          telephone: `+91-${COMPANY_INFO.phone}`,
        },
        ratingValue: '4.9',
        bestRating: '5',
        worstRating: '1',
        ratingCount: '148',
      },
    ],
  },

  about: {
    title: 'About Us | SMD Nexa Solution - Led by Founder Maitri Mehta',
    description:
      'Discover the story behind SMD Nexa Solution, founded by Maitri Mehta. Learn about our digital velocity, core engineering values, executive accountability, and proven track record of igniting global brands.',
    keywords: [
      'About SMD Nexa Solution',
      'Maitri Mehta Founder SMD Nexa',
      'digital agency team Ahmedabad',
      'software development agency values',
      'web engineering company history',
      'Maitri Mehta digital marketing',
      'experienced web developers India',
    ],
    canonicalUrl: `${SITE_URL}/#about`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'About Us', item: `${SITE_URL}/#about` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About SMD Nexa Solution',
        description:
          'Founded by Maitri Mehta, SMD Nexa Solution engineers high-performance web solutions and empirical digital marketing campaigns.',
        mainEntity: {
          '@type': 'Person',
          name: 'Maitri Mehta',
          jobTitle: 'Founder & Managing Director',
          description:
            'Visionary founder and managing director leading digital transformation, modern web architecture, and strategic growth campaigns.',
          worksFor: {
            '@id': `${SITE_URL}/#organization`,
          },
        },
      },
    ],
  },

  services: {
    title: 'Full-Spectrum Digital Services | Web Development, SEO, AI & Ads | SMD Nexa Solution',
    description:
      'Explore 16 specialized digital services: Custom Web Development, UI/UX Design, Technical SEO, Meta & Google Ads, AI Workflow Automation, Cloud Backend, E-Commerce & Strategic Growth Architecture.',
    keywords: [
      'digital services catalog',
      'custom web development services',
      'SEO optimization services',
      'performance marketing packages',
      'UI UX design packages India',
      'AI chatbot development',
      'Shopify WordPress development',
      'software IT solutions Ahmedabad',
      'brand identity design services',
    ],
    canonicalUrl: `${SITE_URL}/#services`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Services', item: `${SITE_URL}/#services` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Full-Spectrum Digital Capabilities & Services',
        description: 'Comprehensive digital transformation and engineering services by SMD Nexa Solution.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SERVICES.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'Service',
              name: s.title,
              description: s.shortDesc,
              provider: {
                '@id': `${SITE_URL}/#organization`,
              },
              offers: {
                '@type': 'Offer',
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  priceCurrency: 'INR',
                  description: s.startingPrice,
                },
              },
            },
          })),
        },
      },
    ],
  },

  portfolio: {
    title: 'Case Studies & Client Portfolio | Proven Growth & ROAS | SMD Nexa Solution',
    description:
      'Review verified client case studies across web development, SEO ranking dominance, and paid media advertising. See real numbers: +320% inbound leads, 4.4x verified ROAS, and sub-second web speed.',
    keywords: [
      'SMD Nexa Solution portfolio',
      'digital marketing case studies',
      'web development project examples',
      'SEO ranking proof',
      'Meta Google Ads ROAS case study',
      'e-commerce conversion rate optimization',
      'client testimonials SMD Nexa',
    ],
    canonicalUrl: `${SITE_URL}/#portfolio`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Portfolio', item: `${SITE_URL}/#portfolio` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Verified Case Studies & Client Success Stories',
        description: 'Proven business outcomes, revenue growth, and web engineering achievements by SMD Nexa Solution.',
        mainEntity: {
          '@type': 'CreativeWork',
          creator: {
            '@id': `${SITE_URL}/#organization`,
          },
        },
      },
    ],
  },

  pricing: {
    title: 'Transparent Pricing & Growth Packages | Starting ₹5,000+ | SMD Nexa Solution',
    description:
      'Transparent milestone pricing for custom web development, SEO, UI/UX design, and integrated growth retainers. Starting from ₹5,000+ with 100% intellectual property ownership and zero hidden charges.',
    keywords: [
      'digital agency pricing',
      'web development cost India',
      'SEO package rates Ahmedabad',
      'website design cost starting 5000',
      'digital marketing retainer packages',
      'performance marketing price',
      'transparent web design quotes',
    ],
    canonicalUrl: `${SITE_URL}/#pricing`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Pricing', item: `${SITE_URL}/#pricing` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: 'SMD Nexa Solution Pricing Packages',
        itemListElement: PRICING_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: plan.name,
          description: plan.description,
          price: plan.priceMonthly.replace(/[^\d]/g, '') || '24999',
          priceCurrency: 'INR',
          seller: {
            '@id': `${SITE_URL}/#organization`,
          },
        })),
      },
    ],
  },

  career: {
    title: 'Careers & Opportunities | Join the High-Velocity Team | SMD Nexa Solution',
    description:
      'Explore exciting career opportunities at SMD Nexa Solution. Join our squad of frontend engineers, technical SEO specialists, performance marketers, and UI/UX designers. Remote-first culture.',
    keywords: [
      'SMD Nexa careers',
      'digital agency jobs Ahmedabad',
      'remote frontend developer jobs India',
      'SEO specialist hiring',
      'performance marketing jobs',
      'UI UX designer openings',
      'Maitri Mehta company hiring',
    ],
    canonicalUrl: `${SITE_URL}/#career`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Careers', item: `${SITE_URL}/#career` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Career Opportunities at SMD Nexa Solution',
        description: 'Explore open engineering, design, marketing, and client strategy roles at SMD Nexa Solution.',
      },
    ],
  },

  contact: {
    title: 'Contact Us | Free 30-Min Growth Consultation | SMD Nexa Solution',
    description:
      'Contact SMD Nexa Solution and founder Maitri Mehta. Book a free 30-minute growth diagnostic, website speed audit, or project proposal. Call +91 84601 07287 or chat on WhatsApp.',
    keywords: [
      'Contact SMD Nexa Solution',
      'hire web development agency Ahmedabad',
      'digital marketing consultation',
      'Maitri Mehta phone number',
      'SMD Nexa email address',
      'schedule website audit',
      'web design inquiry form',
    ],
    canonicalUrl: `${SITE_URL}/#contact`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Contact Us', item: `${SITE_URL}/#contact` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact SMD Nexa Solution',
        description: 'Get in touch with SMD Nexa Solution for web engineering, SEO, and digital marketing inquiries.',
        mainEntity: {
          '@type': 'ProfessionalService',
          name: COMPANY_INFO.name,
          telephone: `+91-${COMPANY_INFO.phone}`,
          email: COMPANY_INFO.email,
          url: SITE_URL,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Halol',
            addressRegion: 'Gujarat',
            addressCountry: 'India',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: `+91-${COMPANY_INFO.phone}`,
            contactType: 'customer service',
            availableLanguage: ['English', 'Hindi', 'Gujarati'],
          },
        },
      },
    ],
  },

  areasWeServe: {
    title: 'Areas We Serve | Delhi NCR, Mumbai, Bangalore, Ahmedabad, USA, UK, UAE | SMD Nexa Solution',
    description:
      'Explore the regional and international commercial corridors served by SMD Nexa Solution. Providing elite web engineering, hyper-local SEO, and high-ROAS marketing across 30+ major cities in India and globally.',
    keywords: [
      'areas we serve digital marketing',
      'web development company Delhi NCR',
      'SEO agency Mumbai',
      'software developers Bangalore',
      'web design Ahmedabad Gujarat',
      'digital marketing Dubai UAE',
      'offshore software engineering USA',
      'SMD Nexa Solution locations',
    ],
    canonicalUrl: `${SITE_URL}/#areas-we-serve`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&h=630&q=80',
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Areas We Serve', item: `${SITE_URL}/#areas-we-serve` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Areas We Serve — Regional & Global Coverage',
        description: 'Comprehensive geographic coverage of SMD Nexa Solution across India, North America, Europe, and Middle East.',
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  },

  terms: {
    title: 'Client Terms & Conditions | SMD Nexa Solution — Prepared by Maitri Mehta',
    description:
      'Official Client Terms & Conditions for SMD Nexa Solution web development, branding, SEO, social media, and digital marketing services. Prepared by Founder Maitri Mehta.',
    keywords: [
      'SMD Nexa Solution terms and conditions',
      'client terms and conditions SMD Nexa',
      'web development service agreement India',
      'Maitri Mehta terms and conditions',
      'digital marketing client agreement Halol Gujarat',
      'SMD Nexa Solution legal terms',
    ],
    canonicalUrl: `${SITE_URL}/#terms`,
    ogType: 'article',
    ogImage: DEFAULT_IMAGE,
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Terms & Conditions', item: `${SITE_URL}/#terms` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Client Terms & Conditions — SMD Nexa Solution',
        description:
          'Comprehensive client terms, payment policies, deliverables, intellectual property, and service agreements of SMD Nexa Solution.',
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy | SMD Nexa Solution — Founder Maitri Mehta',
    description:
      'Official Privacy Policy for SMD Nexa Solution. Learn how we collect, use, protect, and handle your personal and business data. Governed by Indian laws, Halol, Gujarat.',
    keywords: [
      'SMD Nexa Solution privacy policy',
      'privacy policy digital agency Halol Gujarat',
      'Maitri Mehta privacy policy',
      'client data protection policy India',
      'SMD Nexa Solution confidentiality',
    ],
    canonicalUrl: `${SITE_URL}/#privacy`,
    ogType: 'article',
    ogImage: DEFAULT_IMAGE,
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Privacy Policy', item: `${SITE_URL}/#privacy` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Privacy Policy — SMD Nexa Solution',
        description:
          'Official Privacy Policy outlining information collection, usage, sharing, security, cookies, and data retention policies of SMD Nexa Solution.',
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  },

  blog: {
    title: 'Research & Engineering Blog | AI, Next.js, Apps & Marketing | SMD Nexa Solution',
    description:
      'Official research publications, tech architecture breakdowns, AI workflow automation guides, performance marketing case studies, and founder dispatches by Maitri Mehta.',
    keywords: [
      'AI blog SMD Nexa Solution',
      'Next.js 15 React 19 architecture blog',
      'cross platform mobile app engineering blog',
      'digital marketing SEO algorithm 2026',
      'Meta Instagram Reels growth playbook',
      'AI workflow automation n8n Zapier',
      'Maitri Mehta founder dispatch Ahmedabad',
    ],
    canonicalUrl: `${SITE_URL}/#blog`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Blog & Research', item: `${SITE_URL}/#blog` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: 'SMD Nexa Solution Engineering & Growth Research Blog',
        description:
          'Authoritative research publications, code architectural breakdowns, and strategic marketing playbooks by SMD Nexa Solution.',
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  },

  education: {
    title: 'Knowledge & AI Education Hub | Architecture Playbooks | SMD Nexa Solution',
    description:
      'Learn modern software architecture, generative engine optimization (GEO), performance ad funnels, and enterprise AI workflows from SMD Nexa Solution.',
    keywords: [
      'AI education SMD Nexa',
      'Generative Engine Optimization GEO course',
      'software architecture playbooks',
      'AI automation tutorials',
      'web engineering masterclass India',
      'Maitri Mehta tech knowledge',
    ],
    canonicalUrl: `${SITE_URL}/#education`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Knowledge Hub', item: `${SITE_URL}/#education` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'EducationalOccupationalProgram',
        name: 'SMD Nexa Solution Knowledge & Architecture Academy',
        description:
          'Comprehensive frameworks, architecture blueprints, and AI optimization guides for engineers and business founders.',
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  },

  sitemap: {
    title: 'HTML & XML Sitemap Directory | SMD Nexa Solution',
    description:
      'Explore the complete sitemap directory of SMD Nexa Solution. Easily navigate our web development services, SEO packages, regional corridors, and research publications.',
    keywords: [
      'SMD Nexa Solution sitemap',
      'HTML sitemap',
      'XML sitemap directory',
      'web development directory India',
      'digital marketing services list',
      'all pages SMD Nexa Solution',
      'Maitri Mehta agency sitemap',
    ],
    canonicalUrl: `${SITE_URL}/#sitemap`,
    ogType: 'website',
    ogImage: DEFAULT_IMAGE,
    breadcrumbs: [
      { name: 'Home', item: `${SITE_URL}/` },
      { name: 'Sitemap', item: `${SITE_URL}/#sitemap` },
    ],
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'SMD Nexa Solution Sitemap & Directory',
        description: 'Complete navigational structure and link inventory of all public pages, services, and locations.',
        provider: {
          '@id': `${SITE_URL}/#organization`,
        },
      },
    ],
  },
};

// Aliases for alternate route slug references
(PAGE_SEO as Record<string, any>)['areas-we-serve'] = PAGE_SEO.areasWeServe;
(PAGE_SEO as Record<string, any>)['careers'] = PAGE_SEO.career;
(PAGE_SEO as Record<string, any>)['knowledge'] = PAGE_SEO.education;

