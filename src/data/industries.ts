export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  focusAreas: string;
  motif:
    | 'real-estate'
    | 'restaurants'
    | 'ecommerce'
    | 'startups'
    | 'small-business'
    | 'professional'
    | 'hospitality'
    | 'personal-brand';
  /** Must match a slug in services.ts. */
  recommendedServiceSlug: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    summary: 'Listing visuals, property videos, and campaigns that help buyers picture the space.',
    focusAreas: 'Listings · Property Video · Lead Campaigns',
    motif: 'real-estate',
    recommendedServiceSlug: 'real-estate-marketing',
  },
  {
    id: 'restaurants',
    title: 'Restaurants & Cafés',
    summary: 'Appealing social content and menus that give people a reason to visit or order.',
    focusAreas: 'Social Content · Menus · Local Promotion',
    motif: 'restaurants',
    recommendedServiceSlug: 'social-media-management',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce',
    summary: 'Online stores and advertising that present products clearly and simplify buying.',
    focusAreas: 'Online Stores · Product Ads · Creative',
    motif: 'ecommerce',
    recommendedServiceSlug: 'digital-marketing',
  },
  {
    id: 'startups',
    title: 'Startups',
    summary: 'Brand identities and launch materials that help new ideas look credible early.',
    focusAreas: 'Branding · Launch Sites · Pitch Decks',
    motif: 'startups',
    recommendedServiceSlug: 'branding-creative',
  },
  {
    id: 'small-business',
    title: 'Small Businesses',
    summary: 'Practical websites and marketing that fit your priorities and are easy to maintain.',
    focusAreas: 'Websites · Local Marketing · Design',
    motif: 'small-business',
    recommendedServiceSlug: 'website-development',
  },
  {
    id: 'professional-services',
    title: 'Professional Services',
    summary: 'Clear messaging and streamlined inquiries for firms where trust comes first.',
    focusAreas: 'Automation · Websites · Presentations',
    motif: 'professional',
    recommendedServiceSlug: 'ai-solutions',
  },
  {
    id: 'hospitality',
    title: 'Hotels & Hospitality',
    summary: 'Video and visual storytelling that conveys the experience before guests arrive.',
    focusAreas: 'Brand Video · Social Media · Web',
    motif: 'hospitality',
    recommendedServiceSlug: 'video-editing',
  },
  {
    id: 'personal-brands',
    title: 'Personal Brands',
    summary: 'Consistent graphics and content for creators, coaches, and independent experts.',
    focusAreas: 'Content Design · Reels · Identity',
    motif: 'personal-brand',
    recommendedServiceSlug: 'graphic-design',
  },
];
