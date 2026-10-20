export type PageId = 'home' | 'about' | 'services' | 'portfolio' | 'pricing' | 'areas-we-serve' | 'career' | 'contact' | 'blog' | 'admin' | 'terms' | 'privacy' | 'education' | 'sitemap';

export type BlogCategory =
  | 'all'
  | 'ai'
  | 'website'
  | 'application'
  | 'digital-marketing'
  | 'social-media'
  | 'ai-automation'
  | 'company-news';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  content: string[];
  keyTakeaways: string[];
  category: BlogCategory;
  categoryLabel: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  coverImage: string;
  tags: string[];
  viewsCount?: number;
  likesCount?: number;
}

export interface JobOpening {
  id: string;
  title: string;
  department: 'Engineering' | 'Marketing' | 'Design' | 'Operations';
  location: string;
  type: string;
  experience: string;
  compensation: string;
  description: string;
  requirements: string[];
  skills: string[];
}

export interface SubServiceItem {
  id?: string;
  name: string;
  price?: string;
  categoryGroup?: string;
  note?: string;
  popular?: boolean;
  requiresAdSpend?: boolean;
  image?: string;
  imageAlt?: string;
  description?: string;
  shortDesc?: string;
  deliverables?: string[];
  techStack?: string[];
  timeline?: string;
  parentServiceId?: string;
  parentServiceName?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  features: string[];
  metrics: string;
  startingPrice?: string;
  popular?: boolean;
  category?: 'development' | 'design' | 'marketing' | 'analytics' | 'ai' | 'support' | 'growth';
  categoryLabel?: string;
  subServices?: SubServiceItem[];
  pricingNote?: string;
  tip?: string;
  image?: string;
  imageAlt?: string;
  requiresAdSpend?: boolean;
  adSpendNote?: string;
}

export interface ServiceCategoryRateCard {
  id: string;
  number: string;
  title: string;
  category: string;
  icon: string;
  startingPriceRange: string;
  subServices: SubServiceItem[];
  benchmarkNote?: string;
  tip?: string;
  requiresAdSpend?: boolean;
  adSpendNote?: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  tagline: string;
  popular?: boolean;
  priceMonthly: string;
  priceOneTime: string;
  period: string;
  description: string;
  features: string[];
  deliverables: string[];
  ctaText: string;
}

export interface PricingAddon {
  id: string;
  name: string;
  price: string;
  description: string;
  icon: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  category: 'web' | 'marketing' | 'seo' | 'branding' | 'visiting-card' | 'brochure' | 'banners' | 'social' | 'all' | string;
  categoryLabel: string;
  image: string;
  videoUrl?: string;
  mediaType?: 'image' | 'video';
  tags: string[];
  results: string;
  description: string;
  linkText?: string;
  liveUrl?: string;
}

export interface FounderInfo {
  name: string;
  role: string;
  image: string;
  bio: string;
  philosophy: string;
  phone: string;
  email: string;
  highlights: string[];
}

export interface CoFounderInfo {
  isPublished: boolean;
  name: string;
  role: string;
  image: string;
  bio: string;
  philosophy: string;
  phone: string;
  email: string;
  highlights: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  highlight: string;
  serviceCategory?: string;
  isRealClient?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  icon: string;
  duration?: string;
  objective?: string;
  stages?: {
    title: string;
    description: string;
  }[];
  tools?: string[];
  verificationGate?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image: string;
  specialties: string[];
  featured?: boolean;
}
