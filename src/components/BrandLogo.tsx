import React from 'react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

interface BrandLogoProps {
  size?: 'header' | 'footer' | 'mark-only';
  surface?: 'auto' | 'dark';
  className?: string;
}

export const ScalesMark: React.FC<{
  surface?: 'auto' | 'dark';
  className?: string;
}> = ({ surface = 'auto', className = 'w-8 h-8' }) => {
  const pillarClass =
    surface === 'dark' ? 'fill-white' : 'fill-[#0F1E36] dark:fill-white';

  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="122" y="40" width="12" height="190" rx="6" className={pillarClass} />
      <rect x="30" y="66" width="196" height="12" rx="6" className={pillarClass} />
      <rect x="74" y="228" width="108" height="13" rx="6.5" className={pillarClass} />
      <circle cx="128" cy="27" r="13.5" fill="#B4945B" />
      <path
        d="M35 73 L9 152 H61 Z"
        stroke="#B4945B"
        strokeWidth="6.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M1 151 H69 C60 183 10 183 1 151 Z" fill="#B4945B" />
      <path
        d="M221 73 L195 152 H247 Z"
        stroke="#B4945B"
        strokeWidth="6.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path d="M187 151 H255 C246 183 196 183 187 151 Z" fill="#B4945B" />
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'header',
  surface = 'auto',
  className = '',
}) => {
  const { lang } = useApp();

  if (size === 'mark-only') {
    return <ScalesMark surface={surface} className={className || 'w-8 h-8'} />;
  }

  if (size === 'footer') {
    return (
      <div className={`inline-flex items-center gap-3.5 ${className}`}>
        <ScalesMark surface="dark" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
        <div className="min-w-0">
          <p className="font-serif-display text-2xl font-semibold tracking-tight text-white leading-none">
            {pickText(ADVOCATE_PROFILE.name, lang)}
          </p>
          <p className="mt-1.5 text-[11px] font-mono-tabular uppercase tracking-[0.2em] text-[#B5945B]">
            {lang === 'te' ? 'న్యాయవాది' : 'Advocate'} · {ADVOCATE_PROFILE.barNumber}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 ${className}`}>
      <ScalesMark
        surface={surface}
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      />
      <div className="min-w-0">
        <span className="block font-serif-display text-[1.02rem] sm:text-[1.18rem] font-semibold tracking-tight text-[#0F1E36] dark:text-[#F4F1EA] whitespace-nowrap leading-none">
          {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
        </span>
        <span className="hidden sm:block text-[10px] font-mono-tabular tracking-[0.14em] uppercase text-[#7A5E2E] dark:text-[#B5945B] mt-1 whitespace-nowrap">
          {ADVOCATE_PROFILE.barNumber} · {lang === 'te' ? 'హైకోర్టు, తెలంగాణ' : 'High Court Telangana'}
        </span>
      </div>
    </div>
  );
};
