import { useState } from 'react';
import type { ServiceVisualType } from '../data/services';

interface ServiceVisualProps {
  visual: ServiceVisualType;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

/**
 * Renders generated editorial photography with a strict Zero-Broken-Image fallback,
 * or bespoke architectural CSS/SVG visual plates for secondary service slots.
 */
export function ServiceVisual({
  visual,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: ServiceVisualProps) {
  const [failed, setFailed] = useState(false);

  if (visual.kind === 'photo' && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#071B3A] ${aspectClass} ${className}`}>
        <img
          src={visual.src}
          alt={visual.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const variant = visual.kind === 'plate' ? visual.variant : 'brand-system';

  return (
    <div
      role="img"
      aria-label={visual.alt}
      className={`relative overflow-hidden ${aspectClass} ${className}`}
    >
      {variant === 'social-calendar' && <SocialCalendarPlate />}
      {variant === 'digital-funnel' && <DigitalFunnelPlate />}
      {variant === 'brand-system' && <BrandSystemPlate />}
    </div>
  );
}

function SocialCalendarPlate() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const cells = [
    { type: 'Reel', active: true, gold: true },
    { type: 'Copy', active: false, gold: false },
    { type: 'Post', active: true, gold: false },
    { type: 'Reel', active: true, gold: true },
    { type: 'Story', active: true, gold: false },
    { type: 'Review', active: false, gold: false },
    { type: 'Post', active: true, gold: false },
    { type: 'Reel', active: true, gold: true },
    { type: 'Guide', active: true, gold: false },
    { type: 'Copy', active: false, gold: false },
    { type: 'Post', active: true, gold: false },
    { type: 'Plan', active: false, gold: false },
  ];

  return (
    <div className="h-full w-full bg-[#071B3A] nb-grid-dark p-6 sm:p-8 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-medium tracking-wide text-white/80">
          Editorial Publishing Grid
        </span>
        <span className="font-mono text-[11px] text-[#D9A52E] tabular-nums">
          IG · FB · Reels
        </span>
      </div>

      <div className="my-auto py-4">
        <div className="grid grid-cols-6 gap-2 mb-2">
          {days.map((d) => (
            <div key={d} className="text-[10px] font-mono text-white/45 text-center">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-6 gap-2">
          {cells.map((c, idx) => (
            <div
              key={idx}
              className={`h-12 sm:h-14 rounded-sm border flex flex-col justify-between p-1.5 transition-colors ${
                c.gold
                  ? 'border-[#D9A52E]/60 bg-[#D9A52E]/15'
                  : c.active
                    ? 'border-[#124A8A]/70 bg-[#124A8A]/35'
                    : 'border-white/10 bg-white/[0.03]'
              }`}
            >
              <span
                className={`text-[9px] font-mono ${
                  c.gold ? 'text-[#D9A52E]' : c.active ? 'text-white/85' : 'text-white/35'
                }`}
              >
                {c.type}
              </span>
              <span
                className={`h-1 w-full rounded-[1px] ${
                  c.gold ? 'bg-[#D9A52E]' : c.active ? 'bg-white/50' : 'bg-white/10'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/60">
        <span>Content Planning & Scheduling</span>
        <span className="tabular-nums text-white/80">4-Week Cadence</span>
      </div>
    </div>
  );
}

function DigitalFunnelPlate() {
  const stages = [
    { label: '01. Audience Reach', width: '100%', tone: 'bg-[#124A8A]/60 border-[#124A8A]' },
    { label: '02. Creative Engagement', width: '78%', tone: 'bg-[#124A8A]/40 border-white/20' },
    { label: '03. Landing Experience', width: '58%', tone: 'bg-white/10 border-white/25' },
    { label: '04. Qualified Inquiries', width: '38%', tone: 'bg-[#D9A52E]/20 border-[#D9A52E]' },
  ];

  return (
    <div className="h-full w-full bg-[#061329] nb-grid-dark p-6 sm:p-8 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="text-xs font-medium tracking-wide text-white/80">
          Campaign Conversion Architecture
        </span>
        <span className="font-mono text-[11px] text-[#D9A52E]">Global Reach</span>
      </div>

      <div className="my-auto py-5 flex flex-col items-center gap-2.5">
        {stages.map((stage) => (
          <div
            key={stage.label}
            style={{ width: stage.width }}
            className={`border ${stage.tone} px-3 py-2.5 rounded-sm flex items-center justify-center transition-all`}
          >
            <span className="text-[11px] sm:text-xs font-medium text-white whitespace-nowrap truncate">
              {stage.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/60">
        <span>Paid Media · Strategy · Lead Systems</span>
        <span className="text-white/80">Multi-Market</span>
      </div>
    </div>
  );
}

function BrandSystemPlate() {
  const swatches = [
    { name: 'Navy', hex: '#071B3A', bg: 'bg-[#071B3A]' },
    { name: 'Deep Navy', hex: '#061329', bg: 'bg-[#061329]' },
    { name: 'Royal', hex: '#124A8A', bg: 'bg-[#124A8A]' },
    { name: 'Gold', hex: '#D9A52E', bg: 'bg-[#D9A52E]' },
  ];

  return (
    <div className="h-full w-full bg-[#F7F8FA] nb-grid-light p-6 sm:p-8 flex flex-col justify-between border-b border-[#071B3A]/10">
      <div className="flex items-center justify-between border-b border-[#071B3A]/10 pb-3">
        <span className="text-xs font-medium text-[#071B3A]">
          Visual Identity Specification
        </span>
        <span className="font-mono text-[11px] text-[#124A8A]">Grid · Type · Color</span>
      </div>

      <div className="my-auto py-4 space-y-5">
        <div>
          <div className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-none">
            Aa Bb Cc
          </div>
          <p className="mt-1.5 text-xs text-[#252B35]/70">
            Structured display & editorial typography hierarchy
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2.5">
          {swatches.map((s) => (
            <div key={s.name} className="space-y-1.5">
              <div className={`h-12 w-full rounded-sm ${s.bg} border border-[#071B3A]/10`} />
              <div className="text-[10px] font-medium text-[#071B3A] leading-tight">
                {s.name}
              </div>
              <div className="text-[9px] font-mono text-[#252B35]/60 tabular-nums">
                {s.hex}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#071B3A]/10 pt-3 text-[11px] text-[#252B35]/70">
        <span>Brand Guidelines & Systems</span>
        <span className="font-mono text-[#071B3A]">4 : 3 Ratio</span>
      </div>
    </div>
  );
}
