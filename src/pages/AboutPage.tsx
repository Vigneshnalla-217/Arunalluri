import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AdvocateImage } from '../components/AdvocateImage';
import { ChamberProfileCard } from '../components/ChamberProfileCard';
import { EditorialImage } from '../components/EditorialImage';
import { PhotoGallerySection } from '../components/PhotoGallerySection';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { HERITAGE_PORTRAITS } from '../data/editorialAssets';
import { pickText } from '../utils/sanitize';

export const AboutPage: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <div className="bg-[#F3F5F6] dark:bg-[#0F1B26] py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="print-hide-when-chamber grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-10">
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-[#E2E7EC] dark:border-[#23394F] max-w-sm mx-auto">
              <AdvocateImage variant="about-full" className="w-full" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono-tabular font-semibold text-[#8A6518] dark:text-[#D9B25F]">
              {ADVOCATE_PROFILE.barNumber} · {pickText(ADVOCATE_PROFILE.experienceLabel, lang)}
            </p>
            <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1B26] dark:text-white">
              {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
            </h1>
            <p className="text-base font-medium text-[#334454] dark:text-slate-200">
              {pickText(UI_COPY.aboutBio.heading, lang)}
            </p>

            <div className="h-px w-16 bg-[#D9B25F]" aria-hidden="true" />

            <div className="space-y-4 text-sm sm:text-base text-[#334454] dark:text-slate-300 leading-relaxed">
              {UI_COPY.aboutBio.paragraphs.map((p, idx) => (
                <p key={idx}>{pickText(p, lang)}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E7EC] dark:border-[#23394F] text-sm">
              <div>
                <dt className="text-xs text-[#526475] dark:text-slate-400">
                  {lang === 'te' ? 'బార్ నమోదు సంఖ్య' : 'Bar Enrolment Number'}
                </dt>
                <dd className="font-mono-tabular font-semibold text-[#0F1B26] dark:text-white mt-0.5">
                  {ADVOCATE_PROFILE.barNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#526475] dark:text-slate-400">
                  {lang === 'te' ? 'భాషలు' : 'Working Languages'}
                </dt>
                <dd className="font-semibold text-[#0F1B26] dark:text-white mt-0.5">
                  {pickText(ADVOCATE_PROFILE.languages, lang)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#526475] dark:text-slate-400">
                  {lang === 'te' ? 'న్యాయస్థానాలు' : 'Courts & Territorial Practice'}
                </dt>
                <dd className="font-semibold text-[#0F1B26] dark:text-white mt-0.5">
                  {pickText(ADVOCATE_PROFILE.courts, lang)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#526475] dark:text-slate-400">
                  {lang === 'te' ? 'ఛాంబర్ చిరునామా' : 'Chamber Address'}
                </dt>
                <dd className="font-semibold text-[#0F1B26] dark:text-white mt-0.5">
                  {pickText(ADVOCATE_PROFILE.officeAddress, lang)}
                </dd>
              </div>
            </dl>

            <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-sm font-semibold hover:bg-[#16283A] transition-colors cursor-pointer text-center"
              >
                <span>{pickText(UI_COPY.nav.bookConsultation, lang)}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Printable 1-Page Chamber Profile Card */}
        <ChamberProfileCard />

        {/* Matters Assisted On Summary */}
        <section className="print-hide-when-chamber bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white">
              {lang === 'te'
                ? 'ఇంటర్న్‌షిప్ & ప్రాక్టీస్ అనుభవంలోని ప్రధాన విభాగాలు'
                : 'Areas Assisted On Under Senior Guidance & Practice'}
            </h2>
            <p className="text-sm text-[#526475] dark:text-slate-400 mt-1">
              {pickText(ADVOCATE_PROFILE.experienceDetail, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRACTICE_AREAS.map((area) => (
              <button
                key={area.id}
                type="button"
                onClick={() => navigate(`/${area.slug}`)}
                className="text-left p-4 rounded-md bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#2A435B] hover:border-[#D9B25F] transition-colors cursor-pointer"
              >
                <p className="font-mono-tabular text-xs text-[#8A6518] dark:text-[#D9B25F]">
                  {area.indexLabel}
                </p>
                <p className="font-semibold text-sm text-[#0F1B26] dark:text-white mt-1">
                  {pickText(area.title, lang)}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Constitutional & Indian Bar Heritage Tribute */}
        <section className="print-hide-when-chamber bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8 space-y-6">
          <div className="space-y-1 border-b border-[#E2E7EC] dark:border-[#23394F] pb-4">
            <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
              {lang === 'te' ? 'రాజ్యాంగ & న్యాయ వారసత్వం' : 'Constitutional & Legal Heritage'}
            </p>
            <h2 className="font-serif-display text-2xl font-semibold text-[#0F1B26] dark:text-white">
              {lang === 'te'
                ? 'భారత రాజ్యాంగ మరియు న్యాయవాద స్ఫూర్తి'
                : 'Inspiration from Indian Constitutional & Bar Pioneers'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HERITAGE_PORTRAITS.map((person) => (
              <figure
                key={person.id}
                className="bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg overflow-hidden flex flex-col"
              >
                <EditorialImage
                  src={person.src}
                  alt={pickText(person.alt, lang)}
                  fallbackTitle={pickText(person.name, lang)}
                  aspectClass="aspect-[3/4]"
                  objectPositionClass="object-top"
                  className="grayscale contrast-105"
                />
                <figcaption className="p-4 space-y-1">
                  <p className="font-serif-display text-base font-semibold text-[#0F1B26] dark:text-white">
                    {pickText(person.name, lang)}
                  </p>
                  <p className="text-xs text-[#526475] dark:text-slate-400 leading-relaxed">
                    {pickText(person.caption, lang)}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-12">
        <PhotoGallerySection />
      </div>
    </div>
  );
};
