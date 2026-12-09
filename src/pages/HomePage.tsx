import React from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { AdvocateImage } from '../components/AdvocateImage';
import { BookingForm } from '../components/BookingForm';
import { EditorialImage } from '../components/EditorialImage';
import { PhotoGallerySection } from '../components/PhotoGallerySection';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { EDITORIAL_IMAGES } from '../data/editorialAssets';
import { pickText } from '../utils/sanitize';

export const HomePage: React.FC = () => {
  const { lang, navigate } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <div>
      {/* 1. Hero + Primary Actions + Credentials Strip */}
      <section className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-[#0F1B26] text-white border-b border-[#D9B25F]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-9 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#D9B25F] tracking-wide">
                {pickText(UI_COPY.hero.kicker, lang)}
              </p>

              <h1
                style={{ textWrap: 'balance' }}
                className="font-serif-display text-[1.75rem] leading-[1.2] sm:text-4xl sm:leading-[1.15] lg:text-[3.25rem] font-semibold text-white"
              >
                {pickText(UI_COPY.hero.headline, lang)}
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {pickText(UI_COPY.hero.subhead, lang)}
              </p>

              <div className="h-px w-24 bg-[#D9B25F]" aria-hidden="true" />

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-md bg-[#D9B25F] text-[#0F1B26] text-sm font-bold hover:bg-[#e3be6d] transition-colors cursor-pointer text-center shrink-0"
                >
                  <span>{pickText(UI_COPY.hero.primaryCta, lang)}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href={ADVOCATE_PROFILE.phoneHref}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-slate-500 text-white text-sm font-semibold hover:bg-[#16283A] hover:border-[#D9B25F] transition-colors text-center shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#D9B25F] shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'ఇప్పుడే కాల్ చేయండి' : 'Call Now'}</span>
                </a>

                <a
                  href={ADVOCATE_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-slate-500 text-white text-sm font-semibold hover:bg-[#16283A] hover:border-[#D9B25F] transition-colors text-center shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#D9B25F] shrink-0" aria-hidden="true" />
                  <span>{pickText(UI_COPY.hero.secondaryCta, lang)}</span>
                </a>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed max-w-xl pt-1">
                {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
              </p>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-sm lg:max-w-none rounded-lg overflow-hidden border border-[#D9B25F]/40 shadow-lg">
                <AdvocateImage variant="hero-portrait" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Strip */}
      <section
        aria-label="Credentials Summary"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-white dark:bg-[#16283A] border-b border-[#E2E7EC] dark:border-[#23394F]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border-b sm:border-b-0 sm:border-r border-[#E2E7EC] dark:border-[#23394F] pb-4 sm:pb-0 sm:pr-4">
              <dt className="text-xs font-medium text-[#526475] dark:text-slate-400">
                {pickText(UI_COPY.trustStrip.barLabel, lang)}
              </dt>
              <dd className="mt-1 font-mono-tabular text-base font-semibold text-[#0F1B26] dark:text-white">
                {ADVOCATE_PROFILE.barNumber}
              </dd>
            </div>

            <div className="border-b lg:border-b-0 lg:border-r border-[#E2E7EC] dark:border-[#23394F] pb-4 lg:pb-0 lg:pr-4">
              <dt className="text-xs font-medium text-[#526475] dark:text-slate-400">
                {pickText(UI_COPY.trustStrip.courtLabel, lang)}
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#0F1B26] dark:text-white">
                {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)}
              </dd>
            </div>

            <div className="border-b sm:border-b-0 sm:border-r border-[#E2E7EC] dark:border-[#23394F] pb-4 sm:pb-0 sm:pr-4">
              <dt className="text-xs font-medium text-[#526475] dark:text-slate-400">
                {pickText(UI_COPY.trustStrip.experienceLabel, lang)}
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#0F1B26] dark:text-white">
                {pickText(ADVOCATE_PROFILE.experienceLabel, lang)}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium text-[#526475] dark:text-slate-400">
                {pickText(UI_COPY.trustStrip.regionLabel, lang)}
              </dt>
              <dd className="mt-1 text-base font-semibold text-[#0F1B26] dark:text-white">
                {pickText(ADVOCATE_PROFILE.jurisdictionShort, lang)}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 2. Practice Areas (7 Scannable Groups) */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-[#F3F5F6] dark:bg-[#0F1B26]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D9B25F]/40 pb-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#0F1B26] dark:text-white">
                {pickText(UI_COPY.sections.practiceAreasTitle, lang)}
              </h2>
              <p className="text-sm sm:text-base text-[#334454] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.sections.practiceAreasSubtitle, lang)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigate('/help-tools')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-[#0F1B26] dark:border-[#D9B25F] text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:bg-[#0F1B26] hover:text-white dark:hover:bg-[#D9B25F] dark:hover:text-[#0F1B26] transition-colors cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'సరైన సహాయం కనుగొనండి' : 'Find the right help'}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/practice-areas')}
                className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer"
              >
                <span>{lang === 'te' ? 'అన్ని విభాగాలు' : 'All 7 areas'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {PRACTICE_AREAS.map((area, idx) => (
              <article
                key={area.id}
                className={`bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg overflow-hidden flex flex-col justify-between hover:border-[#D9B25F] transition-colors ${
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
                  <div className="p-4 sm:p-6 pb-0 space-y-2.5">
                    <p className="font-mono-tabular text-xs text-[#8A6518] dark:text-[#D9B25F] font-semibold">
                      {area.indexLabel} · {pickText(area.courtForum, lang)}
                    </p>

                    <h3 className="font-serif-display text-xl font-semibold text-[#0F1B26] dark:text-white">
                      {pickText(area.title, lang)}
                    </h3>

                    <p className="text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
                      {pickText(area.shortSummary, lang)}
                    </p>
                  </div>
                </div>

                <div className="p-4 sm:p-6 pt-4 mt-4 border-t border-[#E2E7EC] dark:border-[#23394F] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/${area.slug}`)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer"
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

      {/* 3. How Consultation Works */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-white dark:bg-[#16283A] border-y border-[#E2E7EC] dark:border-[#23394F]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#0F1B26] dark:text-white">
                {pickText(UI_COPY.sections.howItWorksTitle, lang)}
              </h2>
              <p className="text-sm sm:text-base text-[#334454] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.sections.howItWorksSubtitle, lang)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/help-tools')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer self-start md:self-auto"
            >
              <span>
                {lang === 'te'
                  ? 'పత్రాల జాబితా & సహాయ సాధనాలు తెరవండి'
                  : 'Open Document Checklists & Help Tools'}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {UI_COPY.howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="p-5 sm:p-6 rounded-lg bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#23394F] space-y-3"
              >
                <p className="font-mono-tabular text-sm font-semibold text-[#8A6518] dark:text-[#D9B25F]">
                  {item.step}
                </p>
                <div className="h-px w-10 bg-[#D9B25F]" aria-hidden="true" />
                <h3 className="font-serif-display text-xl font-semibold text-[#0F1B26] dark:text-white">
                  {pickText(item.title, lang)}
                </h3>
                <p className="text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
                  {pickText(item.description, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. Short About + Photo Gallery CTA */}
      <motion.section
        {...fadeProps}
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-[#F3F5F6] dark:bg-[#0F1B26]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-lg overflow-hidden border border-[#E2E7EC] dark:border-[#23394F]">
                <AdvocateImage variant="about-full" className="w-full" />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
                {pickText(UI_COPY.sections.aboutTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white leading-snug">
                {pickText(UI_COPY.aboutBio.heading, lang)}
              </h2>

              <p className="text-sm sm:text-base text-[#334454] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.aboutBio.paragraphs[0], lang)}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E7EC] dark:border-[#23394F] text-sm">
                <div>
                  <dt className="text-xs text-[#526475] dark:text-slate-400">
                    {lang === 'te' ? 'భాషలు' : 'Languages'}
                  </dt>
                  <dd className="font-semibold text-[#0F1B26] dark:text-white mt-0.5">
                    {pickText(ADVOCATE_PROFILE.languages, lang)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#526475] dark:text-slate-400">
                    {lang === 'te' ? 'కార్యాలయం' : 'Chambers'}
                  </dt>
                  <dd className="font-semibold text-[#0F1B26] dark:text-white mt-0.5">
                    {pickText(ADVOCATE_PROFILE.officeAddress, lang)}
                  </dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'te' ? 'పూర్తి పరిచయం చదవండి' : 'Read full advocate profile'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/gallery')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#334454] dark:text-slate-200 hover:underline cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F]" aria-hidden="true" />
                  <span>
                    {lang === 'te' ? 'ఫోటో గ్యాలరీ & నవీకరణలు చూడండి' : 'View Gallery & Updates'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 4B. Chamber Updates & Photo Gallery Showcase (Read-Only for Visitors, Admin Manageable) */}
      <PhotoGallerySection maxItems={6} />

      {/* 5. Contact & Consultation Booking */}
      <section className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-white dark:bg-[#16283A] border-t border-[#E2E7EC] dark:border-[#23394F]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-lg overflow-hidden border border-[#E2E7EC] dark:border-[#23394F]">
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
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white">
                  {pickText(UI_COPY.sections.contactTitle, lang)}
                </h2>
                <p className="text-sm text-[#334454] dark:text-slate-300 mt-2 leading-relaxed">
                  {lang === 'te'
                    ? 'హైకోర్టు విచారణలు, జిల్లా కోర్టు కేసులు లేదా ప్రాథమిక పత్రాల పరిశీలన కోసం అపాయింట్‌మెంట్ పొందండి.'
                    : 'Schedule an office visit in Saroor Nagar, a phone review, or a video consultation to examine your documents.'}
                </p>
              </div>

              <div className="space-y-4 text-sm text-[#334454] dark:text-slate-200 border-t border-[#E2E7EC] dark:border-[#23394F] pt-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0F1B26] dark:text-white">
                      {lang === 'te' ? 'ఛాంబర్ చిరునామా' : 'Chamber Office'}
                    </p>
                    <p>{pickText(ADVOCATE_PROFILE.officeAddress, lang)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0F1B26] dark:text-white">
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
                  <Mail className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0F1B26] dark:text-white">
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

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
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
