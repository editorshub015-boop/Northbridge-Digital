export interface AboutPillar {
  index: string;
  title: string;
  body: string;
}

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SupportFaq {
  id: string;
  question: string;
  answer: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01',
    title: 'Creative Craft',
    body: 'Design and video work shaped with care, so your business looks polished and credible.',
  },
  {
    index: '02',
    title: 'Strategic Thinking',
    body: 'Every deliverable starts with your goals and audience, not with a template.',
  },
  {
    index: '03',
    title: 'Practical Technology',
    body: 'Websites, AI tools, and automations chosen because they are useful and manageable.',
  },
  {
    index: '04',
    title: 'International Outlook',
    body: 'Communication and creative work adapted to clients and audiences in different markets.',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    index: '01',
    title: 'One Coordinated Partner',
    description:
      'Creative, web, marketing, and AI services work together, so your message stays consistent.',
  },
  {
    index: '02',
    title: 'Clear Communication',
    description:
      'You know what is being worked on, what we need from you, and what comes next.',
  },
  {
    index: '03',
    title: 'Defined Deliverables',
    description: 'Scope is agreed in writing before work begins, so expectations are shared.',
  },
  {
    index: '04',
    title: 'Tailored Work',
    description:
      'We adapt each project to your brand, market, and budget instead of reusing a fixed package.',
  },
  {
    index: '05',
    title: 'Considered Quality',
    description:
      'Work is reviewed for detail, clarity, and consistency before it reaches you.',
  },
  {
    index: '06',
    title: 'Built to Last',
    description:
      'Organized files and maintainable systems make future updates easier for your team.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We talk through your business, goals, audience, and requirements to understand what you need.',
  },
  {
    number: '02',
    title: 'Strategy & Scope',
    description:
      'We recommend an approach and set out the deliverables, timeline, and cost for your approval.',
  },
  {
    number: '03',
    title: 'Concept & Design',
    description:
      'We develop the creative direction and share it with you before moving into full production.',
  },
  {
    number: '04',
    title: 'Production',
    description:
      'We create, build, or set up the agreed work and keep you informed as it progresses.',
  },
  {
    number: '05',
    title: 'Review & Refinement',
    description:
      'You review the work, and we refine it with your feedback within the agreed scope.',
  },
  {
    number: '06',
    title: 'Delivery & Support',
    description:
      'We hand over final files or launch the work, and explain how to use and maintain it.',
  },
];

export const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: 'international-clients',
    question: 'Do you work with international clients?',
    answer:
      'Yes. We welcome inquiries from the United States, United Kingdom, Canada, Australia, the UAE, Europe, South Asia, and other markets. Meeting times and communication channels are agreed at the start of a project.',
  },
  {
    id: 'getting-started',
    question: 'How do I start a project?',
    answer:
      'Tell us about your goals through the project inquiry form. We review the details, ask any questions we have, and then discuss a suitable scope with you.',
  },
  {
    id: 'pricing-currencies',
    question: 'How is pricing decided, and in which currencies?',
    answer:
      'Pricing depends on the scope and complexity of the work. You can choose USD, EUR, GBP, or AED for your budget in the inquiry form. The final price and currency are confirmed in your written proposal.',
  },
  {
    id: 'multiple-services',
    question: 'Can I combine several services?',
    answer:
      'Yes. Many goals involve more than one discipline, such as branding with a website. Choose the multiple services option in the inquiry form and describe what you have in mind.',
  },
  {
    id: 'integrations',
    question: 'Can you work with the tools we already use?',
    answer:
      'Often, yes. Let us know which website platform, CRM, or marketing tools you use, and we will confirm what is possible before agreeing on the scope.',
  },
  {
    id: 'project-handoff',
    question: 'What happens when the project is complete?',
    answer:
      'We deliver the final files or launch the agreed work, along with guidance on using it. File formats, ownership, and any ongoing support are set out in your project agreement.',
  },
];
