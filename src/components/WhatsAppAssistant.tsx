import { useState } from 'react';
import { MessageCircle, ChevronDown, ArrowRight, Info } from 'lucide-react';
import { AGENCY_CONFIG, buildWhatsAppUrl } from '../config/agency';
import { SUPPORT_FAQS } from '../data/process';

interface WhatsAppAssistantProps {
  onGoToContact: () => void;
}

export function WhatsAppAssistant({ onGoToContact }: WhatsAppAssistantProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(SUPPORT_FAQS[0]?.id ?? null);
  const [showSetupNotice, setShowSetupNotice] = useState(false);

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="support" className="bg-[#F7F8FA] py-20 lg:py-28 border-b border-[#071B3A]/8">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-16">
        {/* Dedicated WhatsApp AI Assistant Section */}
        <div className="rounded-sm bg-[#061329] text-white p-8 sm:p-12 nb-grid-dark border border-[#071B3A]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D9A52E] mb-3">
                WhatsApp Integration
              </p>
              <h2 className="font-[Manrope] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15]">
                Need Help? Talk to Our AI Assistant.
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-white/78 max-w-2xl">
                Our AI assistant is available to help you explore our services, understand project
                requirements and get answers to common questions.
              </p>

              {showSetupNotice && !whatsappUrl && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-sm border border-[#D9A52E]/40 bg-[#D9A52E]/10 p-4 text-sm text-white/90 max-w-xl"
                >
                  <Info className="h-4 w-4 text-[#D9A52E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      WhatsApp Business number not yet configured
                    </p>
                    <p className="mt-1 text-white/75 leading-relaxed">
                      Set <code className="font-mono text-xs text-[#D9A52E]">VITE_WHATSAPP_NUMBER</code>{' '}
                      (digits with country code) in your environment configuration to activate the{' '}
                      direct <code className="font-mono text-xs text-white/90">wa.me</code> link.
                      In the meantime, please use the project inquiry form below.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full sm:w-auto lg:w-full items-center justify-center gap-2.5 rounded-sm bg-[#D9A52E] px-6 py-3 text-sm sm:text-base font-semibold text-[#061329] hover:bg-[#c49222] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Open WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSetupNotice((prev) => !prev)}
                  className="inline-flex min-h-[50px] w-full sm:w-auto lg:w-full items-center justify-center gap-2.5 rounded-sm bg-[#D9A52E] px-6 py-3 text-sm sm:text-base font-semibold text-[#061329] hover:bg-[#c49222] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Connect on WhatsApp</span>
                </button>
              )}

              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex min-h-[48px] w-full sm:w-auto lg:w-full items-center justify-center gap-2 rounded-sm border border-white/25 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Submit Written Inquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="text-xs text-white/55 lg:text-right">
                {AGENCY_CONFIG.contact.whatsappConfigured
                  ? 'Opens your configured WhatsApp Business chat.'
                  : 'Modular integration ready for official WhatsApp Business setup.'}
              </p>
            </div>
          </div>
        </div>

        {/* Separate Help & Support FAQ Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
              Help & Support
            </p>
            <h3 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#071B3A] leading-tight">
              Common questions before starting a project.
            </h3>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#252B35]/78">
              Clear answers on how we work with international clients, currencies, integrations, and
              project handoff.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#071B3A]/12 border-t border-b border-[#071B3A]/12">
            {SUPPORT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full min-h-[56px] items-center justify-between gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="font-[Manrope] text-base sm:text-lg font-semibold text-[#071B3A]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-[#124A8A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#252B35]/80">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
