export type ServiceVisualType =
  | { kind: 'photo'; src: string; alt: string }
  | {
      kind: 'plate';
      variant: 'social-calendar' | 'digital-funnel' | 'brand-system';
      alt: string;
    };

export interface ServiceApproachPoint {
  heading: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  /** Used in the URL: #/services/<slug>. Keep in sync with public/sitemap.xml. */
  slug: string;
  /** Must match an entry in ALLOWED_SERVICES in server.ts. */
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  deliverables: string[];
  idealFor: string[];
  approachPoints: ServiceApproachPoint[];
  visual: ServiceVisualType;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'video-editing',
    index: '01',
    slug: 'video-editing',
    title: 'Video Editing',
    shortTitle: 'Video Editing',
    summary:
      'Clean, well-paced edits for social media, brand films, promotions, and long-form content.',
    overview:
      'We turn raw footage into polished video that holds attention and suits the platform it is made for, from short vertical clips to longer brand and educational pieces.',
    deliverables: [
      'Short-form reels and vertical clips',
      'Promotional and brand videos',
      'Long-form and YouTube editing',
      'Captions, titles, and motion graphics',
      'Color correction and audio cleanup',
    ],
    idealFor: [
      'Businesses publishing regular social video',
      'Creators and personal brands with raw footage to shape',
      'Teams launching a product, property, or campaign',
    ],
    approachPoints: [
      {
        heading: 'Start with the purpose',
        detail:
          'We confirm the audience, platform, and intended action before cutting, so length, format, and pacing follow from the goal.',
      },
      {
        heading: 'Shape the story',
        detail:
          'We select the strongest moments, build a clear structure, and remove anything that slows the message down.',
      },
      {
        heading: 'Finish for every screen',
        detail:
          'Color, sound, captions, and graphics are refined, then exported in the aspect ratios your channels need.',
      },
    ],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_video_editing_1798007782729.jpg',
      alt: 'Video editor working at a dual-monitor color grading desk in a dark studio',
    },
  },
  {
    id: 'graphic-design',
    index: '02',
    slug: 'graphic-design',
    title: 'Graphic Designing',
    shortTitle: 'Graphic Design',
    summary:
      'Consistent, professional visuals for digital campaigns, print, presentations, and everyday use.',
    overview:
      'We design clear, on-brand graphics that make your business look considered wherever people meet it, whether on a phone screen, a printed page, or a pitch deck.',
    deliverables: [
      'Social media graphics and templates',
      'Flyers, brochures, and print layouts',
      'Advertising creative and banners',
      'Presentation and document design',
      'Business stationery',
    ],
    idealFor: [
      'Businesses that need regular marketing materials',
      'Teams whose visuals have become inconsistent',
      'Organizations preparing an event, launch, or pitch',
    ],
    approachPoints: [
      {
        heading: 'Clarify the message',
        detail:
          'We agree on the one thing each piece must communicate, then build the visual hierarchy around it.',
      },
      {
        heading: 'Design within your brand',
        detail:
          'Your existing colors, type, and tone guide the work. Where those are undefined, we help set simple rules first.',
      },
      {
        heading: 'Prepare files you can use',
        detail:
          'Final artwork is exported for its destination, with the right dimensions and formats for web or print.',
      },
    ],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_graphic_branding_1798007783510.jpg',
      alt: 'Navy and gold business cards, folder, and stationery arranged on a stone surface',
    },
  },
  {
    id: 'social-media-management',
    index: '03',
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    summary:
      'Organized planning, content creation, and publishing that keep your channels active and on-brand.',
    overview:
      'We bring structure to your social presence with a clear content plan, consistent visuals, and a publishing routine that reflects how your business actually works.',
    deliverables: [
      'Monthly content calendar',
      'Post, story, and reel creation',
      'Caption writing',
      'Scheduling and publishing',
      'Performance summaries',
    ],
    idealFor: [
      'Businesses without time to post consistently',
      'Brands establishing a presence in a new market',
      'Owners who want one plan across several channels',
    ],
    approachPoints: [
      {
        heading: 'Set the direction',
        detail:
          'We review your current channels and audience, then agree on content themes and a realistic posting rhythm.',
      },
      {
        heading: 'Plan before publishing',
        detail:
          'Content is prepared ahead of time in a shared calendar, so you can review it before anything goes live.',
      },
      {
        heading: 'Learn and adjust',
        detail:
          'We look at what people respond to and use it to shape the next round of content.',
      },
    ],
    visual: {
      kind: 'plate',
      variant: 'social-calendar',
      alt: 'Illustration of a weekly social media publishing calendar',
    },
  },
  {
    id: 'website-development',
    index: '04',
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Website Development',
    summary:
      'Modern, responsive websites that explain your business clearly and make it easy to get in touch.',
    overview:
      'We design and build websites that load quickly, read well on every screen, and guide visitors toward a clear next step.',
    deliverables: [
      'Business and corporate websites',
      'Landing pages',
      'Online store setup',
      'Responsive design for mobile and desktop',
      'Foundational on-page SEO',
      'Contact and inquiry forms',
    ],
    idealFor: [
      'New businesses that need a first website',
      'Companies replacing an outdated site',
      'Campaigns that need a focused landing page',
    ],
    approachPoints: [
      {
        heading: 'Map the structure',
        detail:
          'We define the pages, content, and visitor journeys before visual design begins.',
      },
      {
        heading: 'Design and build responsively',
        detail:
          'Layouts are planned for phones and desktops from the start, with attention to speed, readability, and accessibility.',
      },
      {
        heading: 'Test and hand over',
        detail:
          'We check the site across screen sizes, prepare it for launch, and walk you through how to manage it.',
      },
    ],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_web_design_1798007783322.jpg',
      alt: 'Desktop monitor showing a website layout on a desk in a modern office',
    },
  },
  {
    id: 'digital-marketing',
    index: '05',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    summary:
      'Focused campaigns that connect the right audience to a clear offer and a well-built landing page.',
    overview:
      'We plan and run digital campaigns that link strategy, creative, and landing pages, so each part of the journey supports the next.',
    deliverables: [
      'Campaign strategy and planning',
      'Paid social and search advertising',
      'Ad creative and copywriting',
      'Landing page recommendations',
      'Tracking setup and reporting',
    ],
    idealFor: [
      'Businesses looking for more qualified inquiries',
      'Brands entering a new region or audience',
      'Teams running ads without clear measurement',
    ],
    approachPoints: [
      {
        heading: 'Define what success means',
        detail:
          'We agree on the goal, audience, budget, and measurements before a campaign begins.',
      },
      {
        heading: 'Align message and destination',
        detail:
          'Ads and landing pages are planned together, so visitors find what they were promised.',
      },
      {
        heading: 'Measure and refine',
        detail:
          'We review the data regularly and adjust creative, targeting, and spend based on what it shows.',
      },
    ],
    visual: {
      kind: 'plate',
      variant: 'digital-funnel',
      alt: 'Illustration of a campaign funnel from audience reach to qualified inquiries',
    },
  },
  {
    id: 'real-estate-marketing',
    index: '06',
    slug: 'real-estate-marketing',
    title: 'Real Estate Marketing',
    shortTitle: 'Real Estate Marketing',
    summary:
      'Property videos, listing visuals, and campaigns that present homes and developments at their best.',
    overview:
      'We help agents, brokers, and developers present properties professionally and turn listing interest into conversations.',
    deliverables: [
      'Property video editing',
      'Listing graphics and brochures',
      'Property landing pages',
      'Social campaigns for listings',
      'Agent and brokerage branding',
    ],
    idealFor: [
      'Agents and brokers promoting active listings',
      'Developers launching a new project',
      'Property teams building a recognizable brand',
    ],
    approachPoints: [
      {
        heading: 'Understand the property and buyer',
        detail:
          'We identify who the property suits and which features matter most to them.',
      },
      {
        heading: 'Create a consistent listing package',
        detail:
          'Video, graphics, and page design share one look, so the property is recognizable across every channel.',
      },
      {
        heading: 'Make it easy to inquire',
        detail:
          'Each piece leads to a clear next step, such as requesting details or arranging a viewing.',
      },
    ],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_real_estate_1798007784774.jpg',
      alt: 'Modern two-story house with a swimming pool, lit up at dusk',
    },
  },
  {
    id: 'ai-solutions',
    index: '07',
    slug: 'ai-solutions',
    title: 'AI Solutions & Automation',
    shortTitle: 'AI Solutions',
    summary:
      'Practical AI assistants and automated workflows that reduce repetitive work for your team.',
    overview:
      'We identify where AI and automation can genuinely help, then set up tools that fit the way your business already operates.',
    deliverables: [
      'AI chat assistants',
      'Inquiry and follow-up automation',
      'Workflow and tool integrations',
      'AI-assisted content workflows',
      'Team guidance and documentation',
    ],
    idealFor: [
      'Teams spending hours on repetitive admin',
      'Businesses answering the same questions every day',
      'Owners exploring AI who want a practical starting point',
    ],
    approachPoints: [
      {
        heading: 'Find the right use case',
        detail:
          'We look at your daily tasks and choose the ones where automation offers clear, practical value.',
      },
      {
        heading: 'Start small and test',
        detail:
          'We begin with one focused workflow and check it against real situations before expanding.',
      },
      {
        heading: 'Keep people in control',
        detail:
          'We define when a person should step in, and document how the system works so your team can manage it.',
      },
    ],
    visual: {
      kind: 'photo',
      src: '/src/assets/images/service_ai_marketing_1798007783629.jpg',
      alt: 'Tablet displaying charts and data beside a laptop and notebook on a meeting table',
    },
  },
  {
    id: 'branding-creative',
    index: '08',
    slug: 'branding-creative',
    title: 'Branding & Creative Solutions',
    shortTitle: 'Branding',
    summary:
      'Logos, visual identities, and brand guidelines that give your business a clear, consistent look.',
    overview:
      'We build brand identities that are distinctive, easy to apply, and ready to grow with your business across digital and print.',
    deliverables: [
      'Logo design',
      'Color and typography systems',
      'Brand guidelines',
      'Brand messaging and tone',
      'Launch-ready brand assets',
    ],
    idealFor: [
      'New businesses creating their first identity',
      'Established companies ready for a refresh',
      'Brands that look different on every channel',
    ],
    approachPoints: [
      {
        heading: 'Discover what sets you apart',
        detail:
          'We learn about your business, audience, and competitors to establish a clear position.',
      },
      {
        heading: 'Develop the identity',
        detail:
          'We explore visual directions with you and refine the chosen one into a complete system.',
      },
      {
        heading: 'Document it for daily use',
        detail:
          'Simple guidelines and organized files help everyone apply the brand consistently.',
      },
    ],
    visual: {
      kind: 'plate',
      variant: 'brand-system',
      alt: 'Illustration of a brand identity sheet with typography and color swatches',
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
