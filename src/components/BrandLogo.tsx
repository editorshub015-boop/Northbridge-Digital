import { useState } from 'react';
import { AGENCY_CONFIG } from '../config/agency';

interface BrandLogoProps {
  /** 'light' renders on dark navy backgrounds; 'dark' renders on white/light backgrounds */
  tone?: 'light' | 'dark';
  compact?: boolean;
  size?: 'nav' | 'footer';
  className?: string;
}

/**
 * Renders the official Northbridge Digital logo image when AGENCY_CONFIG.logoUrl
 * (or VITE_LOGO_URL) is configured, preserving exact aspect ratio and proportions.
 * When no image file is configured yet, renders a clean architectural monogram
 * paired with the wordmark — with no tagline or descriptor inside the logo.
 */
export function BrandLogo({
  tone = 'light',
  compact = false,
  size = 'nav',
  className = '',
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const useImage = Boolean(AGENCY_CONFIG.logoUrl) && !imgFailed;

  if (useImage) {
    const imgSizeClass =
      size === 'footer'
        ? 'h-24 sm:h-28 w-auto'
        : compact
          ? 'h-11 w-auto'
          : 'h-12 sm:h-14 w-auto';

    return (
      <span
        className={`inline-flex items-center shrink-0 rounded-sm ${
          tone === 'light'
            ? size === 'footer'
              ? 'bg-white px-4 py-2.5'
              : 'bg-white px-2.5 py-1'
            : ''
        } ${className}`}
      >
        <img
          src={AGENCY_CONFIG.logoUrl}
          alt="Northbridge Digital"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${imgSizeClass} aspect-[3/2] object-contain shrink-0 select-none`}
        />
      </span>
    );
  }

  const textColor = tone === 'light' ? 'text-white' : 'text-[#071B3A]';
  const subWordColor = tone === 'light' ? 'text-[#D9A52E]' : 'text-[#124A8A]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={compact ? 26 : 30}
        height={compact ? 26 : 30}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="4"
          stroke="#D9A52E"
          strokeWidth="1.75"
          fill={tone === 'light' ? '#061329' : '#071B3A'}
        />
        {/* Architectural bridge arch + N geometric mark */}
        <path
          d="M8.5 25V12.5L18 23.5V12.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M21 25C21 19 24.5 14 28 14"
          stroke="#D9A52E"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M21 25H28.5"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={`font-[Manrope] font-bold tracking-[0.06em] uppercase ${
          compact ? 'text-sm' : 'text-[15px] sm:text-base'
        } ${textColor}`}
      >
        Northbridge <span className={subWordColor}>Digital</span>
      </span>
    </span>
  );
}
