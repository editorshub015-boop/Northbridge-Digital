import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PRIVACY_POLICY, TERMS_AND_CONDITIONS } from '../data/legal';

interface LegalViewProps {
  doc: 'privacy' | 'terms';
  onBack: () => void;
}

export function LegalView({ doc, onBack }: LegalViewProps) {
  const content = doc === 'privacy' ? PRIVACY_POLICY : TERMS_AND_CONDITIONS;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = `${content.title} – Northbridge Digital`;
    return () => {
      document.title = 'Northbridge Digital – International Digital Agency';
    };
  }, [content.title]);

  return (
    <main className="bg-white min-h-screen py-16 lg:py-24 animate-nb-in">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#124A8A] hover:underline mb-8 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to home</span>
        </button>

        <h1 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A]">
          {content.title}
        </h1>
        <p className="mt-2 text-sm text-[#252B35]/60">{content.updated}</p>

        <div className="mt-10 space-y-8 border-t border-[#071B3A]/10 pt-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-[Manrope] text-xl font-bold text-[#071B3A]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-[#252B35]/85">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
