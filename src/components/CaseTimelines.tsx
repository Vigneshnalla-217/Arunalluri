import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { CASE_TIMELINES } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const CaseTimelines: React.FC = () => {
  const { lang } = useApp();
  const [activeTrackId, setActiveTrackId] = useState<'writ' | 'trial'>('writ');
  const shouldReduceMotion = useReducedMotion();

  const activeTrack =
    CASE_TIMELINES.tracks.find((t) => t.id === activeTrackId) ?? CASE_TIMELINES.tracks[0];

  return (
    <div className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E2E7EC] dark:border-[#23394F] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
            {lang === 'te' ? 'విద్యాపరమైన ప్రక్రియ వివరణ' : 'General Procedural Awareness'}
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white">
            {pickText(CASE_TIMELINES.heading, lang)}
          </h2>
          <p className="text-sm text-[#334454] dark:text-slate-300">
            {pickText(activeTrack.summary, lang)}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Procedural Timeline Track"
          className="grid grid-cols-1 sm:inline-flex w-full sm:w-auto gap-1 p-1 rounded-md bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#2A435B] self-start lg:self-auto"
        >
          {CASE_TIMELINES.tracks.map((track) => {
            const active = track.id === activeTrackId;
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTrackId(track.id as 'writ' | 'trial')}
                className={`min-h-[40px] sm:min-h-0 px-3.5 py-2 rounded text-xs font-semibold transition-colors whitespace-normal sm:whitespace-nowrap text-left sm:text-center shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26]'
                    : 'text-[#334454] dark:text-slate-300 hover:text-[#0F1B26] dark:hover:text-white'
                }`}
              >
                {pickText(track.tabLabel, lang)}
              </button>
            );
          })}
        </div>
      </div>

      <motion.ol
        key={activeTrack.id}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {activeTrack.stages.map((item) => (
          <li
            key={item.stage}
            className="p-5 rounded-md bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#2A435B] space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-xs font-semibold text-[#8A6518] dark:text-[#D9B25F]">
                {lang === 'te' ? `దశ ${item.stage}` : `Stage ${item.stage}`}
              </span>
              <span className="h-px w-10 bg-[#D9B25F]/60" aria-hidden="true" />
            </div>
            <h3 className="font-serif-display text-lg font-semibold text-[#0F1B26] dark:text-white leading-snug">
              {pickText(item.title, lang)}
            </h3>
            <p className="text-xs sm:text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
              {pickText(item.detail, lang)}
            </p>
          </li>
        ))}
      </motion.ol>

      <p className="text-xs text-[#526475] dark:text-slate-400 pt-2 border-t border-[#E2E7EC] dark:border-[#23394F]">
        {pickText(CASE_TIMELINES.disclaimer, lang)}
      </p>
    </div>
  );
};
