import { PROCESS_STEPS } from '../data/process';

export function Process() {
  return (
    <section id="process" className="bg-white py-20 lg:py-28 border-b border-[#071B3A]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
            Our Work Process
          </p>
          <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-[1.15]">
            A clear six-stage workflow from first call to delivery.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {PROCESS_STEPS.map((step) => (
            <div key={step.number} className="border-t-2 border-[#071B3A]/12 pt-6 hover:border-[#D9A52E] transition-colors">
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-mono text-2xl font-medium text-[#D9A52E] tabular-nums">
                  {step.number}
                </span>
                <span className="h-[1px] flex-1 ml-4 bg-[#071B3A]/10" aria-hidden="true" />
              </div>
              <h3 className="font-[Manrope] text-xl font-bold text-[#071B3A]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#252B35]/80">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
