import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AdvocateImage } from '../components/AdvocateImage';
import { BookingForm } from '../components/BookingForm';
import { EditorialImage } from '../components/EditorialImage';
import { PhotoGallerySection } from '../components/PhotoGallerySection';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { EDITORIAL_IMAGES } from '../data/editorialAssets';
import { usePublicContent } from '../services/publicContentService';
import { pickText } from '../utils/sanitize';

export const HomePage: React.FC = () => {
  const { lang, navigate, openAskArun } = useApp();
  const { articles } = usePublicContent();
  const shouldReduceMotion = useReducedMotion();

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
      };

  const featuredInsights = articles.slice(0, 3);

  const askArunQuickTopics =
    lang === 'te'
      ? [
          'ముందస్తు బెయిల్ ఎలా దరఖాస్తు చేస్తారు?',
          'ఆర్టికల్ 226 రిట్ పిటిషన్ అంటే ఏమిటి?',
          'భూమి రిజిస్ట్రేషన్ పత్రాల తనిఖీ జాబితా చెప్పండి',
        ]
      : [
          'How does Anticipatory Bail work in Telangana?',
          'When is an Article 226 Writ Petition filed?',
          'What documents are needed for property verification?',
        ];

  return (
    <div>
      {/* 1. Hero — Name, Enrolment, Portrait & Direct Actions */}
      <section className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-[#0F1E36] text-[#F9F7F2] border-b border-[#B5945B]/35">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 sm:py-14 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <p className="font-mono-tabular text-[11px] sm:text-[13px] font-medium text-[#B5945B] tracking-[0.08em] uppercase">
                {pickText(UI_COPY.hero.kicker, lang)}
              </p>

              <h1
                style={{ textWrap: 'balance' }}
                className="font-serif-display text-[1.9rem] leading-[1.12] sm:text-5xl sm:leading-[1.1] lg:text-[3.35rem] font-semibold text-white"
              >
                {pickText(UI_COPY.hero.headline, lang)}
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {pickText(UI_COPY.hero.subhead, lang)}
              </p>

              <div className="h-px w-20 bg-[#B5945B]" aria-hidden="true" />

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/contact#booking-form')}
                  className="col-span-2 sm:col-span-1 sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-md bg-[#B5945B] text-[#0B1526] text-sm font-bold hover:bg-[#C6A770] transition-colors cursor-pointer text-center shrink-0"
                >
                  <span>{pickText(UI_COPY.hero.primaryCta, lang)}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={ADVOCATE_PROFILE.phoneHref}
                  className="col-span-1 sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-3 rounded-md border border-[#B5945B]/45 text-white text-xs sm:text-sm font-semibold hover:bg-[#162B4A] hover:border-[#B5945B] transition-colors text-center shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'కాల్ చేయండి' : 'Call Chambers'}</span>
                </a>

                <a
                  href={ADVOCATE_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-1 sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-3 rounded-md border border-[#B5945B]/45 text-white text-xs sm:text-sm font-semibold hover:bg-[#162B4A] hover:border-[#B5945B] transition-colors text-center shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'వాట్సాప్' : 'WhatsApp'}</span>
                </a>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed max-w-xl pt-2 border-t border-white/10">
                {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[260px] sm:max-w-sm lg:max-w-none p-1.5 rounded-lg border border-[#B5945B]/45 bg-[#142744] shadow-2xl">
                <div className="rounded-md overflow-hidden border border-[#B5945B]/25">
                  <AdvocateImage variant="hero-portrait" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Chamber Credentials Strip */}
      <section
        aria-label="Credentials Summary"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-white dark:bg-[#11213A] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="sm:border-r border-[#0F1E36]/12 dark:border-[#B5945B]/20 pr-2 sm:pr-4">
              <dt className="text-[11px] sm:text-xs font-medium text-[#334155] dark:text-slate-300">
                {pickText(UI_COPY.trustStrip.barLabel, lang)}
              </dt>
              <dd className="mt-1 font-mono-tabular text-sm sm:text-base font-semibold text-[#0F1E36] dark:text-white">
                {ADVOCATE_PROFILE.barNumber}
              </dd>
            </div>

            <div className="lg:border-r border-[#0F1E36]/12 dark:border-[#B5945B]/20 lg:pr-4">
              <dt className="text-[11px] sm:text-xs font-medium text-[#334155] dark:text-slate-300">
                {pickText(UI_COPY.trustStrip.courtLabel, lang)}
              </dt>
              <dd className="mt-1 text-sm sm:text-base font-semibold text-[#0F1E36] dark:text-white">
                {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)}
              </dd>
            </div>

            <div className="border-t sm:border-t-0 sm:border-r border-[#0F1E36]/12 dark:border-[#B5945B]/20 pt-3 sm:pt-0 pr-2 sm:pr-4">
              <dt className="text-[11px] sm:text-xs font-medium text-[#334155] dark:text-slate-300">
                {pickText(UI_COPY.trustStrip.experienceLabel, lang)}
              </dt>
              <dd className="mt-1 text-sm sm:text-base font-semibold text-[#0F1E36] dark:text-white">
                {pickText(ADVOCATE_PROFILE.experienceLabel, lang)}
              </dd>
            </div>

            <div className="border-t lg:border-t-0 border-[#0F1E36]/12 dark:border-[#B5945B]/20 pt-3 lg:pt-0">
              <dt className="text-[11px] sm:text-xs font-medium text-[#334155] dark:text-slate-300">
                {pickText(UI_COPY.trustStrip.regionLabel, lang)}
              </dt>
              <dd className="mt-1 text-sm sm:text-base font-semibold text-[#0F1E36] dark:text-white">
                {pickText(ADVOCATE_PROFILE.jurisdictionShort, lang)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Concise Chambers Overview & Client Help Links */}
      <section
        aria-label="Chamber Overview and Quick Utilities"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-[#F9F7F2] dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 py-7 sm:py-10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => navigate('/about')}
            className="text-left p-5 rounded-lg bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 hover:border-[#B5945B] transition-colors cursor-pointer flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#7A5E2E] dark:text-[#B5945B]">
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {pickText(UI_COPY.sections.aboutTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
                </span>
              </p>
              <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                {pickText(UI_COPY.aboutBio.heading, lang)}
              </h2>
              <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed line-clamp-2">
                {pickText(UI_COPY.aboutBio.paragraphs[0], lang)}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate('/help-tools')}
            className="text-left p-5 rounded-lg bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 hover:border-[#B5945B] transition-colors cursor-pointer flex items-start justify-between gap-4"
          >
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#7A5E2E] dark:text-[#B5945B]">
                <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'సహాయ సాధనాలు' : 'Client Preparation Tools'}</span>
              </p>
              <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                {lang === 'te'
                  ? 'పత్రాల జాబితా, కాలక్రమం & బుకింగ్ స్థితి'
                  : 'Document Checklists, Case Timelines & Status Lookup'}
              </h2>
              <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed line-clamp-2">
                {lang === 'te'
                  ? 'ప్రింట్ చేయదగిన పత్రాల జాబితాను రూపొందించండి లేదా మీ సంప్రదింపు స్థితిని తనిఖీ చేయండి.'
                  : 'Generate printable checklists, inspect court filing stages, or verify a consultation request.'}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 4. Practice Areas (7 Scannable Groups) */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-white dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#B5945B]/35 pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                {lang === 'te' ? 'న్యాయ ప్రాక్టీస్ విభాగాలు' : '7 Focused Practice Groups'}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
                {pickText(UI_COPY.sections.practiceAreasTitle, lang)}
              </h2>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.sections.practiceAreasSubtitle, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/practice-areas')}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer self-start md:self-auto"
            >
              <span>{lang === 'te' ? 'అన్ని 7 విభాగాలు చూడండి' : 'All 7 practice areas'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {PRACTICE_AREAS.map((area, idx) => (
              <article
                key={area.id}
                className={`bg-[#F9F7F2] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#B5945B] transition-colors ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  {area.image && (
                    <EditorialImage
                      src={area.image}
                      alt={area.imageAlt ? pickText(area.imageAlt, lang) : pickText(area.title, lang)}
                      fallbackTitle={pickText(area.title, lang)}
                      aspectClass="aspect-[16/10]"
                    />
                  )}
                  <div className="p-4 sm:p-5 pb-0 space-y-2">
                    <p className="font-mono-tabular text-xs text-[#7A5E2E] dark:text-[#B5945B] font-semibold">
                      {area.indexLabel} · {pickText(area.courtForum, lang)}
                    </p>

                    <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#0F1E36] dark:text-white">
                      {pickText(area.title, lang)}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed line-clamp-3">
                      {pickText(area.shortSummary, lang)}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-5 pt-3 mt-3 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/${area.slug}`)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
                  >
                    <span>{pickText(UI_COPY.labels.viewDetails, lang)}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. How Consultation Works (4-Step Chamber Approach) */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-[#F9F7F2] dark:bg-[#11213A]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="max-w-2xl space-y-1.5">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
              {lang === 'te' ? 'సంప్రదింపు ప్రక్రియ' : '4-Step Chamber Approach'}
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
              {pickText(UI_COPY.sections.howItWorksTitle, lang)}
            </h2>
            <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
              {pickText(UI_COPY.sections.howItWorksSubtitle, lang)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {UI_COPY.howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="p-4 sm:p-6 rounded-lg bg-white dark:bg-[#0B1526] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 space-y-2.5"
              >
                <p className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                  {item.step}
                </p>
                <div className="h-px w-10 bg-[#B5945B]" aria-hidden="true" />
                <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#0F1E36] dark:text-white">
                  {pickText(item.title, lang)}
                </h3>
                <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                  {pickText(item.description, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 6. Ask Arun AI Interactive Highlight */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-[#0F1E36] text-[#F9F7F2] border-y border-[#B5945B]/30"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center bg-[#142744] border border-[#B5945B]/40 rounded-lg p-5 sm:p-10">
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2 font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#B5945B]">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'te' ? 'ద్విభాషా న్యాయ సమాచార సహాయకుడు' : 'ASK ARUN · Bilingual Procedural Desk'}
                </span>
              </div>

              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-white">
                {lang === 'te'
                  ? 'ఇంగ్లీష్ లేదా తెలుగులో చట్టపరమైన ప్రక్రియలపై సందేహాలు అడగండి'
                  : 'Ask Procedural Questions in English or Telugu'}
              </h2>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {lang === 'te'
                  ? 'బెయిల్ దశలు, ఆర్టికల్ 226 రిట్ పిటిషన్లు, డాక్యుమెంట్ తనిఖీ లేదా అపాయింట్‌మెంట్ వివరాలపై తక్షణ సాధారణ సమాచారం పొందండి.'
                  : 'Explore general information on court filing stages, required documentation, bail procedures, and chamber consultation scheduling—in English and Telugu.'}
              </p>

              <p className="text-xs text-slate-300 border-t border-white/15 pt-3 leading-relaxed">
                {lang === 'te'
                  ? 'గమనిక: ఇది సాధారణ సమాచార సహాయం మాత్రమే — అడ్వకేట్-క్లయింట్ సంబంధం లేదా తుది న్యాయ సలహా కాదు.'
                  : 'Informational notice: Responses provide general procedural information only and do not constitute formal legal advice or an advocate-client relationship.'}
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openAskArun()}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-md bg-[#B5945B] text-[#0B1526] text-sm font-bold hover:bg-[#C6A770] transition-colors cursor-pointer"
                >
                  <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'ASK ARUN చాట్ తెరవండి' : 'Open Ask Arun Assistant'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <p className="font-mono-tabular text-xs uppercase tracking-[0.12em] text-[#B5945B]">
                {lang === 'te' ? 'ప్రారంభ ఉదాహరణ ప్రశ్నలు' : 'Try a Starter Question'}
              </p>
              <div className="space-y-2">
                {askArunQuickTopics.map((topic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => openAskArun(topic)}
                    className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-md bg-[#0F1E36] border border-white/15 hover:border-[#B5945B] text-xs sm:text-sm text-slate-100 transition-colors cursor-pointer"
                  >
                    <span>{topic}</span>
                    <ArrowRight className="w-4 h-4 text-[#B5945B] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 7. Plain-Language Legal Insights Preview */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-[#F9F7F2] dark:bg-[#0B1526]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                {lang === 'te' ? 'న్యాయ విజ్ఞాన కేంద్రం' : 'Legal Knowledge Centre'}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
                {pickText(UI_COPY.nav.articles, lang)}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/insights')}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer self-start md:self-auto"
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? 'అన్ని వ్యాసాలు & పదకోశం చూడండి' : 'All Guides & Glossary'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {featuredInsights.map((art) => (
              <article
                key={art.slug}
                className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 rounded-lg p-4 sm:p-6 flex flex-col justify-between hover:border-[#B5945B] transition-colors space-y-3"
              >
                <div className="space-y-2">
                  <p className="font-mono-tabular text-xs text-[#7A5E2E] dark:text-[#B5945B] font-semibold">
                    {pickText(art.category, lang)} · {pickText(art.readTime, lang)}
                  </p>
                  <h3 className="font-serif-display text-lg sm:text-xl font-semibold text-[#0F1E36] dark:text-white leading-snug">
                    {pickText(art.title, lang)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed line-clamp-3">
                    {pickText(art.summary, lang)}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
                  <button
                    type="button"
                    onClick={() => navigate(`/insights/${art.slug}`)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] sm:min-h-0 text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
                  >
                    <span>{lang === 'te' ? 'వ్యాసం చదవండి' : 'Read Article'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 8. Chamber Updates & Photo Gallery (3 featured items on Home) */}
      <PhotoGallerySection maxItems={3} />

      {/* 9. Consultation Request & Direct Chamber Contact */}
      <section className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-10 sm:py-16 bg-white dark:bg-[#11213A] border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-5 space-y-5">
              <div className="hidden sm:block rounded-lg overflow-hidden border border-[#0F1E36]/12 dark:border-[#B5945B]/20">
                <EditorialImage
                  src={EDITORIAL_IMAGES.clientConsultation}
                  alt={
                    lang === 'te'
                      ? 'సరూర్‌నగర్ ఛాంబర్‌లో ప్రైవేట్ న్యాయ సంప్రదింపు గది'
                      : 'Private legal consultation room in Hyderabad prepared for confidential client meetings'
                  }
                  fallbackTitle={pickText(UI_COPY.sections.contactTitle, lang)}
                  aspectClass="aspect-[4/3]"
                />
              </div>

              <div>
                <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.14em] text-[#7A5E2E] dark:text-[#B5945B]">
                  {lang === 'te' ? 'సంప్రదింపు & ఛాంబర్ చిరునామా' : 'Chambers & Appointments'}
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white mt-1">
                  {pickText(UI_COPY.sections.contactTitle, lang)}
                </h2>
                <p className="text-sm text-[#334155] dark:text-slate-300 mt-2 leading-relaxed">
                  {lang === 'te'
                    ? 'హైకోర్టు విచారణలు, జిల్లా కోర్టు కేసులు లేదా ప్రాథమిక పత్రాల పరిశీలన కోసం అపాయింట్‌మెంట్ పొందండి.'
                    : 'Schedule an office visit in Saroor Nagar, a phone review, or a video consultation to examine your documents.'}
                </p>
              </div>

              <div className="space-y-3.5 text-sm text-[#334155] dark:text-slate-200 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20 pt-4">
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

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/contact#check-status')}
                  className="inline-flex items-center gap-2 min-h-[40px] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'te'
                      ? 'ఇప్పటికే బుక్ చేసిన అభ్యర్థన స్థితిని తనిఖీ చేయండి →'
                      : 'Already submitted a request? Check booking status →'}
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
