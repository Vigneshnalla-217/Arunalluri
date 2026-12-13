import React from 'react';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { useApp } from '../context/AppContext';
import { pickText } from '../utils/sanitize';

export const Footer: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <footer className="bg-[#0F1E36] text-slate-200 border-t border-[#B5945B]/35 pb-32 md:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Identity & Chambers */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-serif-display text-2xl font-semibold text-white">
                {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
              </p>
              <p className="mt-1 text-xs font-mono-tabular tracking-wider text-[#B5945B]">
                {lang === 'te' ? 'బార్ నమోదు సంఖ్య' : 'Bar Enrolment'}: {ADVOCATE_PROFILE.barNumber}
              </p>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {pickText(ADVOCATE_PROFILE.courts, lang)}
            </p>
            <div className="space-y-1.5 text-sm text-slate-300 pt-1">
              <p>{pickText(ADVOCATE_PROFILE.officeAddress, lang)}</p>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <a
                  href={ADVOCATE_PROFILE.phoneHref}
                  className="hover:text-[#B5945B] transition-colors font-mono-tabular whitespace-nowrap"
                >
                  +91 {ADVOCATE_PROFILE.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-slate-500 hidden sm:inline">
                  ·
                </span>
                <a
                  href={`mailto:${ADVOCATE_PROFILE.email}`}
                  className="hover:text-[#B5945B] transition-colors break-all sm:break-normal"
                >
                  {ADVOCATE_PROFILE.email}
                </a>
              </p>
              <p>
                <a
                  href={ADVOCATE_PROFILE.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#B5945B] transition-colors"
                >
                  Instagram: {ADVOCATE_PROFILE.socialLinks.instagramHandle}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B5945B]">
              {lang === 'te' ? 'త్వరిత లింకులు' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'te' ? 'హోమ్ / ఛాంబర్' : 'Chambers Home'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/practice-areas')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {pickText(UI_COPY.nav.practiceAreas, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {pickText(UI_COPY.nav.about, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/gallery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'te' ? 'ఛాంబర్ గ్యాలరీ & నవీకరణలు' : 'Chamber Gallery & Updates'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/help-tools')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {pickText(UI_COPY.nav.helpTools, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/insights')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {pickText(UI_COPY.nav.articles, lang)}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact#check-status')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {lang === 'te' ? 'బుకింగ్ స్థితి తనిఖీ' : 'Check Booking Status'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {pickText(UI_COPY.nav.contact, lang)}
                </button>
              </li>
            </ul>
          </div>

          {/* Practice Areas Links */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B5945B]">
              {pickText(UI_COPY.sections.practiceAreasTitle, lang)}
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {PRACTICE_AREAS.map((area) => (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/${area.slug}`)}
                    className="text-left hover:text-white transition-colors cursor-pointer"
                  >
                    {pickText(area.title, lang)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mandatory Bar Council of India Disclaimer & Bottom Links */}
        <div className="pt-8 space-y-4">
          <div className="p-4 sm:p-5 bg-[#142744] border border-[#B5945B]/30 rounded-lg">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
            <p>
              © {new Date().getFullYear()} {pickText(ADVOCATE_PROFILE.fullTitle, lang)} ·{' '}
              <span className="font-mono-tabular">{ADVOCATE_PROFILE.barNumber}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <button
                type="button"
                onClick={() => navigate('/legal-notice')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'te' ? 'చట్టపరమైన నోటీసు (BCI)' : 'Legal Notice (BCI)'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/privacy-policy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/terms')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'te' ? 'వినియోగ నిబంధనలు' : 'Terms of Use'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="text-slate-300 hover:text-[#B5945B] transition-colors cursor-pointer"
              >
                {lang === 'te' ? 'అడ్మిన్' : 'Admin'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
