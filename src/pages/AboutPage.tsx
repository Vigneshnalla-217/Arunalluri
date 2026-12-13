import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AdvocateImage } from '../components/AdvocateImage';
import { ChamberProfileCard } from '../components/ChamberProfileCard';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { useAutoReveal } from '../hooks/useAutoReveal';
import { pickText } from '../utils/sanitize';

export const AboutPage: React.FC = () => {
  const { lang, navigate } = useApp();
  const revealRef = useAutoReveal(lang);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0B1526] py-12 sm:py-20 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Profile Overview */}
        <section className="print-hide-when-chamber grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-10">
          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-[#0F1E36]/12 dark:border-[#B5945B]/30 max-w-sm mx-auto">
              <AdvocateImage variant="about-full" className="w-full" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-mono-tabular font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
              {ADVOCATE_PROFILE.barNumber} · {pickText(ADVOCATE_PROFILE.experienceLabel, lang)}
            </p>

            <div>
              <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
                {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
              </h1>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 mt-1">
                {lang === 'te'
                  ? 'అల్లూరి అరుణ్ (Alluri Arun)'
                  : 'Also searched as "Alluri Arun"'}
              </p>
            </div>

            <p className="text-base font-medium text-[#334155] dark:text-slate-200">
              {pickText(UI_COPY.aboutBio.heading, lang)}
            </p>

            <div className="h-px w-16 bg-[#B5945B]" aria-hidden="true" />

            <div className="space-y-4 text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              {UI_COPY.aboutBio.paragraphs.map((p, idx) => (
                <p key={idx}>{pickText(p, lang)}</p>
              ))}
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20 text-sm">
              <div>
                <dt className="text-xs text-[#475569] dark:text-slate-400">
                  {lang === 'te' ? 'బార్ నమోదు సంఖ్య' : 'Bar Enrolment Number'}
                </dt>
                <dd className="font-mono-tabular font-semibold text-[#0F1E36] dark:text-white mt-0.5">
                  {ADVOCATE_PROFILE.barNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#475569] dark:text-slate-400">
                  {lang === 'te' ? 'భాషలు' : 'Working Languages'}
                </dt>
                <dd className="font-semibold text-[#0F1E36] dark:text-white mt-0.5">
                  {pickText(ADVOCATE_PROFILE.languages, lang)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#475569] dark:text-slate-400">
                  {lang === 'te' ? 'న్యాయస్థానాలు' : 'Courts & Territorial Practice'}
                </dt>
                <dd className="font-semibold text-[#0F1E36] dark:text-white mt-0.5">
                  {pickText(ADVOCATE_PROFILE.courts, lang)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#475569] dark:text-slate-400">
                  {lang === 'te' ? 'ఛాంబర్ చిరునామా' : 'Chamber Address'}
                </dt>
                <dd className="font-semibold text-[#0F1E36] dark:text-white mt-0.5">
                  {pickText(ADVOCATE_PROFILE.officeAddress, lang)}
                </dd>
              </div>
            </dl>

            <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact#booking-form')}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0B1526] text-sm font-semibold hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors cursor-pointer text-center"
              >
                <span>{pickText(UI_COPY.nav.bookConsultation, lang)}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* Printable 1-Page Chamber Profile Card */}
        <ChamberProfileCard />

        {/* Matters Assisted On Summary */}
        <section className="print-hide-when-chamber bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-8 space-y-6">
          <div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white">
              {lang === 'te'
                ? 'ఇంటర్న్‌షిప్ & ప్రాక్టీస్ అనుభవంలోని ప్రధాన విభాగాలు'
                : 'Practice Areas & Courts'}
            </h2>
            <p className="text-sm text-[#475569] dark:text-slate-400 mt-1">
              {pickText(ADVOCATE_PROFILE.experienceDetail, lang)}
            </p>
          </div>

          <ul className="divide-y divide-[#0F1E36]/12 dark:divide-[#B5945B]/20 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
            {PRACTICE_AREAS.map((area) => (
              <li key={area.id}>
                <button
                  type="button"
                  onClick={() => navigate(`/${area.slug}`)}
                  className="w-full py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8F8F6] dark:hover:bg-[#0B1526]/60 px-2 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-mono-tabular text-xs text-[#7A5E2E] dark:text-[#B5945B]">
                      {area.indexLabel} · {pickText(area.courtForum, lang)}
                    </p>
                    <p className="font-serif-display font-semibold text-lg text-[#0F1E36] dark:text-white mt-0.5">
                      {pickText(area.title, lang)}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};
