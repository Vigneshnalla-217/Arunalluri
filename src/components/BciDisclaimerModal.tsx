import React, { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, BCI_MODAL_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

const SESSION_KEY = 'arun_advocate_bci_ack_v1';

export const BciDisclaimerModal: React.FC = () => {
  const { lang, toggleLang } = useApp();
  const [visible, setVisible] = useState(false);

  const handleAcknowledge = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  useEffect(() => {
    try {
      const acknowledged = window.sessionStorage.getItem(SESSION_KEY);
      if (!acknowledged) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleAcknowledge();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bci-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0F1B26]/75 backdrop-blur-md overflow-y-auto"
    >
      <div className="w-full max-w-xl bg-white/95 dark:bg-[#16283A]/95 backdrop-blur-xl border border-[#D9B25F]/70 rounded-lg shadow-2xl p-4 sm:p-8 space-y-5 my-auto max-h-[90dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E7EC] dark:border-[#23394F] pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md bg-[#0F1B26] border border-[#D9B25F]/60 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 text-[#D9B25F]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-mono-tabular text-[#8A6518] dark:text-[#D9B25F] font-semibold">
                {pickText(ADVOCATE_PROFILE.fullTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
              </p>
              <h2
                id="bci-modal-title"
                className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0F1B26] dark:text-white mt-0.5"
              >
                {pickText(BCI_MODAL_COPY.title, lang)}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="px-2.5 py-1 rounded border border-[#CBD4DC] dark:border-slate-600 text-xs font-semibold text-[#0F1B26] dark:text-[#F4E4BC] hover:bg-[#F3F5F6] dark:hover:bg-[#0F1B26] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>
        </div>

        <div className="space-y-3 text-sm text-[#334454] dark:text-slate-200 leading-relaxed">
          {BCI_MODAL_COPY.points.map((point, idx) => (
            <p key={idx}>{pickText(point, lang)}</p>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E2E7EC] dark:border-[#23394F]">
          <p className="text-xs text-[#526475] dark:text-slate-400">
            {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)}
          </p>
          <button
            type="button"
            autoFocus
            onClick={handleAcknowledge}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-6 py-3 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-[#D9B25F] dark:text-[#0F1B26] border border-[#D9B25F] text-sm font-semibold hover:bg-[#16283A] dark:hover:bg-[#e3be6d] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0"
          >
            {pickText(BCI_MODAL_COPY.acknowledgeButton, lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
