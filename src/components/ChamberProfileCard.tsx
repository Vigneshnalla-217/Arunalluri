import React from 'react';
import { ExternalLink, Instagram, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { AdvocateImage } from './AdvocateImage';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const ChamberProfileCard: React.FC = () => {
  const { lang } = useApp();

  const handlePrintProfile = () => {
    document.body.classList.add('print-chamber-only');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-chamber-only');
    }, 300);
  };

  return (
    <div className="print-surface bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Studio Portrait Column */}
        <div className="lg:col-span-4 bg-[#0A0E13] flex items-center justify-center">
          <AdvocateImage variant="studio-portrait" className="w-full max-w-xs lg:max-w-none" />
        </div>

        {/* Profile & Printable Summary Column */}
        <div className="lg:col-span-8 p-4 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E2E7EC] dark:border-[#23394F] pb-4">
              <div className="min-w-0">
                <p className="font-mono-tabular text-xs font-semibold text-[#8A6518] dark:text-[#D9B25F]">
                  {lang === 'te' ? 'బార్ నమోదు సంఖ్య' : 'Bar Enrolment No.'}:{' '}
                  {ADVOCATE_PROFILE.barNumber}
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white mt-1">
                  {pickText(ADVOCATE_PROFILE.fullTitle, lang)}
                </h2>
                <p className="text-sm text-[#334454] dark:text-slate-300 mt-1">
                  {pickText(ADVOCATE_PROFILE.courts, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={handlePrintProfile}
                className="no-print w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-xs font-semibold hover:bg-[#16283A] dark:hover:bg-[#e3be6d] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0 self-start"
              >
                <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'te'
                    ? '1-పేజీ ఛాంబర్ ప్రొఫైల్ ప్రింట్ / సేవ్'
                    : 'Print / Save 1-Page Chamber Profile'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#526475] dark:text-slate-400">
                    {lang === 'te' ? 'కార్యాలయం' : 'Chamber Office'}
                  </p>
                  <p className="font-medium text-[#0F1B26] dark:text-white">
                    {pickText(ADVOCATE_PROFILE.officeAddress, lang)}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#526475] dark:text-slate-400">
                    {lang === 'te' ? 'ఫోన్ & వాట్సాప్' : 'Phone & WhatsApp'}
                  </p>
                  <a
                    href={ADVOCATE_PROFILE.phoneHref}
                    className="font-mono-tabular font-medium text-[#0F1B26] dark:text-white hover:underline"
                  >
                    +91 {ADVOCATE_PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                <div className="min-w-0">
                  <p className="text-xs text-[#526475] dark:text-slate-400">
                    {lang === 'te' ? 'ఇమెయిల్' : 'Email'}
                  </p>
                  <a
                    href={`mailto:${ADVOCATE_PROFILE.email}`}
                    className="font-medium text-[#0F1B26] dark:text-white hover:underline break-all sm:break-normal"
                  >
                    {ADVOCATE_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Instagram className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-[#526475] dark:text-slate-400">
                    {lang === 'te' ? 'ఇన్‌స్టాగ్రామ్' : 'Instagram'}
                  </p>
                  <a
                    href={ADVOCATE_PROFILE.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F1B26] dark:text-[#D9B25F] hover:underline"
                  >
                    <span>{ADVOCATE_PROFILE.socialLinks.instagramHandle}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2E7EC] dark:border-[#23394F]">
              <p className="text-xs font-semibold text-[#526475] dark:text-slate-400 mb-2">
                {lang === 'te' ? 'ప్రధాన న్యాయ విభాగాలు' : 'Practice Focus'}
              </p>
              <p className="text-xs sm:text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
                {PRACTICE_AREAS.map((a) => pickText(a.title, lang)).join(' · ')}
              </p>
            </div>
          </div>

          <p className="text-xs text-[#526475] dark:text-slate-400 pt-3 border-t border-[#E2E7EC] dark:border-[#23394F]">
            {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
          </p>
        </div>
      </div>
    </div>
  );
};
