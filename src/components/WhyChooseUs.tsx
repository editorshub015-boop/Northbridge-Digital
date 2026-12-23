import { WHY_CHOOSE_US } from '../data/process';

export function WhyChooseUs() {
  return (
    <section className="bg-[#071B3A] text-white py-20 lg:py-28 nb-grid-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D9A52E] mb-3">
              Why Choose Us
            </p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]">
              Structured like an international partner, built for practical execution.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-white/75">
              We focus on clear communication, refined visual output, and maintainable digital
              systems so every deliverable supports your long-term business goals.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.index}
                className="border-t border-white/15 pt-5"
              >
                <span className="font-mono text-xs font-medium text-[#D9A52E] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="mt-2 font-[Manrope] text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/72">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
