import React, { useEffect, useState } from 'react';
import { Scale } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, BCI_MODAL_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

const SESSION_KEY = 'arun_advocate_bci_ack_v1';

export const BciDisclaimerModal: React.FC = () => {
  const { lang, toggleLang, navigate } = useApp();
  const [visible, setVisible] = useState(false);

  const handleAcknowledge = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, 'true');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  const handleViewLegalNotice = () => {
    handleAcknowledge();
    navigate('/legal-notice');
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0F1E36]/80 backdrop-blur-md overflow-y-auto"
    >
      <div className="w-full max-w-xl bg-[#F9F7F2] dark:bg-[#11213A] border border-[#B5945B]/65 rounded-lg shadow-2xl p-5 sm:p-8 space-y-5 my-auto max-h-[90dvh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#0F1E36]/12 dark:border-[#B5945B]/25 pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-md bg-[#0F1E36] border border-[#B5945B]/60 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 text-[#B5945B]" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-mono-tabular text-[#7A5E2E] dark:text-[#B5945B] font-semibold">
                {pickText(ADVOCATE_PROFILE.fullTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
              </p>
              <h2
                id="bci-modal-title"
                className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0F1E36] dark:text-white mt-0.5"
              >
                {pickText(BCI_MODAL_COPY.title, lang)}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleLang}
            className="px-2.5 py-1 rounded border border-[#0F1E36]/15 dark:border-[#B5945B]/25 bg-white dark:bg-[#0B1526] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:bg-[#F1EFEA] dark:hover:bg-[#162B4A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>
        </div>

        <div className="space-y-3 text-sm text-[#334155] dark:text-slate-200 leading-relaxed">
          {BCI_MODAL_COPY.points.map((point, idx) => (
            <p key={idx}>{pickText(point, lang)}</p>
          ))}
        </div>

        <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/25">
          <div className="space-y-1">
            <p className="text-xs text-[#334155] dark:text-slate-300">
              {pickText(ADVOCATE_PROFILE.primaryCourtShort, lang)}
            </p>
            <button
              type="button"
              onClick={handleViewLegalNotice}
              className="text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B] hover:underline cursor-pointer"
            >
              {lang === 'te' ? 'పూర్తి చట్టపరమైన నోటీసు (/legal-notice)' : 'View permanent Legal Notice'}
            </button>
          </div>
          <button
            type="button"
            autoFocus
            onClick={handleAcknowledge}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-6 py-3 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-[#F9F7F2] dark:text-[#0B1526] border border-[#B5945B]/60 text-sm font-semibold hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0"
          >
            {lang === 'te' ? 'అంగీకరించి ఛాంబర్‌లోకి ప్రవేశించండి' : 'Acknowledge & Enter Chambers'}
          </button>
        </div>
      </div>
    </div>
  );
};
