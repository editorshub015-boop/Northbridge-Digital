import { useState, useEffect, useCallback } from 'react';
import { getServiceBySlug, type ServiceItem } from './data/services';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { ServiceDetailView } from './components/ServiceDetailView';
import { Industries } from './components/Industries';
import { Portfolio } from './components/Portfolio';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Process } from './components/Process';
import { WhatsAppAssistant } from './components/WhatsAppAssistant';
import { ContactForm } from './components/ContactForm';
import { LegalView } from './components/LegalView';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';

type AppRoute =
  | { view: 'home' }
  | { view: 'service'; slug: string }
  | { view: 'legal'; doc: 'privacy' | 'terms' };

function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (cleaned.startsWith('services/')) {
    const slug = cleaned.slice('services/'.length).trim();
    if (getServiceBySlug(slug)) {
      return { view: 'service', slug };
    }
  }
  if (cleaned === 'privacy') return { view: 'legal', doc: 'privacy' };
  if (cleaned === 'terms') return { view: 'legal', doc: 'terms' };
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute(window.location.hash));
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [activeSection, setActiveSection] = useState<string>('services');

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute(window.location.hash));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.view !== 'home') return;
    const ids = ['services', 'industries', 'work', 'process', 'about', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [route.view]);

  const scrollToSection = useCallback((sectionId: string) => {
    const runScroll = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (route.view !== 'home') {
      window.location.hash = `#${sectionId}`;
      setRoute({ view: 'home' });
      window.setTimeout(runScroll, 60);
    } else {
      runScroll();
    }
  }, [route.view]);

  const handleGoHome = useCallback(() => {
    window.location.hash = '';
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectService = useCallback((service: ServiceItem) => {
    window.location.hash = `#/services/${service.slug}`;
    setRoute({ view: 'service', slug: service.slug });
  }, []);

  const handleExploreServiceSlug = useCallback((slug: string) => {
    const match = getServiceBySlug(slug);
    if (match) {
      handleSelectService(match);
    } else {
      scrollToSection('services');
    }
  }, [handleSelectService, scrollToSection]);

  const handleRequestQuote = useCallback((serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToSection('contact');
  }, [scrollToSection]);

  const handleOpenLegal = useCallback((doc: 'privacy' | 'terms') => {
    window.location.hash = `#/${doc}`;
    setRoute({ view: 'legal', doc });
  }, []);

  const currentService = route.view === 'service' ? getServiceBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#252B35] overflow-x-clip">
      <Navbar
        onNavigateSection={scrollToSection}
        onGoHome={handleGoHome}
        activeSection={route.view === 'home' ? activeSection : route.view === 'service' ? 'services' : undefined}
      />

      {route.view === 'service' && currentService ? (
        <ServiceDetailView
          service={currentService}
          onBack={() => scrollToSection('services')}
          onRequestQuote={handleRequestQuote}
          onSelectService={handleSelectService}
        />
      ) : route.view === 'legal' ? (
        <LegalView doc={route.doc} onBack={handleGoHome} />
      ) : (
        <main className="flex-1">
          <Hero
            onStartProject={() => scrollToSection('contact')}
            onExploreServices={() => scrollToSection('services')}
          />
          <About />
          <Services
            onSelectService={handleSelectService}
            onRequestQuote={handleRequestQuote}
          />
          <Industries onExploreServiceSlug={handleExploreServiceSlug} />
          <Portfolio onRequestSimilar={handleRequestQuote} />
          <WhyChooseUs />
          <Process />
          <WhatsAppAssistant onGoToContact={() => scrollToSection('contact')} />
          <ContactForm preselectedService={preselectedService} />
        </main>
      )}

      <Footer
        onNavigateSection={scrollToSection}
        onSelectService={handleSelectService}
        onOpenLegal={handleOpenLegal}
      />

      <CookieBanner onOpenPrivacy={() => handleOpenLegal('privacy')} />
    </div>
  );
}
