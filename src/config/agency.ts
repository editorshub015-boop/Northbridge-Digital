export type SupportedCurrency = 'USD' | 'EUR' | 'GBP' | 'AED';
export type SupportedLocale = 'en';

export interface SocialLinkConfig {
  id: 'instagram' | 'youtube' | 'facebook' | 'linkedin' | 'whatsapp';
  label: string;
  url: string;
  configured: boolean;
}

const cleanEnv = (val: string | undefined): string => (val ?? '').trim();

const sanitizeHttpUrl = (raw: string): string => {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
};

const rawWhatsapp = cleanEnv(import.meta.env.VITE_WHATSAPP_NUMBER).replace(/[^\d]/g, '');
const rawContactEmail = cleanEnv(import.meta.env.VITE_CONTACT_EMAIL);
const rawLogoUrl = sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_LOGO_URL)) || (cleanEnv(import.meta.env.VITE_LOGO_URL).startsWith('/') ? cleanEnv(import.meta.env.VITE_LOGO_URL) : '');

export const AGENCY_CONFIG = {
  brandName: 'Northbridge Digital',
  legalName: 'Northbridge Digital',
  /** Optional marketing copy only — never rendered inside the logo itself */
  marketingTagline: 'Listings to Leads',
  /**
   * Official Northbridge Digital logo asset.
   * Can be overridden via VITE_LOGO_URL if needed.
   */
  logoUrl:
    rawLogoUrl ||
    '/assets/aistudio/c2374f1d-63e0-4d69-a089-deb4f24af982_1b482605.png',
  defaultLocale: 'en' as SupportedLocale,
  supportedLocales: [{ code: 'en', label: 'English' }],
  colors: {
    navy: '#071B3A',
    deepNavy: '#061329',
    royalBlue: '#124A8A',
    gold: '#D9A52E',
    white: '#FFFFFF',
    lightBackground: '#F7F8FA',
    bodyText: '#252B35',
  },
  contact: {
    /** Configure via VITE_CONTACT_EMAIL in environment variables */
    email: rawContactEmail,
    /** Digits only including country code, e.g. 15551234567 */
    whatsappNumber: rawWhatsapp,
    whatsappConfigured: rawWhatsapp.length >= 7 && rawWhatsapp.length <= 15,
    defaultWhatsappGreeting:
      'Hello Northbridge Digital, I would like to learn more about your services and discuss a project.',
    responseNote: 'International inquiries across time zones are reviewed during business hours.',
  },
  targetMarkets: [
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'United Arab Emirates',
    'European Union',
    'Pakistan',
    'India',
    'Bangladesh',
    'International Markets',
  ],
  currencies: ['USD', 'EUR', 'GBP', 'AED'] as SupportedCurrency[],
  /** Configure real URLs via environment variables once official accounts are launched */
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_INSTAGRAM)),
      configured: Boolean(sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_INSTAGRAM))),
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_YOUTUBE)),
      configured: Boolean(sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_YOUTUBE))),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_FACEBOOK)),
      configured: Boolean(sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_FACEBOOK))),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_LINKEDIN)),
      configured: Boolean(sanitizeHttpUrl(cleanEnv(import.meta.env.VITE_SOCIAL_LINKEDIN))),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: rawWhatsapp.length >= 7 ? `https://wa.me/${rawWhatsapp}` : '',
      configured: rawWhatsapp.length >= 7 && rawWhatsapp.length <= 15,
    },
  ] as SocialLinkConfig[],
};

export function buildWhatsAppUrl(customMessage?: string, overrideNumber?: string): string | null {
  const num = (overrideNumber ?? AGENCY_CONFIG.contact.whatsappNumber).replace(/[^\d]/g, '');
  if (num.length < 7 || num.length > 15) return null;
  const text = (customMessage ?? AGENCY_CONFIG.contact.defaultWhatsappGreeting).trim();
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${num}${encoded ? `?text=${encoded}` : ''}`;
}

export function formatBudgetRange(
  minUsd: number | null,
  maxUsd: number | null,
  currency: SupportedCurrency
): string {
  const rates: Record<SupportedCurrency, number> = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    AED: 3.67,
  };
  const fmt = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  });
  const rate = rates[currency];
  if (minUsd === null && maxUsd !== null) {
    return `Under ${fmt.format(Math.round((maxUsd * rate) / 100) * 100)}`;
  }
  if (minUsd !== null && maxUsd === null) {
    return `${fmt.format(Math.round((minUsd * rate) / 100) * 100)}+`;
  }
  if (minUsd !== null && maxUsd !== null) {
    const low = Math.round((minUsd * rate) / 100) * 100;
    const high = Math.round((maxUsd * rate) / 100) * 100;
    return `${fmt.format(low)} – ${fmt.format(high)}`;
  }
  return 'Custom / Flexible';
}

export function formatInternationalDate(isoString: string, locale = 'en-US'): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

/**
 * Lightweight i18n-ready dictionary structure.
 * Add additional locale objects (e.g. 'ar', 'de', 'fr', 'ur') here later without refactoring UI.
 */
export const TRANSLATIONS = {
  en: {
    nav: {
      services: 'Services',
      industries: 'Industries',
      work: 'Work',
      process: 'Process',
      about: 'About',
      cta: "Let's Work Together",
    },
    hero: {
      eyebrow: 'International Digital Agency',
      headline: 'Creative Digital Solutions That Move Businesses Forward.',
      subtext:
        'We help businesses build a powerful digital presence through creative design, strategic marketing, modern websites and intelligent AI solutions.',
      primaryCta: "Let's Work Together",
      secondaryCta: 'Explore Our Services',
    },
  },
} as const;

export const HERO_IMAGE_URL = '/src/assets/images/hero_agency_studio_1798007782209.jpg';
