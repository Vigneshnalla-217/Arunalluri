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
    <div className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-4 sm:p-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium uppercase tracking-wider text-[#7A5E2E] dark:text-[#B5945B]">
            {lang === 'te' ? 'విద్యాపరమైన ప్రక్రియ వివరణ' : 'General Procedural Awareness'}
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white">
            {pickText(CASE_TIMELINES.heading, lang)}
          </h2>
          <p className="text-sm text-[#334155] dark:text-slate-300">
            {pickText(activeTrack.summary, lang)}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Procedural Timeline Track"
          className="grid grid-cols-1 sm:inline-flex w-full sm:w-auto gap-1 p-1 rounded-md bg-[#F1EFEA] dark:bg-[#0B1526] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 self-start lg:self-auto"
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
                    ? 'bg-[#0F1E36] dark:bg-[#B5945B] text-[#F9F7F2] dark:text-[#0B1526]'
                    : 'text-[#334155] dark:text-slate-300 hover:text-[#0F1E36] dark:hover:text-white'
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
            className="p-5 rounded-md bg-[#F9F7F2] dark:bg-[#0B1526] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                {lang === 'te' ? `దశ ${item.stage}` : `STAGE ${item.stage}`}
              </span>
              <span className="h-px w-10 bg-[#B5945B]/60" aria-hidden="true" />
            </div>
            <h3 className="font-serif-display text-lg font-semibold text-[#0F1E36] dark:text-white leading-snug">
              {pickText(item.title, lang)}
            </h3>
            <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {pickText(item.detail, lang)}
            </p>
          </li>
        ))}
      </motion.ol>

      <p className="text-xs text-[#334155] dark:text-slate-400 pt-2 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
        {pickText(CASE_TIMELINES.disclaimer, lang)}
      </p>
    </div>
  );
};
