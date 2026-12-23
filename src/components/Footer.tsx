import { Instagram, Youtube, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG, type SocialLinkConfig } from '../config/agency';
import { SERVICES, type ServiceItem } from '../data/services';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

const SOCIAL_ICONS: Record<SocialLinkConfig['id'], typeof Instagram> = {
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
  linkedin: Linkedin,
  whatsapp: MessageCircle,
};

export function Footer({ onNavigateSection, onSelectService, onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#061329] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo tone="light" size="footer" />
            <p className="mt-4 text-sm leading-relaxed text-white/70 max-w-xs">
              International creative media, web development, digital marketing, and AI automation
              agency serving growing businesses across global markets.
            </p>

            {/* Configurable social links — zero fake URLs */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {AGENCY_CONFIG.socialLinks.map((social) => {
                const Icon = SOCIAL_ICONS[social.id];
                if (social.configured && social.url) {
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-white/80 hover:border-[#D9A52E] hover:text-[#D9A52E] transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                }
                return (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => onNavigateSection('contact')}
                    title={`${social.label} link pending configuration`}
                    aria-label={`${social.label} — contact us (profile URL not yet configured)`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 text-white/40 hover:border-white/30 hover:text-white/80 transition-colors cursor-pointer"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11px] text-white/45">
              Social icons activate automatically once official profile URLs are configured.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[Manrope] text-sm font-bold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Services' },
                { id: 'industries', label: 'Industries' },
                { id: 'work', label: 'Creative Showcase' },
                { id: 'process', label: 'Work Process' },
                { id: 'support', label: 'Help & Support' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="hover:text-[#D9A52E] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-bold text-white mb-4">Services</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="hover:text-[#D9A52E] transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-sm font-bold text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li>
                <span className="block text-xs text-white/45 mb-0.5">Email</span>
                {AGENCY_CONFIG.contact.email ? (
                  <a
                    href={`mailto:${AGENCY_CONFIG.contact.email}`}
                    className="text-white hover:text-[#D9A52E] transition-colors"
                  >
                    {AGENCY_CONFIG.contact.email}
                  </a>
                ) : (
                  <span className="text-white/60">Configure VITE_CONTACT_EMAIL</span>
                )}
              </li>
              <li>
                <span className="block text-xs text-white/45 mb-0.5">WhatsApp Business</span>
                {AGENCY_CONFIG.contact.whatsappConfigured ? (
                  <a
                    href={`https://wa.me/${AGENCY_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#D9A52E] transition-colors"
                  >
                    +{AGENCY_CONFIG.contact.whatsappNumber}
                  </a>
                ) : (
                  <span className="text-white/60">Configure VITE_WHATSAPP_NUMBER</span>
                )}
              </li>
              <li>
                <span className="block text-xs text-white/45 mb-0.5">Markets Served</span>
                <span className="text-white/75 leading-relaxed">
                  US · UK · Canada · Australia · UAE · Europe · South Asia · Global
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/55">
          <p className="tabular-nums">
            © {year} {AGENCY_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
