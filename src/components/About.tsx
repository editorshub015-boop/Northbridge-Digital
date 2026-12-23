import { ABOUT_PILLARS } from '../data/process';

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28 border-b border-[#071B3A]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Lead */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
              About Northbridge Digital
            </p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-[1.15]">
              Built for businesses ready to look sharp and grow online.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#252B35]/85">
              We are an international creative and digital solutions agency focused on helping
              modern organizations establish, refine, and scale their digital presence across
              borders—combining clear visual craft with practical technology.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#252B35]/85">
              Every project is structured around honest communication, clear deliverables, and
              work that performs cleanly for real customers on every screen.
            </p>
          </div>

          {/* 4 Requested Pillars in clean hairline grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t border-[#071B3A]/15 pt-5"
              >
                <span className="font-mono text-xs font-medium text-[#D9A52E] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-2 font-[Manrope] text-xl font-bold text-[#071B3A]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#252B35]/80">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
