import React from 'react';
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AdvocateImage } from '../components/AdvocateImage';
import { BookingForm } from '../components/BookingForm';
import { CountUp, Reveal } from '../components/Reveal';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const HomePage: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <div className="bg-white dark:bg-[#0B1526] overflow-x-clip">
      {/* 1. Hero — Name, Enrolment, Short Intro, Photo, Direct Actions & BCI Disclaimer */}
      <section className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-white dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <Reveal immediate delay={0}>
                <p className="font-mono-tabular text-xs sm:text-[13px] font-semibold text-[#7A5E2E] dark:text-[#B5945B] tracking-[0.06em]">
                  {ADVOCATE_PROFILE.barNumber} · {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)}
                </p>
              </Reveal>

              <Reveal immediate delay={0.08} className="space-y-2">
                <h1
                  style={{ textWrap: 'balance' }}
                  className="font-serif-display text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.5rem] font-semibold text-[#0F1E36] dark:text-white"
                >
                  {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
                </h1>
                <p className="text-sm font-medium text-[#475569] dark:text-slate-300">
                  {lang === 'te'
                    ? 'అల్లూరి అరుణ్ (Alluri Arun) · ఇంగ్లీష్ & తెలుగు'
                    : 'Also searched as Alluri Arun · Languages: English & Telugu'}
                </p>
              </Reveal>

              <Reveal immediate delay={0.14} className="space-y-5">
                <div className="h-px w-16 bg-[#B5945B]" aria-hidden="true" />

                <p className="text-base sm:text-lg text-[#334155] dark:text-slate-200 leading-relaxed max-w-2xl">
                  {lang === 'te' ? (
                    <>
                      తెలంగాణ రాష్ట్ర హైకోర్టులో ప్రాక్టీస్ చేస్తున్న న్యాయవాది; తెలంగాణ మరియు ఆంధ్రప్రదేశ్ రాష్ట్రాలలోని కేసులలో ప్రాతినిధ్యం వహిస్తున్నారు. సీనియర్ న్యాయవాది మార్గదర్శకత్వంలో ఇంటర్న్‌షిప్ మరియు ప్రాక్టీస్ ద్వారా పొందిన{' '}
                      <CountUp end={3} className="font-semibold text-[#0F1E36] dark:text-white" />{' '}
                      సంవత్సరాల న్యాయ అనుభవం.
                    </>
                  ) : (
                    <>
                      Practising before the High Court for the State of Telangana, appearing in matters across Telangana and Andhra Pradesh. Grounded in{' '}
                      <CountUp end={3} className="font-semibold text-[#0F1E36] dark:text-white" />{' '}
                      years of legal experience gained during internship and practice under a senior advocate.
                    </>
                  )}
                </p>
              </Reveal>

              <Reveal immediate delay={0.2}>
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('/contact#booking-form')}
                    className="col-span-2 sm:col-span-1 sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0B1526] text-sm font-semibold hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors cursor-pointer text-center shrink-0"
                  >
                    <span>{pickText(UI_COPY.hero.primaryCta, lang)}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href={ADVOCATE_PROFILE.phoneHref}
                    className="col-span-1 sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-md border border-[#0F1E36]/25 dark:border-[#B5945B]/45 text-[#0F1E36] dark:text-white text-xs sm:text-sm font-semibold hover:bg-[#F8F8F6] dark:hover:bg-[#11213A] hover:border-[#0F1E36] dark:hover:border-[#B5945B] transition-colors text-center shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0" aria-hidden="true" />
                    <span>{lang === 'te' ? 'కాల్ చేయండి' : 'Call'}</span>
                  </a>

                  <a
                    href={ADVOCATE_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-1 sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-md border border-[#0F1E36]/25 dark:border-[#B5945B]/45 text-[#0F1E36] dark:text-white text-xs sm:text-sm font-semibold hover:bg-[#F8F8F6] dark:hover:bg-[#11213A] hover:border-[#0F1E36] dark:hover:border-[#B5945B] transition-colors text-center shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0" aria-hidden="true" />
                    <span>{lang === 'te' ? 'వాట్సాప్' : 'WhatsApp'}</span>
                  </a>
                </div>
              </Reveal>

              <Reveal immediate delay={0.26}>
                <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed max-w-xl pt-4 border-t border-[#0F1E36]/10 dark:border-white/15">
                  {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Reveal immediate delay={0.12} className="w-full max-w-[280px] sm:max-w-sm lg:max-w-md">
                <div className="p-1.5 rounded-lg border border-[#B5945B]/55 bg-white dark:bg-[#11213A] shadow-sm">
                  <div className="rounded-md overflow-hidden border border-[#0F1E36]/10 dark:border-[#B5945B]/25">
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
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief bg-[#F8F8F6] dark:bg-[#11213A] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 py-14 sm:py-20"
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
            <Reveal delay={0.12}>
              <p className="text-base sm:text-lg text-[#0F1E36] dark:text-slate-100 font-medium leading-relaxed">
                {pickText(UI_COPY.aboutBio.paragraphs[0], lang)}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                {pickText(UI_COPY.aboutBio.paragraphs[1], lang)}
              </p>
            </Reveal>
            <Reveal delay={0.28} className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/about')}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
              >
                <span>{lang === 'te' ? 'పూర్తిగా చదవండి' : 'Read more'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Practice Areas as a Clean Plain Text List */}
      <section
        aria-labelledby="home-practice-heading"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-white dark:bg-[#0B1526] border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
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

            <Reveal delay={0.12}>
              <button
                type="button"
                onClick={() => navigate('/practice-areas')}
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
              </button>
            </Reveal>
          </div>

          <ul className="divide-y divide-[#0F1E36]/12 dark:divide-[#B5945B]/20 border-y border-[#0F1E36]/12 dark:border-[#B5945B]/20">
            {PRACTICE_AREAS.map((area, idx) => (
              <Reveal key={area.id} as="li" delay={Math.min(idx * 0.08, 0.48)}>
                <button
                  type="button"
                  onClick={() => navigate(`/${area.slug}`)}
                  className="w-full py-5 sm:py-6 px-1 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 group hover:bg-[#F8F8F6] dark:hover:bg-[#11213A]/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                    <span className="font-mono-tabular text-xs sm:text-sm font-semibold text-[#7A5E2E] dark:text-[#B5945B] pt-1 shrink-0">
                      {area.indexLabel}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0F1E36] dark:text-white group-hover:text-[#7A5E2E] dark:group-hover:text-[#B5945B] transition-colors">
                        {pickText(area.title, lang)}
                      </h3>
                      <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed max-w-2xl">
                        {pickText(area.shortSummary, lang)}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] pl-8 sm:pl-0 shrink-0 whitespace-nowrap">
                    <span>{pickText(UI_COPY.labels.viewDetails, lang)}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Contact & Consultation Booking */}
      <section
        aria-labelledby="home-contact-heading"
        className="print-hide-when-chamber print-hide-when-checklist print-hide-when-brief py-14 sm:py-20 bg-[#F8F8F6] dark:bg-[#11213A]"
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
                <button
                  type="button"
                  onClick={() => navigate('/contact#check-status')}
                  className="inline-flex items-center gap-2 min-h-[40px] text-xs sm:text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer"
                >
                  <span>
                    {lang === 'te'
                      ? 'ఇప్పటికే బుక్ చేసిన అభ్యర్థన స్థితిని తనిఖీ చేయండి →'
                      : 'Already submitted a request? Check booking status →'}
                  </span>
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-7">
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
