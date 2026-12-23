import { useState, useEffect } from 'react';

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

const CONSENT_KEY = 'nb_cookie_consent_v1';

export function CookieBanner({ onOpenPrivacy }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        // Defer appearance briefly so initial hero paint stays completely unobstructed
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const choose = (value: 'essential' | 'accepted') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // ignore storage quota/privacy mode failures
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-5 sm:bottom-5 sm:max-w-md z-40 rounded-sm bg-[#061329] text-white border border-white/15 p-3.5 sm:p-4 shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="text-xs leading-relaxed text-white/80 flex-1">
          We store only essential browser preferences. No tracking cookies are loaded by default.{' '}
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="text-[#D9A52E] underline underline-offset-2 hover:text-white cursor-pointer"
          >
            Privacy Policy
          </button>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => choose('essential')}
            className="min-h-[34px] px-3 py-1.5 text-xs font-medium text-white/85 border border-white/25 rounded-sm hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => choose('accepted')}
            className="min-h-[34px] px-3 py-1.5 text-xs font-semibold text-[#061329] bg-[#D9A52E] rounded-sm hover:bg-[#c49222] transition-colors cursor-pointer whitespace-nowrap"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>
  );
}
