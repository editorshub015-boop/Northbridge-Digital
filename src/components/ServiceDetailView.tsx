import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { SHOWCASE_ITEMS } from '../data/showcase';
import { ServiceVisual } from './ServiceVisual';

interface ServiceDetailViewProps {
  service: ServiceItem;
  onBack: () => void;
  onRequestQuote: (serviceTitle: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

export function ServiceDetailView({
  service,
  onBack,
  onRequestQuote,
  onSelectService,
}: ServiceDetailViewProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `${service.title} – Northbridge Digital`;
    return () => {
      document.title = 'Northbridge Digital – International Digital Agency';
    };
  }, [service]);

  const relatedWork = SHOWCASE_ITEMS.filter((item) => item.serviceSlug === service.slug);
  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <main className="bg-white min-h-screen animate-nb-in">
      {/* Dark Service Header */}
      <section className="bg-[#071B3A] text-white nb-grid-dark py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-white/75 hover:text-[#D9A52E] transition-colors mb-8 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all services</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D9A52E] mb-4">
                <span>Service {service.index}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="font-sans tracking-wide uppercase">Northbridge Digital</span>
              </div>
              <h1 className="font-[Manrope] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
                {service.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-white/80 max-w-xl">
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestQuote(service.title)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#D9A52E] px-6 py-3 text-sm sm:text-base font-semibold text-[#061329] hover:bg-[#c49222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/25 px-6 py-3 text-sm sm:text-base font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View All Services
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full overflow-hidden rounded-sm border border-white/12">
                <ServiceVisual visual={service.visual} aspectClass="aspect-[4/3] lg:h-full" priority />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Approach */}
      <section className="py-16 lg:py-24 border-b border-[#071B3A]/8">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#071B3A]">
              Included Capabilities
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#252B35]/78">
              Each engagement is tailored to your market, existing brand materials, and business
              objectives.
            </p>
            <ul className="mt-7 divide-y divide-[#071B3A]/10 border-t border-b border-[#071B3A]/10">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3.5 text-[15px] text-[#071B3A] font-medium">
                  <Check className="h-4 w-4 text-[#D9A52E] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 font-[Manrope] text-lg font-bold text-[#071B3A]">
              Well Suited For
            </h3>
            <ul className="mt-3 space-y-2 text-[15px] text-[#252B35]/80">
              {service.idealFor.map((audience) => (
                <li key={audience} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-[#124A8A] shrink-0" />
                  <span>{audience}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#071B3A]">
              How We Approach {service.shortTitle}
            </h2>
            <div className="mt-8 space-y-8">
              {service.approachPoints.map((pt, i) => (
                <div key={pt.heading} className="border-t border-[#071B3A]/12 pt-6">
                  <span className="font-mono text-xs font-medium text-[#D9A52E] tabular-nums">
                    0{i + 1}.
                  </span>
                  <h3 className="mt-1.5 font-[Manrope] text-xl font-bold text-[#071B3A]">
                    {pt.heading}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#252B35]/80">
                    {pt.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Related Concept Work if present */}
            {relatedWork.length > 0 && (
              <div className="mt-14 pt-10 border-t border-[#071B3A]/12">
                <h3 className="font-[Manrope] text-xl font-bold text-[#071B3A]">
                  Related Concept Work
                </h3>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {relatedWork.map((work) => (
                    <div
                      key={work.id}
                      className="overflow-hidden rounded-sm border border-[#071B3A]/10 bg-[#F7F8FA]"
                    >
                      <ServiceVisual visual={work.visual} aspectClass="aspect-[4/3]" />
                      <div className="p-4">
                        <p className="text-xs text-[#252B35]/60">
                          {work.label} · {work.format}
                        </p>
                        <h4 className="mt-1 font-[Manrope] text-base font-bold text-[#071B3A]">
                          {work.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-[#F7F8FA] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4 mb-8">
            <h2 className="font-[Manrope] text-2xl font-bold text-[#071B3A]">
              Explore Complementary Services
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="text-sm font-medium text-[#124A8A] hover:underline whitespace-nowrap cursor-pointer"
            >
              All 8 services
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectService(item)}
                className="group text-left bg-white border border-[#071B3A]/10 hover:border-[#071B3A]/30 rounded-sm p-6 transition-colors cursor-pointer"
              >
                <span className="font-mono text-xs text-[#D9A52E] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-2 font-[Manrope] text-lg font-bold text-[#071B3A] group-hover:text-[#124A8A] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#252B35]/75">
                  {item.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
