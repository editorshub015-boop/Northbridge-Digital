import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { TRANSLATIONS } from '../config/agency';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
  activeSection?: string;
}

const NAV_ITEMS = [
  { id: 'services', label: TRANSLATIONS.en.nav.services },
  { id: 'industries', label: TRANSLATIONS.en.nav.industries },
  { id: 'work', label: TRANSLATIONS.en.nav.work },
  { id: 'process', label: TRANSLATIONS.en.nav.process },
  { id: 'about', label: TRANSLATIONS.en.nav.about },
];

export function Navbar({ onNavigateSection, onGoHome, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#061329]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-[#071B3A] border-b border-white/10'
      }`}
    >
      {/* Strict 3-zone Top Bar Contract */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand mark / single line wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onGoHome();
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9A52E] rounded-sm"
          aria-label="Northbridge Digital — Home"
        >
          <BrandLogo tone="light" />
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.id);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[2px] bg-[#D9A52E] transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#D9A52E] px-5 py-2.5 text-sm font-semibold text-[#061329] hover:bg-[#c49222] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {TRANSLATIONS.en.nav.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-sm border border-white/15 text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-white/10 bg-[#061329] px-5 pb-6 pt-3 animate-nb-in"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.id);
                }}
                className="flex min-h-[48px] items-center text-base font-medium text-white/90 hover:text-[#D9A52E] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => handleLink('contact')}
                className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#D9A52E] px-5 py-3 text-base font-semibold text-[#061329] hover:bg-[#c49222] transition-colors cursor-pointer"
              >
                {TRANSLATIONS.en.nav.cta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
