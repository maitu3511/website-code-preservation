import { ServiceCategoryRateCard } from '../types';

export const SERVICE_RATE_CARD: ServiceCategoryRateCard[] = [
  {
    id: 'web-development',
    number: '01',
    title: 'Web Development',
    category: 'Engineering & Tech',
    icon: 'Code2',
    startingPriceRange: 'Starting from ₹25,000',
    subServices: [
      { name: 'Business Website Development', price: '₹12,000+', popular: true },
      { name: 'Corporate Website Development', price: '₹12,000+', popular: true },
      { name: 'E-commerce Development', price: '₹20,000+', popular: true },
      { name: 'Custom Web Application Development', price: '₹25,000+', popular: true },
      { name: 'Landing Page Development', price: '₹10,000+', popular: true },
      { name: 'CMS Development', price: '₹20,000+' },
      { name: 'Website Redesign', price: '₹12,000+' },
      { name: 'Website Maintenance & Support', price: '₹5,000/month+' }
    ]
  },
  {
    id: 'mobile-app-development',
    number: '02',
    title: 'Mobile App Development',
    category: 'Engineering & Tech',
    icon: 'Smartphone',
    startingPriceRange: 'Starting from ₹50,000',
    subServices: [
      { name: 'Android App Development', price: '₹30,000+', popular: true },
      { name: 'iOS App Development', price: '₹35,000+', popular: true },
      { name: 'Cross-Platform App Development', price: '₹40,000+', popular: true },
      { name: 'Flutter App Development', price: '₹45,000+', popular: true },
      { name: 'React Native App Development', price: '₹45,000+' },
      { name: 'Mobile App UI/UX', price: '₹15,000+' },
      { name: 'App API Integration', price: '₹12,000+' },
      { name: 'App Maintenance & Support', price: '₹7,000/month+' }
    ]
  },
  {
    id: 'ui-ux-design',
    number: '03',
    title: 'UI/UX Design',
    category: 'Design & Creative',
    icon: 'Layout',
    startingPriceRange: 'Starting from ₹15,000',
    subServices: [
      { name: 'Website UI/UX Design', price: '₹12,000+', popular: true },
      { name: 'Mobile App UI/UX Design', price: '₹20,000+', popular: true },
      { name: 'SaaS & Product Design', price: '₹30,000+', popular: true },
      { name: 'User Research', price: '₹12,000+' },
      { name: 'Wireframing', price: '₹6,000+' },
      { name: 'Interactive Prototyping', price: '₹12,000+' },
      { name: 'Design Systems', price: '₹20,000+' },
      { name: 'Usability & Experience Optimization', price: '₹12,000+' }
    ]
  },
  {
    id: 'custom-software',
    number: '04',
    title: 'Custom Software',
    category: 'Engineering & Tech',
    icon: 'Terminal',
    startingPriceRange: 'Starting from ₹1,00,000',
    subServices: [
      { name: 'Custom Business Software', price: '₹70,000+', popular: true },
      { name: 'CRM Development', price: '₹70,000+', popular: true },
      { name: 'ERP Development', price: '₹1,20,000+', popular: true },
      { name: 'SaaS Product Development', price: '₹1,50,000+', popular: true },
      { name: 'Inventory Management Software', price: '₹60,000+' },
      { name: 'POS Software', price: '₹60,000+' },
      { name: 'API Development & Integration', price: '₹18,000+' },
      { name: 'Third-Party Software Integration', price: '₹12,000+' },
      { name: 'Business Process Automation', price: '₹30,000+' }
    ]
  },
  {
    id: 'ai-automation',
    number: '05',
    title: 'AI & Automation',
    category: 'AI & Automation',
    icon: 'Bot',
    startingPriceRange: 'Starting from ₹40,000',
    subServices: [
      { name: 'AI-Powered Applications', price: '₹75,000+', popular: true },
      { name: 'AI Chatbot Development', price: '₹25,000+', popular: true },
      { name: 'Generative AI Solutions', price: '₹60,000+' },
      { name: 'AI Integration', price: '₹25,000+' },
      { name: 'Custom AI Assistants', price: '₹60,000+', popular: true },
      { name: 'Machine Learning Solutions', price: '₹1,25,000+' },
      { name: 'AI Content Solutions', price: '₹20,000+' },
      { name: 'Workflow Automation', price: '₹25,000+', popular: true },
      { name: 'Intelligent Business Automation', price: '₹45,000+' }
    ]
  },
  {
    id: 'digital-marketing',
    number: '06',
    title: 'Digital Marketing',
    category: 'Marketing & Ads',
    icon: 'TrendingUp',
    startingPriceRange: 'Starting from ₹12,000/month',
    requiresAdSpend: true,
    adSpendNote: 'Note: Platform ad spend budget (Google / Meta) is paid directly by the client. Listed prices cover expert campaign management, strategy & handling charges.',
    subServices: [
      { name: 'Digital Marketing Strategy', price: '₹15,000+', popular: true },
      { name: 'Social Media Marketing', price: '₹15,000/month+', popular: true },
      { name: 'Social Media Management', price: '₹12,000/month+' },
      { name: 'Social Media Campaigns', price: '₹10,000/campaign+' },
      { name: 'Content Marketing', price: '₹15,000/month+' },
      { name: 'Performance Marketing', price: '₹20,000/month+', popular: true, requiresAdSpend: true, note: 'Ad spend paid by client' },
      { name: 'Lead Generation', price: '₹20,000/month+', popular: true, requiresAdSpend: true, note: 'Ad spend paid by client' },
      { name: 'Influencer Marketing', price: '₹20,000/campaign+' },
      { name: 'Email Marketing', price: '₹10,000/month+' },
      { name: 'Marketing Analytics & Reporting', price: '₹8,000/month+' }
    ]
  },
  {
    id: 'social-media-marketing',
    number: '07',
    title: 'Social Media Marketing',
    category: 'Marketing & Ads',
    icon: 'Share2',
    startingPriceRange: 'Starting from ₹15,000/month',
    requiresAdSpend: true,
    adSpendNote: 'Note: For paid advertising campaigns, official ad spend is paid directly by the client to Meta/Instagram. Listed rates cover our management and handling fees.',
    subServices: [
      { name: 'Social Media Strategy', price: '₹10,000+', popular: true },
      { name: 'Social Media Management', price: '₹12,000/month+', popular: true },
      { name: 'Social Media Content', price: '₹10,000/month+' },
      { name: 'Social Media Growth', price: '₹15,000/month+', popular: true },
      { name: 'Social Media Advertising', price: '₹15,000/month+*', popular: true, requiresAdSpend: true, note: 'Platform ad budget paid by client' },
      { name: 'Influencer & Creator Marketing', price: '₹20,000/campaign+' },
      { name: 'Social Media Analytics & Reporting', price: '₹5,000/month+' }
    ]
  },
  {
    id: 'seo',
    number: '08',
    title: 'SEO',
    category: 'Marketing & Ads',
    icon: 'Search',
    startingPriceRange: 'Starting from ₹8,000/month',
    subServices: [
      { name: 'SEO Strategy', price: '₹10,000+', popular: true },
      { name: 'Technical SEO', price: '₹15,000+', popular: true },
      { name: 'On-Page SEO', price: '₹10,000+' },
      { name: 'Off-Page SEO', price: '₹10,000/month+' },
      { name: 'Local SEO', price: '₹8,000/month+', popular: true },
      { name: 'E-commerce SEO', price: '₹20,000/month+' },
      { name: 'Keyword Research', price: '₹5,000+' },
      { name: 'Competitor Analysis', price: '₹5,000+' },
      { name: 'SEO Audit', price: '₹7,500+', popular: true },
      { name: 'Link Building', price: '₹10,000/month+' },
      { name: 'Content SEO', price: '₹10,000/month+' },
      { name: 'SEO Performance Tracking', price: '₹5,000/month+' }
    ]
  },
  {
    id: 'google-meta-ads',
    number: '09',
    title: 'Google & Meta Ads',
    category: 'Marketing & Ads',
    icon: 'Target',
    startingPriceRange: 'Starting from ₹8,000/month',
    requiresAdSpend: true,
    adSpendNote: 'Important: Official platform ad spend budget is paid directly by the client to Google / Meta. Our listed charges strictly cover agency campaign setup, strategy, ad design, A/B testing & ongoing optimization handling.',
    subServices: [
      { name: 'Google Search Ads', price: '₹8,000/month+', popular: true, requiresAdSpend: true },
      { name: 'Google Display Ads', price: '₹8,000/month+', requiresAdSpend: true },
      { name: 'Google Shopping Ads', price: '₹10,000/month+', requiresAdSpend: true },
      { name: 'Google Performance Max', price: '₹10,000/month+', popular: true, requiresAdSpend: true },
      { name: 'YouTube Advertising', price: '₹10,000/month+', requiresAdSpend: true },
      { name: 'Meta Ads', price: '₹8,000/month+', popular: true, requiresAdSpend: true },
      { name: 'Facebook Advertising', price: '₹8,000/month+', requiresAdSpend: true },
      { name: 'Instagram Advertising', price: '₹8,000/month+', popular: true, requiresAdSpend: true },
      { name: 'Lead Generation Campaigns', price: '₹10,000/month+', popular: true, requiresAdSpend: true },
      { name: 'Retargeting & Remarketing', price: '₹8,000/month+', requiresAdSpend: true },
      { name: 'Conversion Campaigns', price: '₹10,000/month+', requiresAdSpend: true },
      { name: 'Ads Performance Optimization', price: '₹8,000/month+', requiresAdSpend: true },
      { name: 'Campaign Analytics & Reporting', price: '₹5,000/month+' }
    ]
  },
  {
    id: 'brand-creative',
    number: '10',
    title: 'Brand & Creative',
    category: 'Design & Creative',
    icon: 'Palette',
    startingPriceRange: 'Starting from ₹7,500',
    subServices: [
      { name: 'Brand Strategy', price: '₹20,000+', popular: true },
      { name: 'Brand Positioning', price: '₹15,000+' },
      { name: 'Logo Design', price: '₹7,500+', popular: true },
      { name: 'Brand Identity', price: '₹25,000+', popular: true },
      { name: 'Visual Identity', price: '₹20,000+' },
      { name: 'Brand Guidelines', price: '₹15,000+' },
      { name: 'Marketing Collateral', price: '₹5,000+' },
      { name: 'Social Media Creative Design', price: '₹8,000/month+' },
      { name: 'Advertising Creatives', price: '₹5,000+' },
      { name: 'Campaign Creative Direction', price: '₹15,000+' },
      { name: 'Presentation & Corporate Design', price: '₹7,500+' },
      { name: 'Creative Strategy', price: '₹15,000+' }
    ]
  },
  {
    id: 'content-video',
    number: '11',
    title: 'Content & Video',
    category: 'Design & Creative',
    icon: 'Video',
    startingPriceRange: 'Starting from ₹1,500',
    subServices: [
      { name: 'Content Strategy', price: '₹10,000+', popular: true },
      { name: 'Website Content', price: '₹10,000+' },
      { name: 'SEO Content', price: '₹8,000/month+' },
      { name: 'Blog Writing', price: '₹1,500/blog+', popular: true },
      { name: 'Social Media Content', price: '₹10,000/month+' },
      { name: 'Copywriting', price: '₹5,000+' },
      { name: 'Ad Copy', price: '₹3,000+' },
      { name: 'Video Content Strategy', price: '₹10,000+' },
      { name: 'Corporate Videos', price: '₹25,000+' },
      { name: 'Promotional Videos', price: '₹15,000+' },
      { name: 'Social Media Videos', price: '₹5,000/video+' },
      { name: 'Reels & Short-Form Videos', price: '₹3,000/video+', popular: true },
      { name: 'Motion Graphics', price: '₹7,500/video+', popular: true },
      { name: 'Video Editing', price: '₹3,000/video+' },
      { name: 'Explainer Videos', price: '₹20,000+', popular: true }
    ]
  },
  {
    id: 'reputation-conversion',
    number: '12',
    title: 'Reputation & Conversion',
    category: 'Growth & Conversion',
    icon: 'Award',
    startingPriceRange: 'Starting from ₹5,000/month',
    subServices: [
      { name: 'Online Reputation Management', price: '₹15,000/month+', popular: true },
      { name: 'Brand Reputation Management', price: '₹20,000/month+' },
      { name: 'Review & Rating Management', price: '₹8,000/month+' },
      { name: 'Google Business Profile Reputation', price: '₹8,000/month+' },
      { name: 'Customer Feedback Management', price: '₹8,000/month+' },
      { name: 'Reputation Monitoring', price: '₹5,000/month+' },
      { name: 'Conversion Rate Optimization (CRO)', price: '₹20,000+', popular: true },
      { name: 'Landing Page Optimization', price: '₹10,000+', popular: true },
      { name: 'Website Conversion Optimization', price: '₹20,000+' },
      { name: 'Lead Conversion Optimization', price: '₹15,000+' },
      { name: 'User Journey Optimization', price: '₹15,000+' },
      { name: 'A/B Testing', price: '₹10,000+' },
      { name: 'Conversion Analytics', price: '₹10,000+' },
      { name: 'Funnel Optimization', price: '₹20,000+', popular: true }
    ]
  }
];
