import { useState, useEffect, useRef, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send, Mail, Globe2, Clock } from 'lucide-react';
import {
  AGENCY_CONFIG,
  formatBudgetRange,
  formatInternationalDate,
  type SupportedCurrency,
} from '../config/agency';
import { SERVICES } from '../data/services';
import { COUNTRY_OPTIONS } from '../data/countries';

interface ContactFormProps {
  preselectedService?: string;
}

interface SubmissionResult {
  id: string;
  receivedAt: string;
  deliveryMode: 'stored' | 'stored_and_forwarded';
  service: string;
}

const BUDGET_TIERS: { id: string; minUsd: number | null; maxUsd: number | null }[] = [
  { id: 'under-1k', minUsd: null, maxUsd: 1000 },
  { id: '1k-3k', minUsd: 1000, maxUsd: 3000 },
  { id: '3k-7.5k', minUsd: 3000, maxUsd: 7500 },
  { id: '7.5k-15k', minUsd: 7500, maxUsd: 15000 },
  { id: '15k-plus', minUsd: 15000, maxUsd: null },
  { id: 'flexible', minUsd: null, maxUsd: null },
];

export function ContactForm({ preselectedService }: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('United States');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [currency, setCurrency] = useState<SupportedCurrency>('USD');
  const [budgetTier, setBudgetTier] = useState('');
  const [description, setDescription] = useState('');
  // Invisible honeypot field for automated bot protection
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SubmissionResult | null>(null);

  const formOpenedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const selectedCountry = COUNTRY_OPTIONS.find((c) => c.name === country);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!country.trim()) {
      next.country = 'Please select your country.';
    }
    if (phone.trim() && !/^[0-9+\-\s().]{6,22}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone number or leave it blank.';
    }
    if (!service.trim()) {
      next.service = 'Please choose a service.';
    }
    if (description.trim().length < 15) {
      next.description = 'Please share at least a brief description (15+ characters) of your project.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    const tierObj = BUDGET_TIERS.find((t) => t.id === budgetTier);
    const budgetLabel = tierObj
      ? `${formatBudgetRange(tierObj.minUsd, tierObj.maxUsd, currency)} (${currency})`
      : '';

    const fullPhone = phone.trim()
      ? phone.trim().startsWith('+')
        ? phone.trim()
        : `${selectedCountry?.dialCode ?? ''} ${phone.trim()}`.trim()
      : '';

    setSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          country: country.trim(),
          phone: fullPhone,
          businessName: businessName.trim(),
          service: service.trim(),
          currency,
          budget: budgetLabel,
          description: description.trim(),
          company_website: honeypot,
          formElapsedMs: Date.now() - formOpenedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        receivedAt?: string;
        deliveryMode?: 'stored' | 'stored_and_forwarded';
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok || !data?.ok || !data.id || !data.receivedAt) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Your inquiry could not be submitted right now. Please review your details and try again.'
        );
        return;
      }

      setConfirmation({
        id: data.id,
        receivedAt: data.receivedAt,
        deliveryMode: data.deliveryMode ?? 'stored',
        service: service.trim(),
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setBusinessName('');
      setBudgetTier('');
      setDescription('');
      setHoneypot('');
      setErrors({});
      formOpenedAtRef.current = Date.now();
    } catch {
      setSubmitError(
        'We could not reach the inquiry server. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForNewInquiry = () => {
    setConfirmation(null);
    setSubmitError(null);
    formOpenedAtRef.current = Date.now();
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#124A8A] mb-3">
              Start a Project
            </p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold tracking-tight text-[#071B3A] leading-[1.15]">
              Tell us what you are building next.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#252B35]/80">
              Share your goals, target market, and required services. Every inquiry is validated
              and stored securely on our backend so nothing is lost.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#071B3A]/10 pt-8">
              <div className="flex items-start gap-3.5">
                <Globe2 className="h-5 w-5 text-[#124A8A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-[Manrope] text-sm font-bold text-[#071B3A]">
                    International Inquiries Welcome
                  </h3>
                  <p className="mt-1 text-sm text-[#252B35]/75">
                    US, UK, Canada, Australia, UAE, Europe, Pakistan, India, Bangladesh, and global
                    markets.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="h-5 w-5 text-[#124A8A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-[Manrope] text-sm font-bold text-[#071B3A]">
                    Direct Agency Contact
                  </h3>
                  <p className="mt-1 text-sm text-[#252B35]/75">
                    {AGENCY_CONFIG.contact.email ? (
                      <a
                        href={`mailto:${AGENCY_CONFIG.contact.email}`}
                        className="text-[#124A8A] hover:underline font-medium"
                      >
                        {AGENCY_CONFIG.contact.email}
                      </a>
                    ) : (
                      'Configurable via VITE_CONTACT_EMAIL once your official domain inbox is active.'
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="h-5 w-5 text-[#124A8A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-[Manrope] text-sm font-bold text-[#071B3A]">
                    Clear Review & Follow-Up
                  </h3>
                  <p className="mt-1 text-sm text-[#252B35]/75">
                    {AGENCY_CONFIG.contact.responseNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm bg-[#F7F8FA] border border-[#071B3A]/10 p-6 sm:p-9">
              {confirmation ? (
                <div className="py-6 animate-nb-in" role="status">
                  <div className="flex items-center gap-3 text-[#071B3A]">
                    <CheckCircle2 className="h-7 w-7 text-[#124A8A] shrink-0" aria-hidden="true" />
                    <h3 className="font-[Manrope] text-2xl font-bold">
                      Inquiry Received
                    </h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#252B35]/85">
                    Thank you. Your project inquiry for{' '}
                    <span className="font-semibold text-[#071B3A]">{confirmation.service}</span>{' '}
                    has been securely recorded by our server.
                  </p>

                  <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[#071B3A]/10 py-5 text-sm">
                    <div>
                      <dt className="text-xs text-[#252B35]/60">Reference ID</dt>
                      <dd className="mt-1 font-mono font-medium text-[#071B3A] tabular-nums">
                        {confirmation.id}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#252B35]/60">Submitted</dt>
                      <dd className="mt-1 font-medium text-[#071B3A]">
                        {formatInternationalDate(confirmation.receivedAt)}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs text-[#252B35]/65">
                    {confirmation.deliveryMode === 'stored_and_forwarded'
                      ? 'Delivered to both secure server storage and the configured agency webhook.'
                      : 'Saved securely to server inquiry storage. Connect INQUIRY_WEBHOOK_URL to forward submissions automatically to email, CRM, or Slack.'}
                  </p>

                  <button
                    type="button"
                    onClick={resetForNewInquiry}
                    className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#071B3A]/25 px-5 py-2.5 text-sm font-semibold text-[#071B3A] hover:bg-white transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Honeypot anti-spam trap (hidden from real users) */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="company_website">Company website</label>
                    <input
                      id="company_website"
                      name="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-sm border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
                    >
                      <AlertCircle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                        Full Name <span className="text-[#124A8A]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder="Your full name"
                        className="w-full min-h-[44px] rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] placeholder:text-[#252B35]/40 focus:border-[#124A8A] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                        Email Address <span className="text-[#124A8A]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="name@company.com"
                        className="w-full min-h-[44px] rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] placeholder:text-[#252B35]/40 focus:border-[#124A8A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="country" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                        Country <span className="text-[#124A8A]">*</span>
                      </label>
                      <select
                        id="country"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full min-h-[44px] rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] focus:border-[#124A8A] focus:outline-none"
                      >
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name} ({c.dialCode})
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="mt-1 text-xs text-red-700">{errors.country}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                        International Phone <span className="text-[#252B35]/50 font-normal">(optional)</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 rounded-l-sm border border-r-0 border-[#071B3A]/20 bg-[#071B3A]/5 text-xs font-mono text-[#071B3A] tabular-nums">
                          {selectedCountry?.dialCode ?? '+'}
                        </span>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                          }}
                          placeholder="Phone or WhatsApp"
                          className="w-full min-h-[44px] rounded-r-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] placeholder:text-[#252B35]/40 focus:border-[#124A8A] focus:outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="businessName" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                        Business Name <span className="text-[#252B35]/50 font-normal">(optional)</span>
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        autoComplete="organization"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Company or brand name"
                        className="w-full min-h-[44px] rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] placeholder:text-[#252B35]/40 focus:border-[#124A8A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                        Service Required <span className="text-[#124A8A]">*</span>
                      </label>
                      <select
                        id="service"
                        required
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full min-h-[44px] rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] focus:border-[#124A8A] focus:outline-none"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Multiple Services / Full Digital Package">
                          Multiple Services / Full Digital Package
                        </option>
                      </select>
                      {errors.service && (
                        <p className="mt-1 text-xs text-red-700">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  {/* Currency-independent Budget Indication */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <label htmlFor="budget" className="text-sm font-medium text-[#071B3A]">
                        Project Budget <span className="text-[#252B35]/50 font-normal">(optional)</span>
                      </label>
                      <div className="inline-flex items-center gap-1" role="group" aria-label="Display currency">
                        {AGENCY_CONFIG.currencies.map((cur) => (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => setCurrency(cur)}
                            className={`px-2 py-0.5 text-[11px] font-mono rounded-sm transition-colors cursor-pointer ${
                              currency === cur
                                ? 'bg-[#071B3A] text-white'
                                : 'text-[#252B35]/60 hover:text-[#071B3A]'
                            }`}
                          >
                            {cur}
                          </button>
                        ))}
                      </div>
                    </div>
                    <select
                      id="budget"
                      value={budgetTier}
                      onChange={(e) => setBudgetTier(e.target.value)}
                      className="w-full min-h-[44px] rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] focus:border-[#124A8A] focus:outline-none"
                    >
                      <option value="">Prefer not to specify yet</option>
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier.id} value={tier.id}>
                          {formatBudgetRange(tier.minUsd, tier.maxUsd, currency)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-[#071B3A] mb-1.5">
                      Project Description <span className="text-[#124A8A]">*</span>
                    </label>
                    <textarea
                      id="description"
                      rows={4}
                      required
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) setErrors((p) => ({ ...p, description: '' }));
                      }}
                      placeholder="Briefly describe your business, goals, target markets, and preferred timeline..."
                      className="w-full rounded-sm border border-[#071B3A]/20 bg-white px-3.5 py-2.5 text-sm text-[#071B3A] placeholder:text-[#252B35]/40 focus:border-[#124A8A] focus:outline-none resize-y"
                    />
                    {errors.description && (
                      <p className="mt-1 text-xs text-red-700">{errors.description}</p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#252B35]/60">
                      Protected with server-side validation and spam filtering.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#071B3A] px-7 py-3 text-sm font-semibold text-white hover:bg-[#124A8A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Inquiry</span>
                          <Send className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
