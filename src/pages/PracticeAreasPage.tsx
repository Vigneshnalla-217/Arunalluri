import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, ChevronDown, Lock } from 'lucide-react';
import { AppLink } from '../components/AppLink';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { useAutoReveal } from '../hooks/useAutoReveal';
import { PracticeArea } from '../types/legal';
import { pickText } from '../utils/sanitize';

export const PracticeAreasIndexPage: React.FC = () => {
  const { lang, openBookingWithMatter } = useApp();
  const revealRef = useAutoReveal(lang);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0B1526] py-10 sm:py-16 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <header className="max-w-3xl space-y-3 border-b border-[#B5945B]/45 pb-6">
          <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
            {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)} · {ADVOCATE_PROFILE.barNumber}
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0F1E36] dark:text-white">
            {pickText(UI_COPY.sections.practiceAreasTitle, lang)}
          </h1>
          <p className="text-base text-[#334155] dark:text-slate-300 leading-relaxed">
            {pickText(ADVOCATE_PROFILE.experienceDetail, lang)}.{' '}
            {lang === 'te'
              ? 'సాధారణ సమాచారం మాత్రమే — ఇది న్యాయ సలహా కాదు.'
              : 'General information only — not legal advice.'}
          </p>
        </header>

        <div className="space-y-6">
          {PRACTICE_AREAS.map((area) => {
            const firstParagraph = pickText(area.plainExplanation, lang).split('\n\n')[0];
            return (
              <section
                key={area.id}
                className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-8 hover:border-[#B5945B]/75 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                      {area.indexLabel} · {pickText(area.courtForum, lang)}
                    </p>
                    <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white">
                      {pickText(area.title, lang)}
                    </h2>
                    <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                      {firstParagraph}
                    </p>
                    {area.confidentialityNotice && (
                      <p className="flex items-start gap-2 text-xs text-[#6B1D1D] dark:text-amber-100 bg-[#F9F7F2] dark:bg-[#6B1D1D]/30 p-3 rounded border border-[#6B1D1D]/25 dark:border-[#6B1D1D]">
                        <Lock className="w-4 h-4 text-[#6B1D1D] dark:text-[#B5945B] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pickText(area.confidentialityNotice, lang)}</span>
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[#0F1E36]/12 dark:lg:border-[#B5945B]/20 lg:pl-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-slate-400">
                      {pickText(UI_COPY.labels.subMattersHeading, lang)}
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#0F1E36] dark:text-slate-200">
                      {area.subMatters.map((sub, i) => (
                        <li key={i}>· {pickText(sub, lang)}</li>
                      ))}
                    </ul>
                    <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                      <AppLink
                        to={`/${area.slug}`}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-md border border-[#0F1E36] dark:border-[#B5945B] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:bg-[#0F1E36] hover:text-white dark:hover:bg-[#B5945B] dark:hover:text-[#0F1E36] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center"
                      >
                        <span>{pickText(UI_COPY.labels.viewDetails, lang)}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </AppLink>
                      <AppLink
                        to="/contact#booking-form"
                        onClick={(e) => {
                          if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                            e.preventDefault();
                            openBookingWithMatter({ matterType: area.id });
                          }
                        }}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 sm:py-2 rounded-md bg-[#B5945B] text-[#0F1E36] text-xs font-bold hover:bg-[#C6A770] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center"
                      >
                        {pickText(UI_COPY.labels.bookThisMatter, lang)}
                      </AppLink>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const PracticeAreaDetailPage: React.FC<{ area: PracticeArea }> = ({ area }) => {
  const { lang, openBookingWithMatter } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const revealRef = useAutoReveal(`${area.id}-${lang}`);

  const relatedAreas = PRACTICE_AREAS.filter((candidate) => candidate.id !== area.id).slice(0, 3);
  const overviewParagraphs = pickText(area.plainExplanation, lang)
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0B1526] py-10 sm:py-16 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <AppLink
          to="/practice-areas"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334155] dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.sections.practiceAreasTitle, lang)}</span>
        </AppLink>

        {/* Typographic Navy Header Card */}
        <header className="bg-[#0F1E36] text-white rounded-lg p-6 sm:p-10 border border-[#B5945B]/45 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B5945B]">
            <span className="font-mono-tabular">
              {area.indexLabel} · {ADVOCATE_PROFILE.barNumber}
            </span>
            <span>{pickText(area.courtForum, lang)}</span>
          </div>

          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white">
            {pickText(area.title, lang)}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            {pickText(area.shortSummary, lang)}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
            <AppLink
              to="/contact#booking-form"
              onClick={(e) => {
                if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  openBookingWithMatter({ matterType: area.id });
                }
              }}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#B5945B] text-[#0F1E36] text-sm font-bold hover:bg-[#C6A770] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center"
            >
              <span>{pickText(UI_COPY.labels.bookThisMatter, lang)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </AppLink>
            <span className="text-xs text-slate-300">
              {pickText(UI_COPY.labels.generalInfoNote, lang)}
            </span>
          </div>
        </header>

        {/* Detailed Procedural Overview */}
        <section className="bg-[#F9F7F2] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-8 space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
            {lang === 'te' ? 'విభాగ అవగాహన & కోర్టు పరిధి' : 'Scope & Procedural Overview'}
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#334155] dark:text-slate-200 leading-relaxed max-w-4xl">
            {overviewParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </section>

        {/* Strict Confidentiality Notice for POCSO & Family Matters */}
        {area.confidentialityNotice && (
          <div className="bg-white dark:bg-[#11213A] border border-[#6B1D1D]/40 dark:border-[#B5945B] rounded-lg p-5 flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#6B1D1D] dark:text-[#B5945B] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#6B1D1D] dark:text-white">
                {pickText(UI_COPY.labels.confidentialityBadge, lang)}
              </p>
              <p className="text-sm text-[#334155] dark:text-slate-300 mt-1 leading-relaxed">
                {pickText(area.confidentialityNotice, lang)}
              </p>
            </div>
          </div>
        )}

        {/* Sub-matters + Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-6 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
              {pickText(UI_COPY.labels.subMattersHeading, lang)}
            </h2>
            <p className="text-xs text-[#475569] dark:text-slate-400">
              {pickText(ADVOCATE_PROFILE.experienceDetail, lang)}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
              {area.subMatters.map((sub, idx) => (
                <li
                  key={idx}
                  className="text-sm text-[#0F1E36] dark:text-slate-200 flex items-start gap-2"
                >
                  <span className="text-[#7A5E2E] dark:text-[#B5945B] font-mono-tabular text-xs mt-1">
                    0{idx + 1}.
                  </span>
                  <span>{pickText(sub, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-6 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
              {pickText(UI_COPY.labels.documentsHeading, lang)}
            </h2>
            <p className="text-xs text-[#475569] dark:text-slate-400">
              {lang === 'te'
                ? 'మొదటి సంప్రదింపునకు తీసుకురావాల్సిన ముఖ్యమైన కాపీలు:'
                : 'Recommended copies to bring or share during initial review:'}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
              {area.documentsToBring.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-slate-200"
                >
                  <CheckSquare
                    className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pickText(doc, lang)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Common Questions */}
        <section className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-8 space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
            {pickText(UI_COPY.labels.commonQuestionsHeading, lang)}
          </h2>
          <div className="divide-y divide-[#0F1E36]/12 dark:divide-[#B5945B]/20">
            {area.commonQuestions.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4 first:pt-2 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-[#0F1E36] dark:text-white cursor-pointer"
                  >
                    <span>{pickText(faq.question, lang)}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#7A5E2E] dark:text-[#B5945B] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#334155] dark:text-slate-300 leading-relaxed max-w-3xl">
                      {pickText(faq.answer, lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Related Practice Areas */}
        <section className="space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
            {lang === 'te' ? 'ఇతర న్యాయ విభాగాలు' : 'Explore Related Practice Areas'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedAreas.map((rel) => (
              <AppLink
                key={rel.id}
                to={`/${rel.slug}`}
                className="block text-left p-5 rounded-lg bg-[#F9F7F2] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 hover:border-[#B5945B] transition-colors space-y-2 cursor-pointer"
              >
                <p className="font-mono-tabular text-xs text-[#7A5E2E] dark:text-[#B5945B] font-semibold">
                  {rel.indexLabel} · {pickText(rel.courtForum, lang)}
                </p>
                <h3 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white">
                  {pickText(rel.title, lang)}
                </h3>
                <p className="text-xs text-[#334155] dark:text-slate-300 line-clamp-2">
                  {pickText(rel.shortSummary, lang)}
                </p>
              </AppLink>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-[#F9F7F2] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300">
            {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
          </p>
          <AppLink
            to="/contact#booking-form"
            onClick={(e) => {
              if (e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                openBookingWithMatter({ matterType: area.id });
              }
            }}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#B5945B] text-[#0F1E36] text-sm font-bold hover:bg-[#C6A770] transition-colors whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer text-center"
          >
            {pickText(UI_COPY.labels.bookThisMatter, lang)}
          </AppLink>
        </div>
      </div>
    </div>
  );
};
