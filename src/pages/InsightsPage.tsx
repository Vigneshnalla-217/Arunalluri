import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Search, Sparkles } from 'lucide-react';
import { PublicResourcesSection } from '../components/PublicResourcesSection';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, LEGAL_GLOSSARY, UI_COPY } from '../data/advocateData';
import { usePublicContent } from '../services/publicContentService';
import { useAutoReveal } from '../hooks/useAutoReveal';
import { InsightArticle } from '../types/legal';
import { pickText } from '../utils/sanitize';

export const InsightsIndexPage: React.FC = () => {
  const { lang, navigate, openAskArun } = useApp();
  const { articles, customFaqs } = usePublicContent();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((art) => {
      set.add(pickText(art.category, lang));
    });
    return ['ALL', ...Array.from(set)];
  }, [articles, lang]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const catLabel = pickText(art.category, lang);
      if (selectedCategory !== 'ALL' && catLabel !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        art.title.en,
        art.title.te,
        art.summary.en,
        art.summary.te,
        art.category.en,
        art.category.te,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, lang, searchQuery, selectedCategory]);

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return LEGAL_GLOSSARY;
    return LEGAL_GLOSSARY.filter((item) => {
      const haystack = [
        item.term.en,
        item.term.te,
        item.statuteRef,
        item.definition.en,
        item.definition.te,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery]);

  const revealRef = useAutoReveal(`${selectedCategory}-${filteredArticles.length}-${lang}`);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0F1E36] py-12 sm:py-16 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        <header className="space-y-4 border-b border-[#B5945B]/40 pb-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                {pickText(UI_COPY.labels.generalInfoNote, lang)}
              </p>
              <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0F1E36] dark:text-white">
                {pickText(UI_COPY.sections.insightsTitle, lang)}
              </h1>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                {lang === 'te'
                  ? 'తెలంగాణ మరియు భారతీయ న్యాయస్థానాల రోజువారీ న్యాయ ప్రక్రియలపై సులభమైన వివరణలు, న్యాయ పదకోశం మరియు కోర్టు పోర్టల్ లింకులు.'
                  : 'Plain-language explainers on everyday procedures across Telangana courts, bilingual legal terminology glossary, and official judiciary portals.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => openAskArun()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-xs font-semibold hover:bg-[#11213A] dark:hover:bg-[#E5C16E] transition-colors cursor-pointer self-start md:self-auto shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? 'ASK ARUN ను అడగండి' : 'Ask Arun AI'}</span>
            </button>
          </div>

          {/* Search & Category Controls */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={lang === 'te' ? 'వ్యాసాలు మరియు పదకోశం శోధించండి' : 'Search articles and legal glossary'}
                placeholder={
                  lang === 'te'
                    ? 'బెయిల్, రిట్, వకాలత్, కేవియట్ వంటి అంశాలు శోధించండి...'
                    : 'Search bail, writ petition, caveat, injunction, or charge sheet...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-white dark:bg-[#11213A] text-sm text-[#0F1E36] dark:text-white placeholder:text-[#4A5568] dark:placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                const displayLabel =
                  cat === 'ALL' ? (lang === 'te' ? 'అన్నీ' : 'All Topics') : cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] border-[#0F1E36] dark:border-[#B5945B]'
                        : 'bg-white dark:bg-[#11213A] text-[#334155] dark:text-slate-300 border-[#E6E1D6] dark:border-[#243A57] hover:border-[#B5945B]'
                    }`}
                  >
                    {displayLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Procedural Explainers */}
        <section className="space-y-5">
          {filteredArticles.length === 0 ? (
            <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-8 text-center text-sm text-[#4A5568] dark:text-slate-300">
              {lang === 'te'
                ? 'మీ శోధనకు సరిపోయే వ్యాసాలు కనుగొనబడలేదు.'
                : 'No procedural articles matched your filter. Try clearing the search box.'}
            </div>
          ) : (
            filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-8 space-y-4 hover:border-[#B5945B] transition-colors"
              >
                <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                  {pickText(article.category, lang)} · {pickText(article.publishedLabel, lang)} ·{' '}
                  {pickText(article.readTime, lang)}
                </p>

                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white">
                  {pickText(article.title, lang)}
                </h2>

                <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed max-w-3xl">
                  {pickText(article.summary, lang)}
                </p>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E1D6] dark:border-[#243A57]">
                  <span className="text-xs text-[#4A5568] dark:text-slate-400">
                    {pickText(UI_COPY.labels.generalInfoNote, lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(`/insights/${article.slug}`)}
                    className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
                  >
                    <span>{lang === 'te' ? 'వ్యాసం చదవండి' : 'Read full explainer'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))
          )}
        </section>

        {/* Bilingual Legal Terminology Glossary */}
        <section className="pt-4 space-y-5">
          <div className="border-b border-[#B5945B]/40 pb-4 space-y-1">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
              {lang === 'te' ? 'ప్రారంభ న్యాయ పదకోశం' : 'Plain-Language Legal Glossary'}
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white">
              {lang === 'te' ? 'సాధారణ కోర్టు పదాల అర్థాలు' : 'Essential Court & Statutory Terms'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGlossary.map((entry) => (
              <article
                key={entry.id}
                className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white">
                    {pickText(entry.term, lang)}
                  </h3>
                  <BookOpen className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" aria-hidden="true" />
                </div>
                <p className="font-mono-tabular text-[11px] font-medium text-[#7A5E2E] dark:text-[#B5945B]">
                  {entry.statuteRef}
                </p>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                  {pickText(entry.definition, lang)}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Chamber Custom FAQs */}
        {customFaqs.length > 0 && (
          <section className="pt-4 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white border-b border-[#B5945B]/40 pb-3">
              {lang === 'te' ? 'ఛాంబర్ తరచుగా అడిగే ప్రశ్నలు (FAQs)' : 'Chamber Legal FAQs'}
            </h2>
            <div className="space-y-3">
              {customFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5 space-y-1.5"
                >
                  <p className="text-[11px] font-mono-tabular text-[#7A5E2E] dark:text-[#B5945B]">
                    {faq.areaTitleEn}
                  </p>
                  <h3 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white">
                    {lang === 'te' ? faq.questionTe || faq.questionEn : faq.questionEn}
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                    {lang === 'te' ? faq.answerTe || faq.answerEn : faq.answerEn}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Official Judiciary Links */}
        <section className="pt-4 border-t border-[#E6E1D6] dark:border-[#243A57]">
          <PublicResourcesSection />
        </section>
      </div>
    </div>
  );
};

export const InsightDetailPage: React.FC<{ article: InsightArticle }> = ({ article }) => {
  const { lang, navigate, openAskArun } = useApp();
  const revealRef = useAutoReveal(`${article.slug}-${lang}`);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0F1E36] py-12 sm:py-16 overflow-x-clip">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <button
          type="button"
          onClick={() => navigate('/insights')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#334155] dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.sections.insightsTitle, lang)}</span>
        </button>

        <article className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-10 space-y-6">
          <div className="space-y-3 border-b border-[#B5945B]/40 pb-6">
            <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
              {pickText(article.category, lang)} · {pickText(article.publishedLabel, lang)} ·{' '}
              {pickText(article.readTime, lang)}
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white leading-tight">
              {pickText(article.title, lang)}
            </h1>
            <p className="text-xs font-medium text-[#4A5568] dark:text-slate-400">
              {pickText(UI_COPY.labels.generalInfoNote, lang)}
            </p>
          </div>

          <div className="space-y-5 text-base text-[#334155] dark:text-slate-200 leading-[1.75]">
            {article.paragraphs.map((p, idx) => (
              <p key={idx}>{pickText(p, lang)}</p>
            ))}
          </div>

          <div className="p-5 rounded-md bg-[#F9F7F2] dark:bg-[#0F1E36] border border-[#E6E1D6] dark:border-[#243A57] space-y-3">
            <h2 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white">
              {lang === 'te' ? 'ముఖ్య అంశాలు' : 'Key Procedural Notes'}
            </h2>
            <ul className="space-y-2 text-sm text-[#334155] dark:text-slate-300">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx}>· {pickText(point, lang)}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E6E1D6] dark:border-[#243A57] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#4A5568] dark:text-slate-400">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  openAskArun(
                    lang === 'te'
                      ? `${pickText(article.title, lang)} గురించి సాధారణ ప్రక్రియ వివరాలు చెప్పండి`
                      : `Explain procedural overview regarding: ${pickText(article.title, lang)}`
                  )
                }
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#0F1E36] dark:border-[#B5945B] text-[#0F1E36] dark:text-[#B5945B] text-xs font-semibold hover:bg-[#0F1E36] hover:text-white dark:hover:bg-[#B5945B] dark:hover:text-[#0F1E36] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'te' ? 'సందేహం అడగండి' : 'Ask Question'}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact#booking-form')}
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#E5C16E] transition-colors whitespace-normal sm:whitespace-nowrap cursor-pointer text-center"
              >
                {pickText(UI_COPY.nav.bookConsultation, lang)}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
