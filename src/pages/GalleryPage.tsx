import React from 'react';
import { ArrowRight, BookOpen, Calendar, ShieldCheck } from 'lucide-react';
import { PhotoGallerySection } from '../components/PhotoGallerySection';
import { useApp } from '../context/AppContext';
import { useFirebaseAuth } from '../context/FirebaseAuthContext';
import { usePublicContent } from '../services/publicContentService';
import { pickText } from '../utils/sanitize';

export const GalleryPage: React.FC = () => {
  const { lang, navigate } = useApp();
  const { isAdmin } = useFirebaseAuth();
  const { articles } = usePublicContent();

  const latestUpdates = articles.slice(0, 3);

  return (
    <div className="bg-[#F3F5F6] dark:bg-[#0F1B26]">
      {/* Header Banner */}
      <section className="bg-[#0F1B26] text-white border-b border-[#D9B25F]/40 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#D9B25F]">
              {lang === 'te'
                ? 'అరుణ్ అల్లూరి ఛాంబర్ · హైదరాబాద్'
                : 'Chambers of Arun Alluri · Hyderabad'}
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-white">
              {lang === 'te'
                ? 'ఛాంబర్ నవీకరణలు & ఫోటో గ్యాలరీ'
                : 'Chamber Updates & Photo Gallery'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'te'
                ? 'తెలంగాణ హైకోర్టు ప్రాంగణం, సరూర్‌నగర్ ఛాంబర్ చిత్రాలు మరియు అధికారిక న్యాయ ప్రక్రియల నవీకరణలు.'
                : 'Official chamber updates, High Court archive photographs, and Saroor Nagar office visual records.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-[#D9B25F] text-[#0F1B26] text-xs font-bold hover:bg-[#e3be6d] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'te' ? 'అడ్మిన్ డ్యాష్‌బోర్డ్' : 'Manage in Admin'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-slate-500 text-white text-xs font-semibold hover:border-[#D9B25F] hover:bg-[#16283A] transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#D9B25F] shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? 'సంప్రదింపు బుక్ చేయండి' : 'Book Consultation'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Read-Only Photo Gallery & Admin Update Cards */}
      <PhotoGallerySection />

      {/* Recent Legal Guides & Procedural Updates */}
      {latestUpdates.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#F3F5F6] dark:bg-[#0F1B26]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D9B25F]/40 pb-4">
              <div>
                <p className="text-xs font-mono-tabular font-semibold uppercase tracking-wider text-[#8A6518] dark:text-[#D9B25F]">
                  {lang === 'te' ? 'న్యాయ సమాచార నోట్స్' : 'Chamber Legal Notes'}
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white mt-1">
                  {lang === 'te' ? 'తాజా వ్యాసాలు & వివరణలు' : 'Latest Procedural Articles'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/insights')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer self-start sm:self-auto"
              >
                <span>{lang === 'te' ? 'అన్ని వ్యాసాలు చూడండి' : 'View all articles'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {latestUpdates.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-5 flex flex-col justify-between space-y-4 hover:border-[#D9B25F] transition-colors"
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-mono-tabular text-[#8A6518] dark:text-[#D9B25F]">
                      {pickText(article.category, lang)} · {pickText(article.publishedLabel, lang)}
                    </p>
                    <h3 className="font-serif-display text-lg font-semibold text-[#0F1B26] dark:text-white leading-snug">
                      {pickText(article.title, lang)}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#334454] dark:text-slate-300 leading-relaxed line-clamp-3">
                      {pickText(article.summary, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/insights/${article.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer pt-2 border-t border-[#E2E7EC] dark:border-[#23394F]"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{lang === 'te' ? 'పూర్తిగా చదవండి' : 'Read note'}</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
