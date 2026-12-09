import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, UI_COPY } from '../data/advocateData';
import { usePublicContent } from '../services/publicContentService';
import { InsightArticle } from '../types/legal';
import { pickText } from '../utils/sanitize';

export const InsightsIndexPage: React.FC = () => {
  const { lang, navigate } = useApp();
  const { articles, customFaqs } = usePublicContent();

  return (
    <div className="bg-[#F3F5F6] dark:bg-[#0F1B26] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <header className="space-y-3 border-b border-[#D9B25F]/40 pb-6">
          <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
            {pickText(UI_COPY.labels.generalInfoNote, lang)}
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0F1B26] dark:text-white">
            {pickText(UI_COPY.sections.insightsTitle, lang)}
          </h1>
          <p className="text-sm sm:text-base text-[#334454] dark:text-slate-300 max-w-3xl">
            {lang === 'te'
              ? 'తెలంగాణ మరియు భారతీయ న్యాయస్థానాల రోజువారీ న్యాయ ప్రక్రియలపై సులభమైన వివరణలు. ఈ గమనికలు సాధారణ సమాచారం మాత్రమే, న్యాయ సలహా కాదు.'
              : 'Plain-language explainers on everyday legal procedures in Telangana and Indian courts. These notes provide general information only and do not constitute legal advice.'}
          </p>
        </header>

        <div className="space-y-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8 space-y-4"
            >
              <p className="text-xs text-[#526475] dark:text-slate-400">
                {pickText(article.category, lang)} · {pickText(article.publishedLabel, lang)} ·{' '}
                {pickText(article.readTime, lang)}
              </p>

              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white">
                {pickText(article.title, lang)}
              </h2>

              <p className="text-sm sm:text-base text-[#334454] dark:text-slate-300 leading-relaxed max-w-3xl">
                {pickText(article.summary, lang)}
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E7EC] dark:border-[#23394F]">
                <span className="text-xs text-[#526475] dark:text-slate-400">
                  {pickText(UI_COPY.labels.generalInfoNote, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => navigate(`/insights/${article.slug}`)}
                  className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer"
                >
                  <span>{lang === 'te' ? 'వ్యాసం చదవండి' : 'Read full explainer'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {customFaqs.length > 0 && (
          <section className="pt-4 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white border-b border-[#D9B25F]/40 pb-3">
              {lang === 'te' ? 'ఛాంబర్ తరచుగా అడిగే ప్రశ్నలు (FAQs)' : 'Chamber Legal FAQs'}
            </h2>
            <div className="space-y-3">
              {customFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-5 space-y-1.5"
                >
                  <p className="text-[11px] font-mono-tabular text-[#8A6518] dark:text-[#D9B25F]">
                    {faq.areaTitleEn}
                  </p>
                  <h3 className="font-serif-display text-lg font-semibold text-[#0F1B26] dark:text-white">
                    {lang === 'te' ? faq.questionTe || faq.questionEn : faq.questionEn}
                  </h3>
                  <p className="text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
                    {lang === 'te' ? faq.answerTe || faq.answerEn : faq.answerEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export const InsightDetailPage: React.FC<{ article: InsightArticle }> = ({ article }) => {
  const { lang, navigate } = useApp();

  return (
    <div className="bg-[#F3F5F6] dark:bg-[#0F1B26] py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => navigate('/insights')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334454] dark:text-slate-300 hover:text-[#0F1B26] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.sections.insightsTitle, lang)}</span>
        </button>

        <article className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-[#D9B25F]/40 pb-6">
            <p className="text-xs text-[#526475] dark:text-slate-400">
              {pickText(article.category, lang)} · {pickText(article.publishedLabel, lang)} ·{' '}
              {pickText(article.readTime, lang)}
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1B26] dark:text-white leading-tight">
              {pickText(article.title, lang)}
            </h1>
            <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
              {pickText(UI_COPY.labels.generalInfoNote, lang)}
            </p>
          </div>

          <div className="space-y-5 text-base text-[#334454] dark:text-slate-200 leading-[1.75]">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{pickText(p, lang)}</p>
            ))}
          </div>

          <div className="p-5 rounded-md bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#2A435B] space-y-3">
            <h2 className="font-serif-display text-lg font-semibold text-[#0F1B26] dark:text-white">
              {lang === 'te' ? 'ముఖ్య అంశాలు' : 'Key Procedural Notes'}
            </h2>
            <ul className="space-y-2 text-sm text-[#334454] dark:text-slate-300">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx}>· {pickText(point, lang)}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E2E7EC] dark:border-[#23394F] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#526475] dark:text-slate-400">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-sm font-semibold whitespace-normal sm:whitespace-nowrap shrink-0 cursor-pointer text-center"
            >
              {pickText(UI_COPY.nav.bookConsultation, lang)}
            </button>
          </div>
        </article>
      </div>
    </div>
  );
};
