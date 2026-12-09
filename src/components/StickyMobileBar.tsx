import React from 'react';
import { Calendar, MessageCircle, Phone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, UI_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const StickyMobileBar: React.FC = () => {
  const { lang, navigate } = useApp();

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F1B26] border-t border-[#D9B25F]/40 px-2 py-1.5"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={ADVOCATE_PROFILE.phoneHref}
          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded bg-[#16283A] text-white text-xs font-semibold hover:bg-[#1e354c] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#D9B25F]" aria-hidden="true" />
          <span>{pickText(UI_COPY.stickyBar.call, lang)}</span>
        </a>

        <a
          href={ADVOCATE_PROFILE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded bg-[#16283A] text-white text-xs font-semibold hover:bg-[#1e354c] transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#D9B25F]" aria-hidden="true" />
          <span>{pickText(UI_COPY.stickyBar.whatsapp, lang)}</span>
        </a>

        <button
          type="button"
          onClick={() => navigate('/contact')}
          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded bg-[#D9B25F] text-[#0F1B26] text-xs font-bold hover:bg-[#e3be6d] transition-colors cursor-pointer"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>{pickText(UI_COPY.stickyBar.book, lang)}</span>
        </button>
      </div>
    </div>
  );
};
