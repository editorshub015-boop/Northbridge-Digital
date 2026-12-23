export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  updated: string;
  sections: LegalSection[];
}

/*
 * DRAFT CONTENT: these documents are placeholders describing how the site's code
 * behaves. The business owner must review them, ideally with a legal adviser,
 * and then replace the "Draft" notes below with an effective date.
 */

export const PRIVACY_POLICY: LegalDocument = {
  title: 'Privacy Policy',
  updated: 'Draft: not yet reviewed or in effect',
  sections: [
    {
      heading: 'Information You Provide',
      paragraphs: [
        'The project inquiry form asks for your name, email address, country, service of interest, and project description. You may also choose to provide a phone number, business name, and budget range.',
        'Please do not include passwords, payment details, or other sensitive information in your inquiry.',
      ],
    },
    {
      heading: 'How We Use It',
      paragraphs: [
        'We use inquiry details to review your request, reply to you, and prepare a proposal if you ask for one.',
      ],
    },
    {
      heading: 'Storage and Sharing',
      paragraphs: [
        'Inquiries may be stored on our systems and passed to the business tools we use to manage and respond to them. The providers that host this website and those tools may process this information on our behalf.',
      ],
    },
    {
      heading: 'Browser Storage and Third-Party Services',
      paragraphs: [
        'This website saves your cookie notice choice in your browser. It does not load advertising or tracking cookies by default.',
        'Fonts are loaded from Google Fonts, which means your browser sends technical information, such as your IP address, to Google. If you choose to open WhatsApp or a social media link, that service handles your information under its own policy.',
      ],
    },
    {
      heading: 'Your Choices',
      paragraphs: [
        'You can ask us to access, correct, or delete the information you have sent us by using the contact details on this website. Depending on where you live, you may have additional rights under local law.',
      ],
    },
  ],
};

export const TERMS_AND_CONDITIONS: LegalDocument = {
  title: 'Terms & Conditions',
  updated: 'Draft: not yet reviewed or in effect',
  sections: [
    {
      heading: 'About This Website',
      paragraphs: [
        'This website provides general information about Northbridge Digital and its services. Content may be updated as our services change.',
      ],
    },
    {
      heading: 'Inquiries and Proposals',
      paragraphs: [
        'Sending an inquiry does not create a contract or oblige either party to proceed. Budget ranges shown on this website are for guidance only and are not quotes.',
      ],
    },
    {
      heading: 'Project Agreements',
      paragraphs: [
        'Scope, fees, payment, timelines, revisions, cancellation, and ownership of work are set out in a separate written agreement for each project. If that agreement differs from this page, the agreement applies.',
      ],
    },
    {
      heading: 'Showcase Work',
      paragraphs: [
        'Items labeled Concept Work or Demo Project are illustrative. They do not represent work completed for a client or a promise of particular results.',
      ],
    },
    {
      heading: 'Website Content',
      paragraphs: [
        'Please do not copy or reuse the text, visuals, or branding on this website without permission from the relevant owner.',
      ],
    },
    {
      heading: 'External Links',
      paragraphs: [
        'This website may link to services operated by others. We do not control those services, and their own terms apply when you use them.',
      ],
    },
  ],
};
