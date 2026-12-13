import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, LEGAL_DOCUMENTS } from '../data/advocateData';
import { useAutoReveal } from '../hooks/useAutoReveal';
import { pickText } from '../utils/sanitize';

export const LegalNoticePage: React.FC<{ type: 'privacy' | 'terms' }> = ({ type }) => {
  const { lang, navigate } = useApp();
  const doc = type === 'privacy' ? LEGAL_DOCUMENTS.privacyPolicy : LEGAL_DOCUMENTS.terms;
  const revealRef = useAutoReveal(`${type}-${lang}`);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0B1526] py-12 sm:py-16 overflow-x-clip">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334155] dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'హోమ్ పేజీకి వెళ్లండి' : 'Back to Chambers Home'}</span>
        </button>

        <article className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-10 space-y-6">
          <header className="border-b border-[#B5945B]/40 pb-5 space-y-2">
            <p className="text-xs font-mono-tabular text-[#7A5E2E] dark:text-[#B5945B]">
              {pickText(doc.updated, lang)} · {ADVOCATE_PROFILE.barNumber}
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
              {pickText(doc.title, lang)}
            </h1>
          </header>

          <div className="space-y-6">
            {doc.sections.map((section, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                  {pickText(section.heading, lang)}
                </h2>
                <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                  {pickText(section.body, lang)}
                </p>
              </section>
            ))}
          </div>

          <div className="pt-5 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
            <p className="text-xs text-[#334155] dark:text-slate-400 leading-relaxed">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
};
