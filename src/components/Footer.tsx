import React from 'react';
import { AppLink } from './AppLink';
import { BrandLogo } from './BrandLogo';
import { ADVOCATE_PROFILE } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { pickText } from '../utils/sanitize';

export const Footer: React.FC = () => {
  const { lang } = useApp();

  return (
    <footer className="bg-[#0F1E36] text-slate-200 border-t border-[#B5945B]/35 pb-28 md:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-8 border-b border-white/15">
          {/* Identity & Chambers */}
          <div className="space-y-3 max-w-lg">
            <BrandLogo size="footer" surface="dark" />
            <p className="text-sm text-slate-300 leading-relaxed">
              {pickText(ADVOCATE_PROFILE.courts, lang)}
            </p>
            <div className="space-y-1 text-sm text-slate-300">
              <p>{pickText(ADVOCATE_PROFILE.officeAddress, lang)}</p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={ADVOCATE_PROFILE.phoneHref}
                  className="hover:text-[#B5945B] transition-colors font-mono-tabular whitespace-nowrap"
                >
                  +91 {ADVOCATE_PROFILE.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <a
                  href={`mailto:${ADVOCATE_PROFILE.email}`}
                  className="hover:text-[#B5945B] transition-colors break-all sm:break-normal"
                >
                  {ADVOCATE_PROFILE.email}
                </a>
              </p>
            </div>
          </div>

          {/* Statutory & Policy Links */}
          <nav
            aria-label={lang === 'te' ? 'చట్టపరమైన లింకులు' : 'Legal & Regulatory Links'}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200 md:pt-1"
          >
            <AppLink to="/legal-notice" className="hover:text-[#B5945B] transition-colors">
              {lang === 'te' ? 'చట్టపరమైన నోటీసు' : 'Legal Notice'}
            </AppLink>
            <AppLink to="/privacy-policy" className="hover:text-[#B5945B] transition-colors">
              {lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy'}
            </AppLink>
            <AppLink to="/terms" className="hover:text-[#B5945B] transition-colors">
              {lang === 'te' ? 'వినియోగ నిబంధనలు' : 'Terms'}
            </AppLink>
            <AppLink to="/admin" className="text-slate-400 hover:text-[#B5945B] transition-colors">
              {lang === 'te' ? 'అడ్మిన్' : 'Admin'}
            </AppLink>
          </nav>
        </div>

        {/* Mandatory Bar Council of India Rule 36 Disclaimer */}
        <div className="space-y-4">
          <div className="p-4 sm:p-5 bg-[#142744] border border-[#B5945B]/35 rounded-lg">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
          </div>

          <p className="text-xs text-slate-300">
            © {new Date().getFullYear()} {pickText(ADVOCATE_PROFILE.fullTitle, lang)} ·{' '}
            <span className="font-mono-tabular">{ADVOCATE_PROFILE.barNumber}</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
