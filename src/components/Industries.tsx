import {
  Building2,
  UtensilsCrossed,
  ShoppingBag,
  Rocket,
  Store,
  Briefcase,
  Hotel,
  UserCheck,
  ArrowUpRight,
} from 'lucide-react';
import { INDUSTRIES, type IndustryItem } from '../data/industries';

interface IndustriesProps {
  onExploreServiceSlug: (slug: string) => void;
}

const MOTIF_ICON: Record<IndustryItem['motif'], typeof Building2> = {
  'real-estate': Building2,
  restaurants: UtensilsCrossed,
  ecommerce: ShoppingBag,
  startups: Rocket,
  'small-business': Store,
  professional: Briefcase,
  hospitality: Hotel,
  'personal-brand': UserCheck,
};

export function Industries({ onExploreServiceSlug }: IndustriesProps) {
  return (
    <section id="industries" className="bg-white py-20 lg:py-28 border-b border-[#071B3A]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
              Industries We Serve
            </p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-[1.15]">
              Digital execution tailored to diverse sectors.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#252B35]/78 max-w-md">
            From hospitality and e-commerce to startups, professional firms, and real estate, we
            adapt creative strategy to how your buyers actually evaluate trust.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#071B3A]/10 border border-[#071B3A]/10 rounded-sm overflow-hidden">
          {INDUSTRIES.map((industry) => {
            const Icon = MOTIF_ICON[industry.motif];
            return (
              <div
                key={industry.id}
                className="group flex flex-col bg-white p-6 sm:p-7 hover:bg-[#F7F8FA] transition-colors duration-200"
              >
                {/* Clean architectural visual band */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#071B3A]/8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-[#071B3A] text-[#D9A52E]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <button
                    type="button"
                    onClick={() => onExploreServiceSlug(industry.recommendedServiceSlug)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-[#071B3A]/45 hover:text-[#071B3A] hover:bg-[#071B3A]/5 transition-colors cursor-pointer"
                    aria-label={`Explore relevant service for ${industry.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="font-[Manrope] text-lg font-bold text-[#071B3A]">
                  {industry.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#252B35]/80">
                  {industry.summary}
                </p>

                <p className="mt-auto pt-5 text-xs text-[#124A8A] font-medium">
                  {industry.focusAreas}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
