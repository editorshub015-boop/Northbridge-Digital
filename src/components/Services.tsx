import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { ServiceVisual } from './ServiceVisual';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export function Services({ onSelectService, onRequestQuote }: ServicesProps) {
  return (
    <section id="services" className="bg-[#F7F8FA] py-20 lg:py-28 border-b border-[#071B3A]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
              Our Services
            </p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-[1.15]">
              Eight coordinated disciplines under one roof.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#252B35]/78 max-w-md">
            Engage a single capability or combine creative production, web development, marketing,
            and AI automation into one aligned plan.
          </p>
        </div>

        {/* Clean responsive grid with distinct imagery / bespoke visual plates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-sm bg-white border border-[#071B3A]/10 transition-colors duration-200 hover:border-[#071B3A]/25"
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#124A8A]"
                aria-label={`View details for ${service.title}`}
              >
                <ServiceVisual visual={service.visual} aspectClass="aspect-[4/3]" />
              </button>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-[#252B35]/60 mb-2">
                  <span className="font-mono font-medium text-[#D9A52E] tabular-nums">
                    {service.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{service.deliverables.length} core deliverables</span>
                </div>

                <h3 className="font-[Manrope] text-xl font-bold text-[#071B3A] tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-relaxed text-[#252B35]/80">
                  {service.summary}
                </p>

                {/* Preview of key deliverables as quiet unboxed text list */}
                <p className="mt-4 pt-4 border-t border-[#071B3A]/8 text-xs leading-relaxed text-[#252B35]/65">
                  {service.deliverables.slice(0, 3).join(' · ')}
                  {service.deliverables.length > 3 ? ' · More' : ''}
                </p>

                <div className="mt-auto pt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border border-[#071B3A]/20 px-4 py-2 text-sm font-medium text-[#071B3A] hover:border-[#071B3A] hover:bg-[#071B3A]/5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestQuote(service.title)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-sm bg-[#071B3A] px-4 py-2 text-sm font-medium text-white hover:bg-[#124A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Get a Quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
