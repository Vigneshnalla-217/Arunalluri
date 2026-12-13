import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Clock,
  HelpCircle,
  Scale,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CASE_TIMELINES, PRACTICE_AREAS } from '../data/advocateData';
import { usePublicContent } from '../services/publicContentService';
import { pickText } from '../utils/sanitize';

interface SearchResult {
  id: string;
  type: 'practice' | 'article' | 'faq' | 'checklist' | 'timeline';
  title: string;
  subtitle: string;
  path: string;
}

export const SiteSearchModal: React.FC = () => {
  const { lang, searchOpen, setSearchOpen, navigate } = useApp();
  const { articles, customFaqs } = usePublicContent();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const openResult = (path: string) => {
    setSearchOpen(false);
    navigate(path);
  };

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    const list: SearchResult[] = [];

    for (const area of PRACTICE_AREAS) {
      const title = pickText(area.title, lang);
      const summary = pickText(area.shortSummary, lang);
      const subText = area.subMatters.map((s) => `${s.en} ${s.te}`).join(' ');
      const docsText = area.documentsToBring.map((d) => `${d.en} ${d.te}`).join(' ');
      const faqText = area.commonQuestions
        .map((f) => `${f.question.en} ${f.question.te} ${f.answer.en} ${f.answer.te}`)
        .join(' ');
      const haystack =
        `${area.title.en} ${area.title.te} ${area.shortSummary.en} ${area.shortSummary.te} ${subText} ${faqText}`.toLowerCase();

      if (!q || haystack.includes(q)) {
        list.push({
          id: `pa-${area.id}`,
          type: 'practice',
          title,
          subtitle: summary,
          path: `/${area.slug}`,
        });
      }

      if (q && (`${docsText} checklist documents ${area.title.en} ${area.title.te}`.toLowerCase().includes(q))) {
        list.push({
          id: `chk-${area.id}`,
          type: 'checklist',
          title:
            lang === 'te'
              ? `${title} · పత్రాల తనిఖీ జాబితా`
              : `${title} · Document Checklist`,
          subtitle: area.documentsToBring
            .slice(0, 2)
            .map((d) => pickText(d, lang))
            .join(' · '),
          path: '/help-tools#checklist',
        });
      }

      if (q) {
        for (let idx = 0; idx < area.commonQuestions.length; idx++) {
          const fq = area.commonQuestions[idx];
          const fHaystack =
            `${fq.question.en} ${fq.question.te} ${fq.answer.en} ${fq.answer.te}`.toLowerCase();
          if (fHaystack.includes(q)) {
            list.push({
              id: `faq-${area.id}-${idx}`,
              type: 'faq',
              title: pickText(fq.question, lang),
              subtitle: `${title} · ${pickText(fq.answer, lang).slice(0, 110)}...`,
              path: `/${area.slug}`,
            });
          }
        }
      }
    }

    for (const track of CASE_TIMELINES.tracks) {
      const title = pickText(track.tabLabel, lang);
      const summary = pickText(track.summary, lang);
      const stagesText = track.stages
        .map((s) => `${s.title.en} ${s.title.te} ${s.detail.en} ${s.detail.te}`)
        .join(' ');
      const haystack =
        `timeline stages procedure court ${track.tabLabel.en} ${track.tabLabel.te} ${track.summary.en} ${track.summary.te} ${stagesText}`.toLowerCase();
      if (q && haystack.includes(q)) {
        list.push({
          id: `tl-${track.id}`,
          type: 'timeline',
          title:
            lang === 'te' ? `కోర్టు ప్రక్రియ దశలు · ${title}` : `Case Timeline · ${title}`,
          subtitle: summary,
          path: '/help-tools#timelines',
        });
      }
    }

    for (const art of articles) {
      const title = pickText(art.title, lang);
      const summary = pickText(art.summary, lang);
      const haystack =
        `${art.title.en} ${art.title.te} ${art.summary.en} ${art.summary.te} ${art.category.en} ${art.category.te}`.toLowerCase();
      if (!q || haystack.includes(q)) {
        list.push({
          id: `art-${art.slug}`,
          type: 'article',
          title,
          subtitle: `${pickText(art.category, lang)} · ${summary}`,
          path: `/insights/${art.slug}`,
        });
      }
    }

    for (const faq of customFaqs) {
      const question = lang === 'te' ? faq.questionTe || faq.questionEn : faq.questionEn;
      const answer = lang === 'te' ? faq.answerTe || faq.answerEn : faq.answerEn;
      const haystack = `${faq.questionEn} ${faq.questionTe} ${faq.answerEn} ${faq.answerTe}`.toLowerCase();
      if (q && haystack.includes(q)) {
        list.push({
          id: `cfaq-${faq.id}`,
          type: 'faq',
          title: question,
          subtitle: answer.slice(0, 110),
          path: '/help-tools',
        });
      }
    }

    const galleryKeywords = 'gallery photos updates chamber high court images గ్యాలరీ ఫోటోలు నవీకరణలు';
    if (!q || galleryKeywords.includes(q)) {
      list.push({
        id: 'page-gallery',
        type: 'article',
        title:
          lang === 'te'
            ? 'ఛాంబర్ నవీకరణలు & ఫోటో గ్యాలరీ'
            : 'Chamber Updates & Photo Gallery',
        subtitle:
          lang === 'te'
            ? 'హైకోర్టు ప్రాంగణం, సరూర్‌నగర్ ఛాంబర్ ఫోటోలు మరియు అధికారిక నవీకరణలు.'
            : 'View official chamber updates, High Court visuals, and Saroor Nagar office photographs.',
        path: '/gallery',
      });
    }

    return list.slice(0, 14);
  }, [articles, customFaqs, lang, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, searchOpen]);

  useEffect(() => {
    if (!searchOpen) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length === 0 ? 0 : (prev + 1) % results.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          results.length === 0 ? 0 : (prev - 1 + results.length) % results.length
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        openResult(results[activeIndex].path);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, results, activeIndex, setSearchOpen]);

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'te' ? 'సైట్ శోధన' : 'Site-wide search'}
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-[#0F1E36]/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="w-full max-w-2xl bg-white dark:bg-[#11213A] border border-[#0F1E36]/15 dark:border-[#B5945B]/30 rounded-lg shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 bg-[#F9F7F2] dark:bg-[#0B1526]">
          <Search className="w-5 h-5 text-[#7A5E2E] dark:text-[#B5945B] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'te'
                ? 'న్యాయ విభాగాలు, పత్రాల జాబితా, కోర్టు దశలు లేదా వ్యాసాలు శోధించండి...'
                : 'Search practice areas, checklists, court timelines, articles, or FAQs...'
            }
            className="w-full bg-transparent text-sm sm:text-base text-[#0F1E36] dark:text-white placeholder:text-[#334155]/70 dark:placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label={lang === 'te' ? 'శోధన మూసివేయండి' : 'Close search'}
            className="p-1.5 rounded-md text-[#334155] dark:text-slate-300 hover:bg-[#F1EFEA] dark:hover:bg-[#11213A] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto p-3 space-y-1">
          {results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm text-[#334155] dark:text-slate-400">
                {lang === 'te'
                  ? 'సరిపోయే ఫలితాలు కనుగొనబడలేదు. దయచేసి వేరే పదాలతో శోధించండి.'
                  : 'No matching legal topics found. Try words like bail, writ, property, checklist, timeline, or divorce.'}
              </p>
              <button
                type="button"
                onClick={() => openResult('/help-tools')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B] hover:underline cursor-pointer"
              >
                <span>{lang === 'te' ? 'సహాయ సాధనాలు చూడండి' : 'Open Client Utilities'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => openResult(item.path)}
                  className={`w-full text-left flex items-start gap-3 p-3 rounded-md transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F1EFEA] dark:bg-[#0B1526] border border-[#B5945B]/40'
                      : 'border border-transparent hover:bg-[#F9F7F2] dark:hover:bg-[#0B1526]'
                  }`}
                >
                  <span className="mt-0.5 text-[#7A5E2E] dark:text-[#B5945B] shrink-0">
                    {item.type === 'practice' ? (
                      <Scale className="w-4 h-4" aria-hidden="true" />
                    ) : item.type === 'checklist' ? (
                      <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                    ) : item.type === 'timeline' ? (
                      <Clock className="w-4 h-4" aria-hidden="true" />
                    ) : item.type === 'article' ? (
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <HelpCircle className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-[#0F1E36] dark:text-white">
                      {item.title}
                    </span>
                    <span className="block text-xs text-[#334155] dark:text-slate-400 line-clamp-2 mt-0.5">
                      {item.subtitle}
                    </span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#334155] dark:text-slate-400 shrink-0 mt-1" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>

        <div className="hidden sm:flex items-center justify-between px-4 py-2 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20 bg-[#F9F7F2] dark:bg-[#0B1526] text-[11px] font-mono-tabular text-[#334155] dark:text-slate-400">
          <span>↑ ↓ {lang === 'te' ? 'నావిగేట్ చేయండి' : 'Navigate'} · Enter {lang === 'te' ? 'తెరవండి' : 'Open'}</span>
          <span>Esc {lang === 'te' ? 'మూసివేయండి' : 'Close'}</span>
        </div>
      </div>
    </div>
  );
};
