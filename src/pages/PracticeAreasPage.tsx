import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckSquare, ChevronDown, Lock } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { PracticeArea } from '../types/legal';
import { pickText } from '../utils/sanitize';

export const PracticeAreasIndexPage: React.FC = () => {
  const { lang, navigate, openBookingWithMatter } = useApp();

  return (
    <div className="bg-[#F3F5F6] dark:bg-[#0F1B26] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-3xl space-y-3 border-b border-[#D9B25F]/40 pb-6">
          <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
            {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)} · {ADVOCATE_PROFILE.barNumber}
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0F1B26] dark:text-white">
            {pickText(UI_COPY.sections.practiceAreasTitle, lang)}
          </h1>
          <p className="text-base text-[#334454] dark:text-slate-300 leading-relaxed">
            {pickText(ADVOCATE_PROFILE.experienceDetail, lang)}.{' '}
            {lang === 'te'
              ? 'సాధారణ సమాచారం మాత్రమే — ఇది న్యాయ సలహా కాదు.'
              : 'General information only — not legal advice.'}
          </p>
        </div>

        <div className="space-y-6">
          {PRACTICE_AREAS.map((area) => (
            <section
              key={area.id}
              className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                  {area.image && (
                    <div className="rounded-md overflow-hidden border border-[#E2E7EC] dark:border-[#23394F] max-w-md">
                      <EditorialImage
                        src={area.image}
                        alt={area.imageAlt ? pickText(area.imageAlt, lang) : pickText(area.title, lang)}
                        fallbackTitle={pickText(area.title, lang)}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                  )}
                  <p className="font-mono-tabular text-xs font-semibold text-[#8A6518] dark:text-[#D9B25F]">
                    {area.indexLabel} · {pickText(area.courtForum, lang)}
                  </p>
                  <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white">
                    {pickText(area.title, lang)}
                  </h2>
                  <p className="text-sm sm:text-base text-[#334454] dark:text-slate-300 leading-relaxed">
                    {pickText(area.plainExplanation, lang)}
                  </p>
                  {area.confidentialityNotice && (
                    <p className="flex items-start gap-2 text-xs text-[#0F1B26] dark:text-slate-200 bg-[#F3F5F6] dark:bg-[#0F1B26] p-3 rounded border border-[#E2E7EC] dark:border-[#2A435B]">
                      <Lock className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-0.5" />
                      <span>{pickText(area.confidentialityNotice, lang)}</span>
                    </p>
                  )}
                </div>

                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[#E2E7EC] dark:lg:border-[#23394F] lg:pl-6">
                  <p className="text-xs font-semibold text-[#526475] dark:text-slate-400">
                    {pickText(UI_COPY.labels.subMattersHeading, lang)}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#0F1B26] dark:text-slate-200">
                    {area.subMatters.map((sub, i) => (
                      <li key={i}>· {pickText(sub, lang)}</li>
                    ))}
                  </ul>
                  <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/${area.slug}`)}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-md border border-[#0F1B26] dark:border-[#D9B25F] text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:bg-[#0F1B26] hover:text-white dark:hover:bg-[#D9B25F] dark:hover:text-[#0F1B26] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center"
                    >
                      <span>{pickText(UI_COPY.labels.viewDetails, lang)}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openBookingWithMatter({ matterType: area.id })}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 sm:py-2 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-xs font-semibold hover:bg-[#16283A] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center"
                    >
                      {pickText(UI_COPY.labels.bookThisMatter, lang)}
                    </button>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export const PracticeAreaDetailPage: React.FC<{ area: PracticeArea }> = ({ area }) => {
  const { lang, navigate, openBookingWithMatter } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#F3F5F6] dark:bg-[#0F1B26] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <button
          type="button"
          onClick={() => navigate('/practice-areas')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334454] dark:text-slate-300 hover:text-[#0F1B26] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.sections.practiceAreasTitle, lang)}</span>
        </button>

        {/* Header Card */}
        <header className="bg-[#0F1B26] text-white rounded-lg p-5 sm:p-10 border border-[#D9B25F]/40 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className={`${area.image ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D9B25F]">
              <span className="font-mono-tabular">
                {area.indexLabel} · {ADVOCATE_PROFILE.barNumber}
              </span>
              <span>{pickText(area.courtForum, lang)}</span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white">
              {pickText(area.title, lang)}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
              {pickText(area.plainExplanation, lang)}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={() => openBookingWithMatter({ matterType: area.id })}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#D9B25F] text-[#0F1B26] text-sm font-bold hover:bg-[#e3be6d] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center"
              >
                <span>{pickText(UI_COPY.labels.bookThisMatter, lang)}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <span className="text-xs text-slate-300">
                {pickText(UI_COPY.labels.generalInfoNote, lang)}
              </span>
            </div>
          </div>

          {area.image && (
            <div className="lg:col-span-5 rounded-lg overflow-hidden border border-[#D9B25F]/40">
              <EditorialImage
                src={area.image}
                alt={area.imageAlt ? pickText(area.imageAlt, lang) : pickText(area.title, lang)}
                fallbackTitle={pickText(area.title, lang)}
                aspectClass="aspect-[4/3]"
              />
            </div>
          )}
        </header>

        {/* Strict Confidentiality Notice for POCSO & Family Matters */}
        {area.confidentialityNotice && (
          <div className="bg-white dark:bg-[#16283A] border border-[#D9B25F] rounded-lg p-5 flex items-start gap-3">
            <Lock className="w-5 h-5 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#0F1B26] dark:text-white">
                {pickText(UI_COPY.labels.confidentialityBadge, lang)}
              </p>
              <p className="text-sm text-[#334454] dark:text-slate-300 mt-1 leading-relaxed">
                {pickText(area.confidentialityNotice, lang)}
              </p>
            </div>
          </div>
        )}

        {/* Sub-matters + Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-6 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white">
              {pickText(UI_COPY.labels.subMattersHeading, lang)}
            </h2>
            <p className="text-xs text-[#526475] dark:text-slate-400">
              {pickText(ADVOCATE_PROFILE.experienceDetail, lang)}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-[#E2E7EC] dark:border-[#23394F]">
              {area.subMatters.map((sub, idx) => (
                <li
                  key={idx}
                  className="text-sm text-[#0F1B26] dark:text-slate-200 flex items-start gap-2"
                >
                  <span className="text-[#8A6518] dark:text-[#D9B25F] font-mono-tabular text-xs mt-1">
                    0{idx + 1}.
                  </span>
                  <span>{pickText(sub, lang)}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-6 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white">
              {pickText(UI_COPY.labels.documentsHeading, lang)}
            </h2>
            <p className="text-xs text-[#526475] dark:text-slate-400">
              {lang === 'te'
                ? 'మొదటి సంప్రదింపునకు తీసుకురావాల్సిన ముఖ్యమైన కాపీలు:'
                : 'Recommended copies to bring or share during initial review:'}
            </p>
            <ul className="space-y-2.5 pt-2 border-t border-[#E2E7EC] dark:border-[#23394F]">
              {area.documentsToBring.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#334454] dark:text-slate-200"
                >
                  <CheckSquare
                    className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{pickText(doc, lang)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Common Questions */}
        <section className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8 space-y-4">
          <h2 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white">
            {pickText(UI_COPY.labels.commonQuestionsHeading, lang)}
          </h2>
          <div className="divide-y divide-[#E2E7EC] dark:divide-[#23394F]">
            {area.commonQuestions.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-4 first:pt-2 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left font-semibold text-sm sm:text-base text-[#0F1B26] dark:text-white cursor-pointer"
                  >
                    <span>{pickText(faq.question, lang)}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#8A6518] dark:text-[#D9B25F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-sm text-[#334454] dark:text-slate-300 leading-relaxed max-w-3xl">
                      {pickText(faq.answer, lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#334454] dark:text-slate-300">
            {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
          </p>
          <button
            type="button"
            onClick={() => openBookingWithMatter({ matterType: area.id })}
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-sm font-semibold whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer text-center"
          >
            {pickText(UI_COPY.labels.bookThisMatter, lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
