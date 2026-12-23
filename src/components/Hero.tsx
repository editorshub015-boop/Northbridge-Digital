import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AGENCY_CONFIG, HERO_IMAGE_URL, TRANSLATIONS } from '../config/agency';

interface HeroProps {
  onStartProject: () => void;
  onExploreServices: () => void;
}

export function Hero({ onStartProject, onExploreServices }: HeroProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-[#071B3A] text-white overflow-hidden nb-grid-dark"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-6 flex flex-col justify-center animate-nb-in">
            <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#D9A52E] mb-5">
              {TRANSLATIONS.en.hero.eyebrow}
            </p>

            <h1 className="font-[Manrope] font-bold tracking-tight text-white leading-[1.08] text-[clamp(2.15rem,4vw,3.5rem)] max-w-xl">
              {TRANSLATIONS.en.hero.headline}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-white/78 max-w-lg">
              {TRANSLATIONS.en.hero.subtext}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#D9A52E] px-6 py-3 text-sm sm:text-base font-semibold text-[#061329] hover:bg-[#c49222] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{TRANSLATIONS.en.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/25 px-6 py-3 text-sm sm:text-base font-medium text-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A52E]"
              >
                {TRANSLATIONS.en.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Dominant Focal Visual Column */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden rounded-sm border border-white/12 bg-[#061329]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Northbridge Digital international creative studio overlooking a city skyline at golden hour"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full lg:h-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-end p-8 nb-grid-dark">
                  <p className="font-[Manrope] text-2xl font-bold text-white">
                    {AGENCY_CONFIG.brandName}
                  </p>
                  <p className="mt-2 text-sm text-white/70">
                    Creative Media · Web Development · Marketing · AI Workflows
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061329]/55 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width disciplined international markets strip */}
      <div className="border-t border-white/10 bg-[#061329]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-white/72">
            <span className="font-medium text-white">Serving global markets</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>US</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>UK</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Canada</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Australia</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>UAE</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Europe</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Pakistan</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>India</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Bangladesh</span>
          </div>
          <div className="text-xs sm:text-sm text-[#D9A52E] font-medium whitespace-nowrap shrink-0">
            {AGENCY_CONFIG.marketingTagline}
          </div>
        </div>
      </div>
    </section>
  );
}
