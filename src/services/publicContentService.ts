import { useEffect, useState } from 'react';
import { INSIGHT_ARTICLES } from '../data/advocateData';
import { InsightArticle } from '../types/legal';

export const PUBLIC_CONTENT_REFRESH_EVENT = 'chambers-content-updated';

export function emitPublicContentRefresh() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(PUBLIC_CONTENT_REFRESH_EVENT));
  }
}

export interface PublicCustomArticle {
  slug: string;
  categoryEn: string;
  categoryTe: string;
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  summaryTe: string;
  bodyEn: string;
  bodyTe: string;
  publishedLabel: string;
  readTime: string;
}

export interface PublicCustomFaq {
  id: string;
  areaTitleEn: string;
  questionEn: string;
  questionTe: string;
  answerEn: string;
  answerTe: string;
}

export function mapCustomArticleToInsight(art: PublicCustomArticle): InsightArticle {
  const enParagraphs = art.bodyEn
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const teParagraphs = (art.bodyTe || art.bodyEn)
    .split(/\n{2,}|\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const paragraphs = (enParagraphs.length > 0 ? enParagraphs : [art.summaryEn]).map((p, idx) => ({
    en: p,
    te: teParagraphs[idx] || p,
  }));

  return {
    slug: art.slug,
    category: {
      en: art.categoryEn || 'Legal Update',
      te: art.categoryTe || art.categoryEn || 'న్యాయ సమాచారం',
    },
    publishedLabel: {
      en: art.publishedLabel || 'Chamber Update',
      te: art.publishedLabel || 'ఛాంబర్ అప్‌డేట్',
    },
    readTime: { en: art.readTime || '4 min read', te: art.readTime || '4 నిమిషాలు' },
    title: { en: art.titleEn, te: art.titleTe || art.titleEn },
    summary: { en: art.summaryEn, te: art.summaryTe || art.summaryEn },
    paragraphs,
    keyTakeaways: [
      {
        en: 'General informational update published by Advocate Arun Alluri’s chambers.',
        te: 'న్యాయవాది అరుణ్ అల్లూరి ఛాంబర్ ద్వారా ప్రచురించబడిన సాధారణ సమాచార గమనిక.',
      },
    ],
  };
}

export function usePublicContent(): {
  articles: InsightArticle[];
  customFaqs: PublicCustomFaq[];
} {
  const [customArticles, setCustomArticles] = useState<InsightArticle[]>([]);
  const [customFaqs, setCustomFaqs] = useState<PublicCustomFaq[]>([]);

  useEffect(() => {
    let active = true;

    const loadContent = async (forceFresh = false) => {
      try {
        const endpoint = forceFresh ? '/api/public/content?fresh=1' : '/api/public/content';
        const res = await fetch(endpoint, forceFresh ? { cache: 'no-store' } : undefined);
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          articles?: PublicCustomArticle[];
          faqs?: PublicCustomFaq[];
        };
        if (!active) return;
        const apiArticles = Array.isArray(data.articles) ? data.articles : [];
        const apiFaqs = Array.isArray(data.faqs) ? data.faqs : [];

        setCustomArticles(
          apiArticles.filter((a) => a.slug && a.titleEn).map(mapCustomArticleToInsight)
        );
        setCustomFaqs(apiFaqs.filter((f) => f.id && f.questionEn));
      } catch {
        // Non-blocking fallback to built-in articles
      }
    };

    void loadContent(false);

    const onRefresh = () => void loadContent(true);
    window.addEventListener(PUBLIC_CONTENT_REFRESH_EVENT, onRefresh);

    return () => {
      active = false;
      window.removeEventListener(PUBLIC_CONTENT_REFRESH_EVENT, onRefresh);
    };
  }, []);

  const customSlugs = new Set(customArticles.map((a) => a.slug));
  const mergedArticles = [
    ...customArticles,
    ...INSIGHT_ARTICLES.filter((a) => !customSlugs.has(a.slug)),
  ];

  return { articles: mergedArticles, customFaqs };
}
