export interface DetailedServiceProcess {
  id: string;
  tagline: string;
  scopeSummary: string;
  deliverables: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  processSteps: {
    stepNumber: string;
    title: string;
    description: string;
    clientMilestone: string;
    timeline: string;
  }[];
  benefits: {
    title: string;
    description: string;
  }[];
}

export const DETAILED_SERVICE_DATA: Record<string, DetailedServiceProcess> = {
  'web-development': {
    id: 'web-development',
    tagline: 'High-Velocity, Conversion-Engineered Web Applications & Portals',
    scopeSummary: 'From high-converting business websites and corporate platforms to custom web applications and full CMS ecosystems, we engineer clean, scalable, and ultra-fast web experiences with zero technical debt.',
    deliverables: [
      {
        title: 'Custom Scalable Codebase',
        description: 'Engineered using modern React, Next.js, and TypeScript with clean modular architecture.'
      },
      {
        title: 'Sub-Second Speed & Core Web Vitals',
        description: 'Optimized image pipelines, code splitting, and edge caching ensuring 95+ Google Lighthouse scores.'
      },
      {
        title: 'Responsive & Accessible Architecture',
        description: 'Pixel-perfect rendering across mobile, tablet, and desktop with WCAG 2.1 AA accessibility compliance.'
      },
      {
        title: 'Enterprise CMS & API Integrations',
        description: 'Seamless integration with headless CMS, REST/GraphQL APIs, CRM databases, and payment gateways.'
      }
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Vercel / AWS'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Discovery & Architectural Blueprint',
        description: 'We audit your technical requirements, analyze target user flows, and architect the component hierarchy.',
        clientMilestone: 'Technical Scope Document & System Architecture approved',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Wireframing & Interface Prototypes',
        description: 'Translating business logic into responsive wireframes and high-fidelity interactive mockups in Figma.',
        clientMilestone: 'UI/UX Interactive Click-through Prototype Signoff',
        timeline: 'Days 4-8'
      },
      {
        stepNumber: '03',
        title: 'Sprint Development & API Integration',
        description: 'Writing type-safe, performant code, integrating backend APIs, databases, and third-party webhooks.',
        clientMilestone: 'Staging Server Demo with Core Features Active',
        timeline: 'Days 9-18'
      },
      {
        stepNumber: '04',
        title: 'QA Testing, Security Audit & Launch',
        description: 'End-to-end cross-browser testing, automated Lighthouse performance audits, SSL hardening, and DNS cutover.',
        clientMilestone: 'Production Release & 100% Codebase Handover',
        timeline: 'Days 19-21'
      }
    ],
    benefits: [
      {
        title: '100% Intellectual Property Ownership',
        description: 'You retain full copyright and ownership of all repositories, design files, and documentation.'
      },
      {
        title: 'Zero Bloat & Peak Google Scores',
        description: 'No sluggish drag-and-drop templates; clean handwritten code designed to rank high on Google.'
      },
      {
        title: '30-Day Post-Handover Support',
        description: 'Complimentary small bug fixes and minor adjustments. New features or large scope changes after handover are quoted separately.'
      }
    ]
  },

  'mobile-app-development': {
    id: 'mobile-app-development',
    tagline: 'High-Performance Native & Cross-Platform iOS & Android Applications',
    scopeSummary: 'We engineer intuitive, high-velocity native and cross-platform mobile apps for Android and iOS using Flutter and React Native. Built for smooth 60fps performance, offline resilience, and high store approval rates.',
    deliverables: [
      {
        title: 'Production iOS & Android Builds',
        description: 'Signed IPA & AAB packages compliant with App Store and Google Play guidelines.'
      },
      {
        title: 'Smooth 60fps Native UI/UX',
        description: 'Fluid micro-interactions, hardware acceleration, and platform-specific ergonomic styling.'
      },
      {
        title: 'Backend API & Cloud Sync',
        description: 'High-speed RESTful / WebSocket integrations with offline data caching and bi-directional sync.'
      },
      {
        title: 'Push Notifications & Deep Linking',
        description: 'Integrated Firebase Cloud Messaging, rich push notifications, and universal deep links.'
      }
    ],
    techStack: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'REST / GraphQL', 'Fastlane'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Product Scope & Platform Strategy',
        description: 'Defining native vs cross-platform strategy, permission requirements, and offline architecture.',
        clientMilestone: 'App Architecture & Feature Matrix Approval',
        timeline: 'Days 1-4'
      },
      {
        stepNumber: '02',
        title: 'Mobile UI/UX Design System',
        description: 'Creating thumb-zone optimized touch interfaces, dark mode states, and platform-native component kits.',
        clientMilestone: 'Figma Interactive Mobile Prototype Signoff',
        timeline: 'Days 5-12'
      },
      {
        stepNumber: '03',
        title: 'Sprint Development & Device Testing',
        description: 'Agile sprints delivering functional test builds via TestFlight and Google Play Internal Testing.',
        clientMilestone: 'Beta Build testing on physical iOS & Android devices',
        timeline: 'Days 13-30'
      },
      {
        stepNumber: '04',
        title: 'Store Publishing & Launch Support',
        description: 'Preparation of store screenshots, privacy policies, review guidance, and 100% store publishing acceptance.',
        clientMilestone: 'Live on Apple App Store & Google Play Store',
        timeline: 'Days 31-35'
      }
    ],
    benefits: [
      {
        title: 'Guaranteed Store Approval',
        description: 'We handle the entire submission, review feedback, and compliance checklist.'
      },
      {
        title: 'Single Codebase Efficiency',
        description: 'Reduce maintenance costs by up to 45% using high-performance Flutter and React Native setups.'
      },
      {
        title: 'Enterprise Encryption & Security',
        description: 'Secure biometric authentication, encrypted keystore tokens, and SSL pinning.'
      }
    ]
  },

  'ui-ux-design': {
    id: 'ui-ux-design',
    tagline: 'Research-Driven, Conversion-Focused User Interface & Product Experience',
    scopeSummary: 'We craft human-centric, aesthetically captivating digital experiences across web, SaaS, and mobile platforms. Combining deep user research, structured design systems, and rapid prototyping that converts users into loyal customers.',
    deliverables: [
      {
        title: 'Figma Master Component Design System',
        description: 'Fully scalable atomic design system with tokens, variants, and responsive auto-layouts.'
      },
      {
        title: 'Interactive High-Fidelity Prototypes',
        description: 'Clickable realistic prototypes showcasing complex interactions, states, and user journeys.'
      },
      {
        title: 'User Research & Journey Maps',
        description: 'Actionable customer persona documentation, pain-point heatmaps, and friction-free user flows.'
      },
      {
        title: 'Developer-Ready Handoff Assets',
        description: 'Pixel-perfect CSS tokens, SVG icon kits, typography scales, and zero-ambiguity specs.'
      }
    ],
    techStack: ['Figma', 'FigJam', 'Tokens Studio', 'Adobe CC', 'Lottie', 'Maze / UserTesting'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'User Research & Information Architecture',
        description: 'Conducting stakeholder interviews, competitive benchmarks, and constructing user mental models.',
        clientMilestone: 'User Journey Maps & Sitemap Architecture approved',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Low-Fidelity Wireframes',
        description: 'Rapid structural exploration of screen layouts, CTA hierarchies, and content density.',
        clientMilestone: 'Wireframe Structural Signoff',
        timeline: 'Days 4-7'
      },
      {
        stepNumber: '03',
        title: 'Visual Identity & High-Fidelity UI',
        description: 'Crafting the visual language, typography pairings, color systems, and modern aesthetic styling.',
        clientMilestone: 'High-Fidelity Visual Design Signoff',
        timeline: 'Days 8-14'
      },
      {
        stepNumber: '04',
        title: 'Design System & Dev Handoff',
        description: 'Packaging master components, writing interaction documentation, and guiding frontend engineering team.',
        clientMilestone: 'Production Design Tokens & Component Library delivered',
        timeline: 'Days 15-18'
      }
    ],
    benefits: [
      {
        title: 'Higher Conversion & Retention',
        description: 'Eliminate usability friction points to accelerate onboarding and checkout completions.'
      },
      {
        title: '2x Faster Engineering Cycles',
        description: 'Structured design systems prevent developer confusion and eliminate redesign cycles.'
      },
      {
        title: 'WCAG 2.1 AA Compliance',
        description: 'Accessible color contrasts and scalable typography engineered for every demographic.'
      }
    ]
  },

  'custom-software': {
    id: 'custom-software',
    tagline: 'Enterprise-Grade Custom Business Software, CRM, ERP & SaaS Systems',
    scopeSummary: 'We architect and build scalable, secure custom software platforms, CRM & ERP systems, POS solutions, and multi-tenant SaaS products tailored precisely to your operational workflow with zero recurring vendor lock-in.',
    deliverables: [
      {
        title: 'Custom Business Software & Workflows',
        description: 'Bespoke operational dashboards, inventory management, and role-based access control.'
      },
      {
        title: 'Enterprise CRM & ERP Systems',
        description: 'Centralized customer records, lead pipelines, quotation engines, and supply chain tracking.'
      },
      {
        title: 'Scalable SaaS Multi-Tenant Architecture',
        description: 'Subscription billing, tenant database isolation, automated onboarding, and analytics.'
      },
      {
        title: 'Secure API Development & Integrations',
        description: 'High-throughput RESTful / GraphQL APIs connecting third-party ERPs, payment gateways, and logistics.'
      }
    ],
    techStack: ['Node.js', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS / GCP', 'Redis'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'System Architecture & Database Schema Design',
        description: 'Mapping relational models, data security compliance, and entity relationship diagrams.',
        clientMilestone: 'System Architecture & Tech Stack Signoff',
        timeline: 'Days 1-5'
      },
      {
        stepNumber: '02',
        title: 'Sprint Development & Core Modules',
        description: 'Developing core business logic, authentication, permissions, and database CRUD services.',
        clientMilestone: 'Alpha Build & Working Database Demo',
        timeline: 'Days 6-25'
      },
      {
        stepNumber: '03',
        title: 'Integration & Stress Testing',
        description: 'Third-party API connections, automated unit testing, load testing, and security vulnerability scans.',
        clientMilestone: 'Staging Environment Functional Acceptance',
        timeline: 'Days 26-38'
      },
      {
        stepNumber: '04',
        title: 'Production Deployment & Data Migration',
        description: 'Cloud deployment, CI/CD pipeline automation, staff training, and full source code handover.',
        clientMilestone: 'Live Production Cutover & IP Handover',
        timeline: 'Days 39-45'
      }
    ],
    benefits: [
      {
        title: '100% Source Code Ownership',
        description: 'No per-seat licensing fees or restrictive SaaS contracts. You own all intellectual property.'
      },
      {
        title: 'Scalable Cloud Performance',
        description: 'Engineered with containerized architecture capable of scaling from thousands to millions of operations.'
      },
      {
        title: 'Tailored to Your Exact Business',
        description: 'Never force your workflow into rigid pre-made software; software built around your team.'
      }
    ]
  },

  'ai-automation': {
    id: 'ai-automation',
    tagline: 'Custom AI Assistants, LLM Workflows & Intelligent Enterprise Automation',
    scopeSummary: 'Empower your business with cutting-edge AI chatbots, workflow automation, and custom machine learning pipelines. We automate repetitive operational tasks, streamline customer support, and build generative AI assistants.',
    deliverables: [
      {
        title: 'Custom AI Chatbots & Knowledge Bases',
        description: 'Domain-trained GPT/Claude chatbots with RAG pipelines grounded on your proprietary company docs.'
      },
      {
        title: 'Omnichannel Workflow Automation',
        description: 'Automated CRM pipelines, WhatsApp conversational leads, and automated invoicing via Make/n8n.'
      },
      {
        title: 'Generative AI Content Systems',
        description: 'Automated draft creation, product catalog descriptions, and multi-format summarization engines.'
      },
      {
        title: 'AI Telemetry & Safeguard Filters',
        description: 'Hallucination guards, prompt injection defense, and response speed optimization.'
      }
    ],
    techStack: ['OpenAI API', 'Anthropic Claude', 'LangChain', 'Pinecone / ChromaDB', 'Python', 'FastAPI', 'Make / n8n'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Process Discovery & AI Feasibility Audit',
        description: 'Identifying high-ROI automation candidates, data security guidelines, and model selection.',
        clientMilestone: 'AI Architecture & Data Security Protocol approved',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Data Ingestion & Embedding Pipelines',
        description: 'Cleaning company manuals, FAQs, catalog data, and vectorizing into a high-speed retrieval database.',
        clientMilestone: 'Vector Knowledge Base validation with sample queries',
        timeline: 'Days 4-7'
      },
      {
        stepNumber: '03',
        title: 'Agent Construction & System Integrations',
        description: 'Building custom system prompts, webhook listeners, WhatsApp API hooks, and CRM sync connectors.',
        clientMilestone: 'Interactive Sandbox Chatbot Demo',
        timeline: 'Days 8-14'
      },
      {
        stepNumber: '04',
        title: 'Stress Testing & Production Rollout',
        description: 'Testing edge cases, latency optimization (<800ms), team training, and automated monitoring.',
        clientMilestone: 'Autonomous System Live & Team Operational Training',
        timeline: 'Days 15-18'
      }
    ],
    benefits: [
      {
        title: '24/7 Zero-Latency Lead Qualification',
        description: 'Engage and qualify inbound prospects instantly at 2 AM without human payroll overhead.'
      },
      {
        title: '60%+ Reduction in Repetitive Work',
        description: 'Automate manual data entry, follow-up notifications, and ticket routing seamlessly.'
      },
      {
        title: 'Data Privacy & Guardrail Protections',
        description: 'Strict privacy controls ensuring your customer data is never leaked or used for model training.'
      }
    ]
  },

  'digital-marketing': {
    id: 'digital-marketing',
    tagline: 'Comprehensive Full-Funnel Digital Marketing, Strategy & Growth Engines',
    scopeSummary: 'We architect and execute end-to-end digital marketing strategies that attract qualified prospects, nurture brand consideration, and drive revenue growth across paid, owned, and earned channels.',
    deliverables: [
      {
        title: 'Omnichannel Growth Strategy Plan',
        description: 'Tailored 90-day marketing roadmaps covering channel selection, audience ICP, and budget allocation.'
      },
      {
        title: 'Social Media & Content Campaigns',
        description: 'Strategic social media management, content marketing calendars, and brand storytelling.'
      },
      {
        title: 'Lead Generation & Performance Engines',
        description: 'Full-funnel paid and inbound lead acquisition campaigns with verified CAC and LTV projections.'
      },
      {
        title: 'Email Marketing & Retention Flows',
        description: 'Automated welcome sequences, nurture drips, cart recovery triggers, and VIP loyalty blasts.'
      }
    ],
    techStack: ['Meta Business Suite', 'Google Ads', 'HubSpot', 'Mailchimp / Klaviyo', 'Looker Studio', 'GA4'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Market Audit & ICP Persona Modeling',
        description: 'In-depth market landscape audit, competitor positioning benchmarks, and audience profiling.',
        clientMilestone: 'Strategic Marketing Roadmap & ICP Blueprint',
        timeline: 'Days 1-4'
      },
      {
        stepNumber: '02',
        title: 'Creative Assets & Funnel Infrastructure',
        description: 'Creating high-impact ad copies, landing page copy, email sequences, and conversion tracking.',
        clientMilestone: 'Ad Creatives, Copy & Tracking Tag Approval',
        timeline: 'Days 5-9'
      },
      {
        stepNumber: '03',
        title: 'Omnichannel Campaign Launch',
        description: 'Rolling out coordinated social, search, and email campaigns with controlled budget pacing.',
        clientMilestone: 'Live Campaigns Across Channels & Real-time Dashboard',
        timeline: 'Days 10-18'
      },
      {
        stepNumber: '04',
        title: 'Performance Optimization & Scaling',
        description: 'Analyzing conversion data, pruning underperforming variants, and scaling winning hooks.',
        clientMilestone: 'Monthly Executive Performance Review & Scaling Plan',
        timeline: 'Ongoing Weekly'
      }
    ],
    benefits: [
      {
        title: 'Measurable Return on Investment',
        description: 'Every marketing rupee spent is tracked directly to leads, pipeline volume, and sales closed.'
      },
      {
        title: 'Full-Funnel Cohesion',
        description: 'Ensure your ads, social media, landing pages, and email communications speak with one brand voice.'
      },
      {
        title: 'Transparent Real-time Dashboards',
        description: 'Live Looker Studio dashboard tracking impressions, clicks, conversions, and customer acquisition cost.'
      }
    ]
  },

  'social-media-marketing': {
    id: 'social-media-marketing',
    tagline: 'High-Engagement Social Media Content, Community Growth & Brand Advocacy',
    scopeSummary: 'We turn passive social feeds into thriving brand communities. From scroll-stopping content creation and viral short-form reels to influencer collaborations and data-driven engagement campaigns.',
    deliverables: [
      {
        title: 'Monthly Social Media Content Calendars',
        description: 'Curated 30-day grids with thematic pillars, captions, hashtag strategies, and scheduled posting.'
      },
      {
        title: 'Custom Branded Static & Carousel Graphics',
        description: 'Aesthetic, branded carousels, infographics, and promotional creatives tailored to each platform.'
      },
      {
        title: 'Reels & Short-Form Video Direction',
        description: 'High-retention hooks, trending audio integration, and dynamic subtitles for Instagram and YouTube.'
      },
      {
        title: 'Community Management & Growth Tactics',
        description: 'Active comment moderation, DM engagement, strategic networking, and influencer outreach.'
      }
    ],
    techStack: ['Instagram', 'LinkedIn', 'Facebook', 'Canva / Adobe CC', 'CapCut Pro', 'Metricool / Buffer'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Brand Voice & Social Content Pillars',
        description: 'Defining distinct brand voice, visual aesthetics, audience personas, and key content pillars.',
        clientMilestone: 'Social Brand Guidelines & Pillar Architecture',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Creative Production & Grid Curation',
        description: 'Designing carousel posts, editing short-form video hooks, and crafting compelling copywriting.',
        clientMilestone: 'Monthly Content Calendar & Creatives Approval',
        timeline: 'Days 4-8'
      },
      {
        stepNumber: '03',
        title: 'Strategic Publishing & Community Outreach',
        description: 'Publishing at optimal engagement hours, actively monitoring comments, and initiating community dialogue.',
        clientMilestone: 'Daily Automated & Scheduled Execution',
        timeline: 'Days 9-25'
      },
      {
        stepNumber: '04',
        title: 'Monthly Analytics & Reach Review',
        description: 'Detailed reporting on follower growth, engagement rates, top-performing hooks, and reach velocity.',
        clientMilestone: 'Monthly Performance Report & Next Month Strategy',
        timeline: 'Monthly Cycle'
      }
    ],
    benefits: [
      {
        title: 'Consistent Premium Brand Presence',
        description: 'Never worry about missing a post or looking inactive in front of potential clients.'
      },
      {
        title: 'Genuine Organic Community Engagement',
        description: 'Real audience connections, not fake bot followers or vanity numbers.'
      },
      {
        title: 'Cross-Platform Formatting',
        description: 'Tailored formats optimized specifically for LinkedIn B2B, Instagram visuals, and YouTube Shorts.'
      }
    ]
  },

  'seo': {
    id: 'seo',
    tagline: 'Dominant Organic Rankings, Technical Audits & Sustainable Search Traffic',
    scopeSummary: 'Rank on page 1 of Google and capture high-intent organic search volume. We combine technical SEO fixes, high-value keyword targeting, authoritative link building, and local Google Map Pack domination.',
    deliverables: [
      {
        title: 'Comprehensive 100+ Point Technical SEO Audit',
        description: 'In-depth crawl analysis identifying indexing errors, canonical issues, Core Web Vitals, and schema tags.'
      },
      {
        title: 'High-Intent Keyword & Competitor Blueprint',
        description: 'Identification of commercial keywords with high buyer intent, search volume, and winnable difficulty.'
      },
      {
        title: 'On-Page Content & Metadata Optimization',
        description: 'Rewriting title tags, meta descriptions, H1-H3 headers, internal links, and semantic entities.'
      },
      {
        title: 'Authoritative White-Hat Link Building & Local SEO',
        description: 'High-DR editorial backlinks, Google Business Profile ranking, and local citation distribution.'
      }
    ],
    techStack: ['Ahrefs', 'Semrush', 'Google Search Console', 'Screaming Frog', 'Surfer SEO', 'Google Analytics 4'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Deep Technical & Crawl Audit',
        description: 'Scanning your website with Screaming Frog and Search Console to isolate indexing barriers.',
        clientMilestone: 'Technical SEO Audit Report & Fix Roadmap delivered',
        timeline: 'Week 1'
      },
      {
        stepNumber: '02',
        title: 'Keyword Mapping & Competitor Gap Analysis',
        description: 'Benchmarking top ranking competitors and mapping high-conversion search terms to your key pages.',
        clientMilestone: 'Master Keyword Target Matrix approved',
        timeline: 'Week 2'
      },
      {
        stepNumber: '03',
        title: 'On-Page Execution & Content Enrichment',
        description: 'Deploying structured JSON-LD schema, optimizing existing copy, and producing SEO-optimized articles.',
        clientMilestone: 'On-Page Optimization deployed to production',
        timeline: 'Weeks 3-4'
      },
      {
        stepNumber: '04',
        title: 'Authority Building & Monthly Reporting',
        description: 'Acquiring high-quality niche backlinks, managing local citations, and tracking ranking climbs.',
        clientMilestone: 'Monthly Keyword Ranking & Organic Traffic Growth Report',
        timeline: 'Ongoing Monthly'
      }
    ],
    benefits: [
      {
        title: 'Compounding Zero-Ad-Cost Traffic',
        description: 'Build an evergreen asset that brings qualified leads every single day without paying per click.'
      },
      {
        title: '100% White-Hat Google Compliance',
        description: 'Safe, sustainable techniques that protect your domain against Google algorithm updates.'
      },
      {
        title: 'Local Google Map Pack Leadership',
        description: 'Dominate local search queries so customers in your city find your business first.'
      }
    ]
  },

  'google-meta-ads': {
    id: 'google-meta-ads',
    tagline: 'High-ROAS Paid Acquisition Campaigns on Google, Meta & YouTube',
    scopeSummary: 'Transform ad spend into scalable revenue. We architect, launch, and ruthlessly optimize paid advertising campaigns across Google Search, Shopping, Performance Max, Meta (Facebook/Instagram), and YouTube.',
    deliverables: [
      {
        title: 'Granular Google Search & Shopping Campaigns',
        description: 'High-intent exact match keywords, negative keyword lists, responsive search ads, and Smart Bidding.'
      },
      {
        title: 'High-Converting Meta Ads & Visual Creative Sets',
        description: 'Scroll-stopping video and image creatives, emotional hooks, and compelling UGC-style ad angles.'
      },
      {
        title: 'Precision Retargeting & Lookalike Audiences',
        description: 'Dynamic retargeting funnels recovering abandoned checkouts and warm website visitors.'
      },
      {
        title: 'Server-Side Tracking & Meta CAPI Integration',
        description: 'Rock-solid conversion tracking via Google Tag Manager and Meta Conversions API bypassing iOS privacy blocks.'
      }
    ],
    techStack: ['Google Ads', 'Meta Ads Manager', 'Google Tag Manager', 'Meta Conversions API', 'Looker Studio', 'GA4'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Tracking Setup & Audience Architecture',
        description: 'Deploying GA4, Google Ads conversion tags, and server-side Meta CAPI for 100% data fidelity.',
        clientMilestone: 'Tracking Verification & Pixel Event Fires Confirmed',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Creative Angle Strategy & Ad Copywriting',
        description: 'Drafting 5-10 distinct ad hooks, compelling value propositions, and designed creative graphics.',
        clientMilestone: 'Ad Creatives, Visuals & Copy Pack approved',
        timeline: 'Days 4-6'
      },
      {
        stepNumber: '03',
        title: 'Campaign Architecture & Launch',
        description: 'Structuring ad sets, setting bid caps, audience exclusions, and launching live campaigns.',
        clientMilestone: 'Campaigns Live on Google & Meta Networks',
        timeline: 'Day 7'
      },
      {
        stepNumber: '04',
        title: 'Daily Optimization & Budget Scaling',
        description: 'Aggressive pruning of high-CPA targets, horizontal creative testing, and scaling winning campaigns.',
        clientMilestone: 'Weekly ROAS & Cost-Per-Acquisition Optimization Reviews',
        timeline: 'Ongoing Daily/Weekly'
      }
    ],
    benefits: [
      {
        title: 'Direct Focus on ROAS & CAC',
        description: 'We prioritize real bottom-line profitability and customer acquisition cost over vanity impressions.'
      },
      {
        title: 'Continuous Creative Refresh',
        description: 'Combat creative ad fatigue with new hooks and visual formats tested every two weeks.'
      },
      {
        title: 'Real-Time ROI Dashboards',
        description: 'Live reporting dashboard showing exact cost per lead, customer acquisition cost, and revenue generated.'
      }
    ]
  },

  'brand-creative': {
    id: 'brand-creative',
    tagline: 'Enduring Visual Identity, Brand Strategy & Premium Creative Collateral',
    scopeSummary: 'Elevate your business from a commodity to an unforgettable market leader. We construct iconic brand identities, bespoke logos, authoritative guidelines, and cohesive marketing collateral that commands premium pricing.',
    deliverables: [
      {
        title: 'Signature Logo Suite & Vector Master Files',
        description: 'Primary logo, secondary mark, submarks, favicon, and monochrome variants in vector formats (AI, SVG, PDF, PNG).'
      },
      {
        title: 'Comprehensive Brand Style Guidelines',
        description: '30+ page brand manual detailing typography rules, color palettes, iconography, and spatial hierarchy.'
      },
      {
        title: 'Stationery Suite & Marketing Collateral',
        description: 'Print-ready luxury business cards, letterheads, invoice templates, presentation decks, and envelopes.'
      },
      {
        title: 'Digital Social Media Brand Kit',
        description: 'Coordinated social profile covers, avatar sets, story highlight covers, and editable Canva templates.'
      }
    ],
    techStack: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'Figma', 'Vector Systems'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Brand Strategy & Visual Positioning',
        description: 'Uncovering brand values, competitor visual audits, archetype definition, and moodboard curation.',
        clientMilestone: 'Brand Positioning & Creative Direction Moodboard approved',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Concept Exploration & Logo Drafting',
        description: 'Developing 3 distinct creative logo concepts with real-world application mockups.',
        clientMilestone: 'Selection of Preferred Logo Concept Direction',
        timeline: 'Days 4-8'
      },
      {
        stepNumber: '03',
        title: 'Refinement & System Expansion',
        description: 'Polishing geometry, defining color harmonies, typographic hierarchy, and collateral layouts.',
        clientMilestone: 'Complete Visual Identity Suite Signoff',
        timeline: 'Days 9-14'
      },
      {
        stepNumber: '04',
        title: 'Asset Packaging & Style Guide Delivery',
        description: 'Exporting production-ready vector packages and delivering the comprehensive Brand Book.',
        clientMilestone: 'Master Vector Assets & Brand Guide Book delivered',
        timeline: 'Days 15-18'
      }
    ],
    benefits: [
      {
        title: 'Command Higher Price Points',
        description: 'A polished, high-end visual brand immediately projects credibility and justifies premium pricing.'
      },
      {
        title: 'Full Commercial Copyright Ownership',
        description: 'Unrestricted global rights and full trademark readiness for your company logo and assets.'
      },
      {
        title: 'Flawless Visual Consistency',
        description: 'Empower your entire team and external partners to maintain brand integrity across all touchpoints.'
      }
    ]
  },

  'content-video': {
    id: 'content-video',
    tagline: 'High-Impact Video Production, Motion Graphics & Persuasive Copywriting',
    scopeSummary: 'Captivate attention and drive action with cinematic video production, dynamic motion graphics, and persuasive copywriting. From corporate brand films and viral short-form reels to conversion-focused website copy.',
    deliverables: [
      {
        title: 'High-Retention Reels & Short-Form Videos',
        description: 'Paced editing, sound design, animated subtitles, and retention hooks optimized for 9:16 mobile feeds.'
      },
      {
        title: 'Corporate & Promotional Video Production',
        description: 'Storyboarding, cinematic color grading, motion graphics lower-thirds, and professional voiceover sync.'
      },
      {
        title: '2D & 3D Motion Graphics & Explainers',
        description: 'Custom animated explainer videos illustrating complex product workflows in simple visual stories.'
      },
      {
        title: 'Conversion-Focused Copywriting & SEO Articles',
        description: 'High-converting sales page copy, email sequences, and long-form authority articles that educate and sell.'
      }
    ],
    techStack: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'CapCut Pro', 'Audition', 'Cinema 4D'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Scriptwriting & Storyboard Development',
        description: 'Formulating hook angles, narrative structure, audio cues, and visual shot lists.',
        clientMilestone: 'Script & Storyboard Concept Signoff',
        timeline: 'Days 1-3'
      },
      {
        stepNumber: '02',
        title: 'Asset Gathering & Initial Rough Cut',
        description: 'Gathering footage, recording voiceovers, selecting royalty-free music, and assembling the rough cut.',
        clientMilestone: 'First Review Cut with Timing & Pacing',
        timeline: 'Days 4-7'
      },
      {
        stepNumber: '03',
        title: 'Motion Graphics, Color & Audio Polish',
        description: 'Adding dynamic kinetic typography, sound effects, visual FX, and broadcast-quality color grading.',
        clientMilestone: 'Fine Cut with Audio Mastering & Graphics',
        timeline: 'Days 8-11'
      },
      {
        stepNumber: '04',
        title: 'Multi-Format Render & Delivery',
        description: 'Exporting 4K 16:9 for web/YouTube, 9:16 for Reels/TikTok, and 1:1 for feed ads with full source files.',
        clientMilestone: 'Final High-Res Video Assets & Copy Packages delivered',
        timeline: 'Days 12-14'
      }
    ],
    benefits: [
      {
        title: 'Exponentially Higher Retention',
        description: 'Video content retains 95% of a message compared to just 10% when reading text alone.'
      },
      {
        title: 'Turnkey End-to-End Production',
        description: 'From blank page script to final 4K rendered deliverable, we manage the entire creative pipeline.'
      },
      {
        title: 'Multi-Channel Repurposing',
        description: 'Every production is formatted for web, ads, social feeds, and presentations for maximum utility.'
      }
    ]
  },

  'reputation-conversion': {
    id: 'reputation-conversion',
    tagline: 'Online Reputation Management (ORM), Review Building & Conversion Rate Optimization (CRO)',
    scopeSummary: 'Protect your brand authority, turn negative feedback into positive advocacy, and maximize the percentage of visitors who convert into paying customers through ruthless scientific A/B testing and funnel optimization.',
    deliverables: [
      {
        title: 'Online Reputation Management & Review Engine',
        description: 'Automated 5-star review acquisition workflows for Google Business Profile, Trustpilot, and social channels.'
      },
      {
        title: 'Real-Time Brand Sentiment Monitoring',
        description: '24/7 web monitoring catching negative mentions, forum chatter, and review notifications instantly.'
      },
      {
        title: 'Scientific Conversion Rate Optimization (CRO)',
        description: 'Detailed user session recording analysis, heatmaps, and friction audits identifying checkout leaks.'
      },
      {
        title: 'A/B Testing & Funnel Engineering',
        description: 'Deploying high-impact split tests on headlines, CTAs, forms, and pricing structures for proven revenue lift.'
      }
    ],
    techStack: ['Hotjar', 'Google Optimize / VWO', 'Google Business Profile', 'Brand24', 'Looker Studio', 'GA4'],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Reputation Audit & Funnel Drop-off Analysis',
        description: 'Auditing existing review footprint across Google/Glassdoor and analyzing GA4 conversion funnel drop-offs.',
        clientMilestone: 'ORM Health Audit & Conversion Friction Report delivered',
        timeline: 'Days 1-4'
      },
      {
        stepNumber: '02',
        title: 'Review System & CRO Hypothesis Formation',
        description: 'Implementing automated post-purchase review request SMS/Email flows and drafting A/B test variants.',
        clientMilestone: 'Review Flow Automation & A/B Test Hypotheses approved',
        timeline: 'Days 5-9'
      },
      {
        stepNumber: '03',
        title: 'Live Split Testing & Reputation Response',
        description: 'Deploying variant landing pages, monitoring user heatmaps, and executing professional review responses.',
        clientMilestone: 'Live A/B Experiment & Active Review Campaign',
        timeline: 'Days 10-24'
      },
      {
        stepNumber: '04',
        title: 'Conversion Lift Analysis & Winning Code Deployment',
        description: 'Calculating statistical significance, deploying winning layouts to permanent production, and reporting lift.',
        clientMilestone: 'Proven Conversion Lift Report & Permanent Implementation',
        timeline: 'Day 25+'
      }
    ],
    benefits: [
      {
        title: 'Increase Revenue Without Spending More on Ads',
        description: 'Lifting conversion rate from 2% to 4% doubles your revenue with the exact same advertising budget.'
      },
      {
        title: 'Ironclad 5-Star Social Proof',
        description: 'Dominate local competition with hundreds of authentic 5-star customer reviews and positive sentiment.'
      },
      {
        title: 'Zero Risk of Algorithmic Penalties',
        description: 'All review gathering and conversion testing follows strict platform guidelines and white-hat practices.'
      }
    ]
  }
};
