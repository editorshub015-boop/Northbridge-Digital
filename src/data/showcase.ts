import type { ServiceVisualType } from './services';

export const SHOWCASE_CATEGORIES = [
  'All',
  'Video',
  'Design & Branding',
  'Web',
  'Marketing',
  'Real Estate',
  'AI & Automation',
] as const;

export type ShowcaseCategory = (typeof SHOWCASE_CATEGORIES)[number];

export interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ShowcaseCategory, 'All'>;
  /** Every entry is illustrative. Add real client work only with written approval. */
  label: 'Concept Work' | 'Demo Project';
  format: string;
  serviceSlug: string;
  summary: string;
  scopeOverview: string[];
  deliverables: string[];
  /** The first word is shown on the card; the full note is shown in the detail view. */
  durationNote?: string;
  visual: ServiceVisualType;
}

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'travel-brand-film',
    title: 'City Travel Brand Film',
    category: 'Video',
    label: 'Concept Work',
    format: 'Video Storyboard',
    serviceSlug: 'video-editing',
    summary:
      'A storyboard concept for a short travel film, built around warm color grading and a calm, cinematic pace.',
    scopeOverview: [
      'Explores how one edit can be adapted for widescreen and vertical formats.',
      'Uses captions so the story still works without sound.',
    ],
    deliverables: ['Storyboard frames', 'Color direction', 'Caption style'],
    durationNote: '0:45 concept length',
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_video_editing_1798007782729.jpg',
      alt: 'Video editor grading footage of a historic town at sunset',
    },
  },
  {
    id: 'stationery-suite',
    title: 'Professional Stationery Suite',
    category: 'Design & Branding',
    label: 'Concept Work',
    format: 'Print Design',
    serviceSlug: 'graphic-design',
    summary:
      'A navy and gold stationery concept showing how a restrained palette can feel premium across printed pieces.',
    scopeOverview: [
      'Applies one mark consistently across cards, folders, and notebooks.',
      'Focuses on material, spacing, and quiet detail over decoration.',
    ],
    deliverables: ['Business cards', 'Presentation folder', 'Notebook and letterhead'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_graphic_branding_1798007783510.jpg',
      alt: 'Navy and gold business cards with matching folder and notebooks',
    },
  },
  {
    id: 'editorial-website',
    title: 'Editorial Business Website',
    category: 'Web',
    label: 'Demo Project',
    format: 'Website Design',
    serviceSlug: 'website-development',
    summary:
      'A demo website layout using a structured grid to organize varied content into a clear, readable page.',
    scopeOverview: [
      'Demonstrates a modular layout that adapts from desktop to mobile.',
      'Places the main call to action where visitors naturally pause.',
    ],
    deliverables: ['Homepage layout', 'Responsive page templates', 'Reusable components'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_web_design_1798007783322.jpg',
      alt: 'Website layout with a modular grid displayed on a desktop monitor',
    },
  },
  {
    id: 'property-launch',
    title: 'Modern Residence Launch',
    category: 'Real Estate',
    label: 'Concept Work',
    format: 'Listing Campaign',
    serviceSlug: 'real-estate-marketing',
    summary:
      'A property launch concept that presents a contemporary home through one consistent visual style.',
    scopeOverview: [
      'Coordinates listing visuals, a property page, and social posts.',
      'Leads each channel toward a single viewing request.',
    ],
    deliverables: ['Listing visuals', 'Property landing page', 'Social launch set'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_real_estate_1798007784774.jpg',
      alt: 'Contemporary house with pool photographed at dusk',
    },
  },
  {
    id: 'social-content-plan',
    title: 'Four-Week Content Plan',
    category: 'Marketing',
    label: 'Demo Project',
    format: 'Content Calendar',
    serviceSlug: 'social-media-management',
    summary:
      'A sample publishing calendar that balances reels, posts, stories, and guides across a working month.',
    scopeOverview: [
      'Shows how content themes repeat without becoming repetitive.',
      'Includes time for copywriting and review before publishing.',
    ],
    deliverables: ['Content calendar', 'Post templates', 'Caption framework'],
    visual: {
      kind: 'plate',
      variant: 'social-calendar',
      alt: 'Illustration of a weekly social media publishing calendar',
    },
  },
  {
    id: 'insights-dashboard',
    title: 'Automated Insights Dashboard',
    category: 'AI & Automation',
    label: 'Demo Project',
    format: 'Workflow Concept',
    serviceSlug: 'ai-solutions',
    summary:
      'A workflow concept that gathers marketing data in one view and highlights what needs attention.',
    scopeOverview: [
      'Maps how information could move between tools without manual copying.',
      'Keeps a person responsible for reviewing results and making decisions.',
    ],
    deliverables: ['Workflow map', 'Dashboard layout', 'Review checklist'],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_ai_marketing_1798007783629.jpg',
      alt: 'Tablet showing a dashboard of charts on a meeting table',
    },
  },
];
