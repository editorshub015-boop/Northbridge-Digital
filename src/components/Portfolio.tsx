import { useState, useEffect } from 'react';
import { X, Play, ArrowRight, Check } from 'lucide-react';
import {
  SHOWCASE_CATEGORIES,
  SHOWCASE_ITEMS,
  type ShowcaseCategory,
  type ShowcaseItem,
} from '../data/showcase';
import { SERVICES } from '../data/services';
import { ServiceVisual } from './ServiceVisual';

interface PortfolioProps {
  onRequestSimilar: (serviceTitle: string) => void;
}

export function Portfolio({ onRequestSimilar }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ShowcaseCategory>('All');
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const handleRequestSimilar = (item: ShowcaseItem) => {
    const matched = SERVICES.find((s) => s.slug === item.serviceSlug);
    setSelectedItem(null);
    onRequestSimilar(matched ? matched.title : item.category);
  };

  return (
    <section id="work" className="bg-[#F7F8FA] py-20 lg:py-28 border-b border-[#071B3A]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
              Our Work · Creative Showcase
            </p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-[1.15]">
              Concept work illustrating our craft and standards.
            </h2>
          </div>
          <p className="text-sm text-[#252B35]/75 max-w-md">
            Each entry below is transparently labeled as Concept Work or a Demo Project. Real
            client case studies will be added here only with written approval.
          </p>
        </div>

        {/* Functional Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter showcase by category"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#071B3A]/10"
        >
          {SHOWCASE_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#071B3A] text-white'
                    : 'bg-white text-[#252B35]/80 border border-[#071B3A]/12 hover:border-[#071B3A]/35 hover:text-[#071B3A]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-[#071B3A]/10 rounded-sm p-10 text-center">
            <p className="text-sm text-[#252B35]/75">
              No concept entries are currently listed under this filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-sm bg-white border border-[#071B3A]/10 hover:border-[#071B3A]/30 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="relative block w-full text-left cursor-pointer"
                  aria-label={`Inspect ${item.title}`}
                >
                  <ServiceVisual visual={item.visual} aspectClass="aspect-[4/3]" />
                  {item.format === 'Video Storyboard' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#061329]/25 group-hover:bg-[#061329]/40 transition-colors">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#071B3A] shadow-sm">
                        <Play className="h-5 w-5 ml-0.5" fill="currentColor" aria-hidden="true" />
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-6">
                  {/* Unboxed quiet metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#252B35]/65 mb-2">
                    <span className="font-semibold text-[#124A8A]">{item.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.format}</span>
                  </div>

                  <h3 className="font-[Manrope] text-lg font-bold text-[#071B3A] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#252B35]/78">
                    {item.summary}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between border-t border-[#071B3A]/8">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="text-sm font-semibold text-[#071B3A] hover:text-[#124A8A] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    {item.durationNote && (
                      <span className="text-[11px] font-mono text-[#252B35]/55 tabular-nums">
                        {item.durationNote.split(' ')[0]}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Expandable Project Detail Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061329]/75 backdrop-blur-xs p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-sm border border-[#071B3A]/15 shadow-2xl animate-nb-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-sm bg-[#061329]/85 text-white hover:bg-[#071B3A] transition-colors cursor-pointer"
              aria-label="Close project details"
            >
              <X className="h-5 w-5" />
            </button>

            <ServiceVisual visual={selectedItem.visual} aspectClass="aspect-[16/9]" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#252B35]/65 mb-2">
                <span className="font-semibold text-[#124A8A]">{selectedItem.label}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedItem.format}</span>
                {selectedItem.durationNote && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{selectedItem.durationNote}</span>
                  </>
                )}
              </div>

              <h3
                id="showcase-modal-title"
                className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#071B3A]"
              >
                {selectedItem.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#252B35]/85">
                {selectedItem.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#071B3A]/10">
                <div>
                  <h4 className="font-[Manrope] text-sm font-bold text-[#071B3A] mb-3">
                    Scope Notes
                  </h4>
                  <ul className="space-y-2 text-sm text-[#252B35]/80">
                    {selectedItem.scopeOverview.map((note) => (
                      <li key={note} className="leading-relaxed">
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-[Manrope] text-sm font-bold text-[#071B3A] mb-3">
                    Illustrative Deliverables
                  </h4>
                  <ul className="space-y-2">
                    {selectedItem.deliverables.map((del) => (
                      <li
                        key={del}
                        className="flex items-center gap-2 text-sm font-medium text-[#071B3A]"
                      >
                        <Check className="h-4 w-4 text-[#D9A52E] shrink-0" aria-hidden="true" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#071B3A]/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#252B35]/60">
                  Note: Illustrative showcase item — not attributed to an external client.
                </p>
                <button
                  type="button"
                  onClick={() => handleRequestSimilar(selectedItem)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#D9A52E] px-5 py-2.5 text-sm font-semibold text-[#061329] hover:bg-[#c49222] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Similar Scope</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
