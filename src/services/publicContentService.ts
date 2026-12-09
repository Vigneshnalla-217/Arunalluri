import { useEffect, useState } from 'react';
import { collection, limit, onSnapshot, query } from 'firebase/firestore';
import { INSIGHT_ARTICLES } from '../data/advocateData';
import { db } from '../lib/firebase';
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
    let apiArticles: PublicCustomArticle[] = [];
    let apiFaqs: PublicCustomFaq[] = [];
    let fsArticles: PublicCustomArticle[] = [];
    let fsFaqs: PublicCustomFaq[] = [];

    const emitMerged = () => {
      if (!active) return;
      const artBySlug = new Map<string, PublicCustomArticle>();
      for (const a of fsArticles) {
        if (a.slug && a.titleEn) artBySlug.set(a.slug, a);
      }
      for (const a of apiArticles) {
        if (a.slug && a.titleEn) artBySlug.set(a.slug, a);
      }
      setCustomArticles(Array.from(artBySlug.values()).map(mapCustomArticleToInsight));

      const faqById = new Map<string, PublicCustomFaq>();
      for (const f of fsFaqs) {
        if (f.id && f.questionEn) faqById.set(f.id, f);
      }
      for (const f of apiFaqs) {
        if (f.id && f.questionEn) faqById.set(f.id, f);
      }
      setCustomFaqs(Array.from(faqById.values()));
    };

    const loadContent = async () => {
      try {
        const res = await fetch('/api/public/content');
        if (!res.ok || !active) return;
        const data = (await res.json()) as {
          articles?: PublicCustomArticle[];
          faqs?: PublicCustomFaq[];
        };
        if (!active) return;
        apiArticles = Array.isArray(data.articles) ? data.articles : [];
        apiFaqs = Array.isArray(data.faqs) ? data.faqs : [];
        emitMerged();
      } catch {
        // Non-blocking fallback to built-in articles
      }
    };
    void loadContent();

    const unsubArticles = onSnapshot(
      query(collection(db, 'site_articles'), limit(100)),
      (snap) => {
        fsArticles = snap.docs.map((d) => {
          const data = d.data();
          return {
            slug: String(data.slug || d.id),
            categoryEn: String(data.categoryEn || 'Legal Procedure'),
            categoryTe: String(data.categoryTe || data.categoryEn || 'చట్టపరమైన ప్రక్రియ'),
            titleEn: String(data.titleEn || ''),
            titleTe: String(data.titleTe || data.titleEn || ''),
            summaryEn: String(data.summaryEn || ''),
            summaryTe: String(data.summaryTe || data.summaryEn || ''),
            bodyEn: String(data.bodyEn || ''),
            bodyTe: String(data.bodyTe || data.bodyEn || ''),
            publishedLabel: String(data.publishedLabel || ''),
            readTime: String(data.readTime || '4 min read'),
          };
        });
        emitMerged();
        void loadContent();
      },
      () => undefined
    );

    const unsubFaqs = onSnapshot(
      query(collection(db, 'site_faqs'), limit(100)),
      (snap) => {
        fsFaqs = snap.docs.map((d) => {
          const data = d.data();
          return {
            id: String(d.id || data.id),
            areaTitleEn: String(data.areaTitleEn || 'General Practice'),
            questionEn: String(data.questionEn || ''),
            questionTe: String(data.questionTe || data.questionEn || ''),
            answerEn: String(data.answerEn || ''),
            answerTe: String(data.answerTe || data.answerEn || ''),
          };
        });
        emitMerged();
        void loadContent();
      },
      () => undefined
    );

    const onRefresh = () => void loadContent();
    window.addEventListener(PUBLIC_CONTENT_REFRESH_EVENT, onRefresh);

    return () => {
      active = false;
      unsubArticles();
      unsubFaqs();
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
