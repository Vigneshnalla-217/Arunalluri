import React from 'react';
import { Calendar, Phone, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, UI_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const StickyMobileBar: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#0B1526]/95 backdrop-blur-md border-t border-[#0F1E36]/15 dark:border-[#B5945B]/35 px-2.5 py-1.5"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={ADVOCATE_PROFILE.phoneHref}
          className="flex items-center justify-center gap-1.5 min-h-[40px] rounded-md bg-[#F8F8F6] dark:bg-[#11213A] text-[#0F1E36] dark:text-[#F4F1EA] text-xs font-semibold hover:bg-[#F1EFEA] dark:hover:bg-[#162B4A] transition-colors border border-[#0F1E36]/15 dark:border-[#B5945B]/25"
        >
          <Phone className="w-3.5 h-3.5 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
          <span>{pickText(UI_COPY.stickyBar.call, lang)}</span>
        </a>

        <button
          type="button"
          onClick={() => navigate('/contact#check-status')}
          className="flex items-center justify-center gap-1.5 min-h-[40px] rounded-md bg-[#F8F8F6] dark:bg-[#11213A] text-[#0F1E36] dark:text-[#F4F1EA] text-xs font-semibold hover:bg-[#F1EFEA] dark:hover:bg-[#162B4A] transition-colors border border-[#0F1E36]/15 dark:border-[#B5945B]/25 cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
          <span>{lang === 'te' ? 'స్థితి తనిఖీ' : 'Check Status'}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('/contact#booking-form')}
          className="flex items-center justify-center gap-1.5 min-h-[40px] rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0B1526] text-xs font-bold hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{lang === 'te' ? 'షెడ్యూల్' : 'Schedule'}</span>
        </button>
      </div>
    </div>
  );
};
