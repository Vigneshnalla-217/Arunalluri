import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { AdvocateImage } from '../components/AdvocateImage';
import { AppLink } from '../components/AppLink';
import { BookingForm } from '../components/BookingForm';
import { CountUp, Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { usePublicContent } from '../services/publicContentService';
import { FaqItem } from '../types/legal';
import { pickText } from '../utils/sanitize';

const CHAMBER_CONSULTATION_FAQ: FaqItem = {
  question: {
    en: 'How does an initial consultation work at Saroor Nagar chambers?',
    te: 'సరూర్‌నగర్ ఛాంబర్‌లో ప్రాథమిక సంప్రదింపు ప్రక్రియ ఎలా ఉంటుంది?',
  },
  answer: {
    en: 'Visitors may schedule an in-person chamber visit in Saroor Nagar, Hyderabad, or a phone/video review in English or Telugu. Bring copies of any FIR, court notice, order, or deed so the procedural stage and limitation timeline can be assessed clearly.',
    te: 'హైదరాబాద్ సరూర్‌నగర్ ఛాంబర్‌లో నేరుగా లేదా ఫోన్/వీడియో ద్వారా ఇంగ్లీష్ లేదా తెలుగులో సంప్రదింపు పొందవచ్చు. ఎఫ్‌ఐఆర్, నోటీసు, కోర్టు ఉత్తర్వు లేదా దస్తావేజుల కాపీలను తీసుకువస్తే ప్రక్రియ దశను స్పష్టంగా పరిశీలించవచ్చు.',
  },
};

export const HomePage: React.FC = () => {
  const { lang } = useApp();
  const { articles, customFaqs } = usePublicContent();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const latestInsights = useMemo(() => articles.slice(0, 3), [articles]);

  const homeFaqs = useMemo<FaqItem[]>(() => {
    const customMapped: FaqItem[] = customFaqs.slice(0, 3).map((item) => ({
      question: {
        en: item.questionEn,
        te: item.questionTe || item.questionEn,
      },
      answer: {
        en: item.answerEn,
        te: item.answerTe || item.answerEn,
      },
    }));

    const curatedDefaults: FaqItem[] = [
      PRACTICE_AREAS[0].commonQuestions[0],
      PRACTICE_AREAS[1].commonQuestions[0],
      PRACTICE_AREAS[3].commonQuestions[0],
      PRACTICE_AREAS[4].commonQuestions[0],
      CHAMBER_CONSULTATION_FAQ,
    ];

    return [...customMapped, ...curatedDefaults].slice(0, 5);
  }, [customFaqs]);

  return (
    <div className="bg-white dark:bg-[#0B1526] overflow-x-clip">
      {/* 1. Hero — Name, High Court Subtitle, Portrait & Two Actions */}
      <section className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-white dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal immediate delay={0}>
                <p className="font-mono-tabular text-xs sm:text-[13px] font-semibold text-[#7A5E2E] dark:text-[#B5945B] tracking-[0.08em] uppercase">
                  {ADVOCATE_PROFILE.barNumber}
                </p>
              </Reveal>

              <Reveal immediate delay={0.06} className="space-y-2.5">
                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-serif-display text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] font-semibold text-[#0F1E36] dark:text-white"
                >
                  {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
                </h1>
                <p className="text-base sm:text-lg font-medium text-[#0F1E36]/85 dark:text-slate-200">
                  {lang === 'te'
                    ? 'తెలంగాణ రాష్ట్ర హైకోర్టు · హైదరాబాద్'
                    : 'High Court for the State of Telangana · Hyderabad'}
                </p>
              </Reveal>

              <Reveal immediate delay={0.12} className="space-y-4">
                <div className="h-px w-16 bg-[#B5945B]" aria-hidden="true" />

                <p className="text-base text-[#334155] dark:text-slate-300 leading-relaxed max-w-2xl">
                  {lang === 'te' ? (
                    <>
                      తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాలలోని న్యాయస్థానాలలో కేసులకు ప్రాతినిధ్యం వహిస్తున్నారు. సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో ఇంటర్న్‌షిప్ మరియు ప్రాక్టీస్ ద్వారా పొందిన{' '}
                      <CountUp end={3} className="font-semibold text-[#0F1E36] dark:text-white" />{' '}
                      సంవత్సరాల న్యాయ అనుభవం.
                    </>
                  ) : (
                    <>
                      Practising in matters across Telangana and Andhra Pradesh, grounded in{' '}
                      <CountUp end={3} className="font-semibold text-[#0F1E36] dark:text-white" />{' '}
                      years of legal experience gained during internship and practice under a senior advocate.
                    </>
                  )}
                </p>
              </Reveal>

              <Reveal immediate delay={0.18}>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <AppLink
                    to="/contact#booking-form"
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#B5945B] text-[#0F1E36] text-sm font-bold hover:bg-[#C6A770] transition-colors cursor-pointer text-center shrink-0"
                  >
                    <span>{pickText(UI_COPY.nav.bookConsultation, lang)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </AppLink>

                  <a
                    href={ADVOCATE_PROFILE.phoneHref}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-[#0F1E36]/25 dark:border-[#B5945B]/45 text-[#0F1E36] dark:text-white text-sm font-semibold hover:bg-[#F9F7F2] dark:hover:bg-[#11213A] hover:border-[#0F1E36] dark:hover:border-[#B5945B] transition-colors text-center shrink-0 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0" aria-hidden="true" />
                    <span className="font-mono-tabular">
                      {lang === 'te'
                        ? `కాల్ +91 ${ADVOCATE_PROFILE.phoneDisplay}`
                        : `Call +91 ${ADVOCATE_PROFILE.phoneDisplay}`}
                    </span>
                  </a>
                </div>
              </Reveal>

              <Reveal immediate delay={0.22}>
                <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed max-w-xl pt-4 border-t border-[#0F1E36]/10 dark:border-white/15">
                  {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Reveal immediate delay={0.1} className="w-full max-w-[280px] sm:max-w-sm lg:max-w-md">
                <div className="p-1.5 rounded-lg border border-[#B5945B]/60 bg-[#F9F7F2] dark:bg-[#11213A]">
                  <div className="rounded-md overflow-hidden border border-[#0F1E36]/12 dark:border-[#B5945B]/25">
                    <AdvocateImage variant="hero-portrait" className="w-full" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Short About Section with "Read more" */}
      <section
        aria-labelledby="home-about-heading"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-[#F9F7F2] dark:bg-[#11213A] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 py-10 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          <Reveal delay={0} className="lg:col-span-4 space-y-2">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
              {lang === 'te' ? 'ఛాంబర్ పరిచయం' : 'Chamber Profile'}
            </p>
            <h2
              id="home-about-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white leading-tight"
            >
              {pickText(UI_COPY.sections.aboutTitle, lang)}
            </h2>
          </Reveal>

          <div className="lg:col-span-8 space-y-4">
            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg text-[#0F1E36] dark:text-slate-100 font-medium leading-relaxed">
                {pickText(UI_COPY.aboutBio.paragraphs[0], lang)}
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.aboutBio.paragraphs[1], lang)}
              </p>
            </Reveal>
            <Reveal delay={0.2} className="pt-2">
              <AppLink
                to="/about"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
              >
                <span>{lang === 'te' ? 'పూర్తిగా చదవండి' : 'Read more'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Seven Practice Area Cards */}
      <section
        aria-labelledby="home-practice-heading"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-white dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <Reveal delay={0} className="space-y-2 max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                {lang === 'te' ? (
                  'న్యాయ సేవా విభాగాలు'
                ) : (
                  <>
                    <CountUp end={7} /> Practice Areas
                  </>
                )}
              </p>
              <h2
                id="home-practice-heading"
                className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white"
              >
                {pickText(UI_COPY.sections.practiceAreasTitle, lang)}
              </h2>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.sections.practiceAreasSubtitle, lang)}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <AppLink
                to="/practice-areas"
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer self-start md:self-auto shrink-0"
              >
                <span>
                  {lang === 'te' ? (
                    <>
                      అన్ని <CountUp end={7} /> విభాగాలు చూడండి
                    </>
                  ) : (
                    <>
                      All <CountUp end={7} /> practice areas
                    </>
                  )}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRACTICE_AREAS.map((area, idx) => (
              <Reveal key={area.id} delay={Math.min(idx * 0.08, 0.4)} className="h-full">
                <AppLink
                  to={`/${area.slug}`}
                  className="h-full flex flex-col justify-between p-6 rounded-lg bg-[#F9F7F2] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 hover:border-[#B5945B] transition-colors group cursor-pointer space-y-4"
                >
                  <div className="space-y-2.5">
                    <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                      {area.indexLabel} · {pickText(area.courtForum, lang)}
                    </p>
                    <h3 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white group-hover:text-[#7A5E2E] dark:group-hover:text-[#B5945B] transition-colors leading-snug">
                      {pickText(area.title, lang)}
                    </h3>
                    <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                      {pickText(area.shortSummary, lang)}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] pt-3 border-t border-[#0F1E36]/10 dark:border-white/10">
                    <span>{pickText(UI_COPY.labels.viewDetails, lang)}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                </AppLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Latest Legal Insights (3 Articles) */}
      {latestInsights.length > 0 && (
        <section
          aria-labelledby="home-insights-heading"
          className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-[#F9F7F2] dark:bg-[#11213A] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <Reveal delay={0} className="space-y-2 max-w-2xl">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                  {pickText(UI_COPY.labels.generalInfoNote, lang)}
                </p>
                <h2
                  id="home-insights-heading"
                  className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white"
                >
                  {pickText(UI_COPY.sections.insightsTitle, lang)}
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <AppLink
                  to="/insights"
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer self-start md:self-auto shrink-0"
                >
                  <span>{lang === 'te' ? 'అన్ని వ్యాసాలు చూడండి' : 'View all articles'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </AppLink>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {latestInsights.map((article, idx) => (
                <Reveal key={article.slug} delay={Math.min(idx * 0.1, 0.3)} className="h-full">
                  <article className="h-full flex flex-col justify-between p-6 rounded-lg bg-white dark:bg-[#0B1526] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 space-y-4">
                    <div className="space-y-2.5">
                      <p className="font-mono-tabular text-[11px] font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                        {pickText(article.category, lang)} · {pickText(article.readTime, lang)}
                      </p>
                      <h3 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white leading-snug">
                        {pickText(article.title, lang)}
                      </h3>
                      <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed line-clamp-3">
                        {pickText(article.summary, lang)}
                      </p>
                    </div>

                    <AppLink
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline pt-3 border-t border-[#0F1E36]/10 dark:border-white/10 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{lang === 'te' ? 'వ్యాసం చదవండి' : 'Read full explainer'}</span>
                    </AppLink>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Frequently Asked Questions */}
      <section
        aria-labelledby="home-faq-heading"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-white dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
          <Reveal delay={0} className="space-y-2 max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
              {lang === 'te' ? 'ప్రాథమిక న్యాయ సమాచారం' : 'Procedural Questions'}
            </p>
            <h2
              id="home-faq-heading"
              className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white"
            >
              {lang === 'te' ? 'తరచుగా అడిగే ప్రశ్నలు (FAQs)' : 'Frequently Asked Questions'}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              {pickText(UI_COPY.labels.generalInfoNote, lang)}
            </p>
          </Reveal>

          <div className="bg-[#F9F7F2] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg divide-y divide-[#0F1E36]/12 dark:divide-[#B5945B]/20">
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="p-5 sm:px-7 sm:py-5">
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
                    <p className="mt-3 text-sm text-[#334155] dark:text-slate-300 leading-relaxed max-w-3xl">
                      {pickText(faq.answer, lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
            <AppLink
              to="/help-tools#checklist"
              className="inline-flex items-center gap-1.5 text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
            >
              <span>{lang === 'te' ? 'పత్రాల చెక్‌లిస్టులు చూడండి' : 'Document checklists'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </AppLink>
            <AppLink
              to="/insights"
              className="inline-flex items-center gap-1.5 text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
            >
              <span>{lang === 'te' ? 'న్యాయ పదకోశం & వ్యాసాలు' : 'Legal glossary & explainers'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* 6. Contact & Consultation Booking */}
      <section
        aria-labelledby="home-contact-heading"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-[#F9F7F2] dark:bg-[#11213A]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <Reveal delay={0} className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                  {lang === 'te' ? 'సంప్రదింపు & ఛాంబర్ చిరునామా' : 'Chambers & Appointments'}
                </p>
                <h2
                  id="home-contact-heading"
                  className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white leading-tight"
                >
                  {pickText(UI_COPY.sections.contactTitle, lang)}
                </h2>
                <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                  {lang === 'te'
                    ? 'సరూర్‌నగర్ ఛాంబర్‌లో వ్యక్తిగత సంప్రదింపు, ఫోన్ లేదా వీడియో సంప్రదింపు కోసం అపాయింట్‌మెంట్ పొందండి.'
                    : 'Schedule an office visit in Saroor Nagar, a phone review, or a video consultation to examine your documents.'}
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#334155] dark:text-slate-200 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20 pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F1E36] dark:text-white">
                      {lang === 'te' ? 'ఛాంబర్ చిరునామా' : 'Chamber Office'}
                    </p>
                    <p>{pickText(ADVOCATE_PROFILE.officeAddress, lang)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0F1E36] dark:text-white">
                      {lang === 'te' ? 'ఫోన్ & వాట్సాప్' : 'Phone & WhatsApp'}
                    </p>
                    <a
                      href={ADVOCATE_PROFILE.phoneHref}
                      className="font-mono-tabular hover:underline"
                    >
                      +91 {ADVOCATE_PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0F1E36] dark:text-white">
                      {lang === 'te' ? 'ఇమెయిల్' : 'Email'}
                    </p>
                    <a
                      href={`mailto:${ADVOCATE_PROFILE.email}`}
                      className="hover:underline break-all sm:break-normal"
                    >
                      {ADVOCATE_PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-2 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
                <AppLink
                  to="/contact#check-status"
                  className="inline-flex items-center gap-2 min-h-[40px] text-xs sm:text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'te'
                      ? 'ఇప్పటికే బుక్ చేసిన అభ్యర్థన స్థితిని తనిఖీ చేయండి →'
                      : 'Already submitted a request? Check booking status →'}
                  </span>
                </AppLink>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
