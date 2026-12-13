import React from 'react';
import { ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingForm } from '../components/BookingForm';
import { BookingStatusLookup } from '../components/BookingStatusLookup';
import { PublicResourcesSection } from '../components/PublicResourcesSection';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, UI_COPY } from '../data/advocateData';
import { useAutoReveal } from '../hooks/useAutoReveal';
import { pickText } from '../utils/sanitize';

export const ContactPage: React.FC = () => {
  const { lang } = useApp();
  const addressQuery = encodeURIComponent(
    '10-12, Saradhanagar, Saroor Nagar, Hyderabad, Telangana'
  );
  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${addressQuery}`;
  const mapsEmbedUrl = `https://www.google.com/maps?q=${addressQuery}&z=16&output=embed`;
  const revealRef = useAutoReveal(lang);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0B1526] py-12 sm:py-20 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <header className="space-y-2 border-b border-[#B5945B]/45 pb-6 max-w-3xl">
          <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
            {pickText(ADVOCATE_PROFILE.fullTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0F1E36] dark:text-white">
            {pickText(UI_COPY.sections.contactTitle, lang)}
          </h1>
          <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300">
            {lang === 'te'
              ? 'సరూర్‌నగర్ ఛాంబర్‌లో వ్యక్తిగత సంప్రదింపు, ఫోన్ లేదా వీడియో సంప్రదింపు కోసం అభ్యర్థన నమోదు చేయండి.'
              : 'Schedule an office visit in Saroor Nagar, a phone review, or a video consultation. Slots are confirmed directly by chambers.'}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels + Google Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F8F8F6] dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-5 sm:p-6 space-y-5">
              <h2 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
                {lang === 'te' ? 'నేరుగా సంప్రదించండి' : 'Direct Chamber Contact'}
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#475569] dark:text-slate-400">
                      {lang === 'te' ? 'ఫోన్ (కాల్ చేయడానికి క్లిక్ చేయండి)' : 'Click to Call'}
                    </p>
                    <a
                      href={ADVOCATE_PROFILE.phoneHref}
                      className="font-mono-tabular text-base font-semibold text-[#0F1E36] dark:text-white hover:underline"
                    >
                      +91 {ADVOCATE_PROFILE.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#475569] dark:text-slate-400">
                      {lang === 'te' ? 'ఇమెయిల్' : 'Email'}
                    </p>
                    <a
                      href={`mailto:${ADVOCATE_PROFILE.email}`}
                      className="font-medium text-[#0F1E36] dark:text-white hover:underline break-all sm:break-normal"
                    >
                      {ADVOCATE_PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#475569] dark:text-slate-400">
                      {lang === 'te' ? 'కార్యాలయ చిరునామా' : 'Office Address'}
                    </p>
                    <p className="font-medium text-[#0F1E36] dark:text-white">
                      {pickText(ADVOCATE_PROFILE.officeAddress, lang)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#475569] dark:text-slate-400">
                      {lang === 'te' ? 'ఇన్‌స్టాగ్రామ్' : 'Instagram'}
                    </p>
                    <a
                      href={ADVOCATE_PROFILE.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#0F1E36] dark:text-[#B5945B] hover:underline"
                    >
                      <span>{ADVOCATE_PROFILE.instagramHandle}</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={ADVOCATE_PROFILE.phoneHref}
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#6B1D1D] hover:bg-[#6E2439] text-white text-xs font-semibold transition-colors text-center"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{pickText(UI_COPY.utility.urgentShortcut, lang)}</span>
                </a>

                <a
                  href={ADVOCATE_PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] hover:bg-[#162B4A] dark:hover:bg-[#C6A770] text-xs font-semibold transition-colors text-center"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{pickText(UI_COPY.hero.secondaryCta, lang)}</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#0F1E36]">
                <iframe
                  title="Chambers of Arun Alluri, Saroor Nagar, Hyderabad"
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="p-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3 text-xs">
                <span className="text-[#334155] dark:text-slate-300 font-medium">
                  {pickText(ADVOCATE_PROFILE.officeAddress, lang)}
                </span>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline"
                >
                  <span>{lang === 'te' ? 'Google Maps లో చూడండి' : 'Open in Google Maps'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Booking Form */}
          <div id="booking-form" className="lg:col-span-7 space-y-4">
            <BookingForm />
            <p className="text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
          </div>
        </div>

        {/* Consultation Status Check */}
        <BookingStatusLookup />

        <div className="pt-4 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
          <PublicResourcesSection />
        </div>
      </div>
    </div>
  );
};
