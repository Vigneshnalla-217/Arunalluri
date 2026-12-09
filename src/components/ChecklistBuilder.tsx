import React, { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowRight, Check, Copy, Download, FileText, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

function generateBriefReferenceId(): string {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `AA-TSHC-2026-${randomCode}`;
}

export const ChecklistBuilder: React.FC = () => {
  const { lang, openBookingWithMatter } = useApp();
  const [selectedAreaId, setSelectedAreaId] = useState<string>(PRACTICE_AREAS[0].id);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [showBriefPreview, setShowBriefPreview] = useState(false);
  const [isPrintingBrief, setIsPrintingBrief] = useState(false);
  const [briefRefId] = useState<string>(() => generateBriefReferenceId());

  const selectedArea =
    PRACTICE_AREAS.find((a) => a.id === selectedAreaId) ?? PRACTICE_AREAS[0];

  const { readyDocs, pendingDocs } = useMemo(() => {
    const ready: string[] = [];
    const pending: string[] = [];
    selectedArea.documentsToBring.forEach((doc, idx) => {
      const key = `${selectedArea.id}-${idx}`;
      const label = pickText(doc, lang);
      if (checkedDocs[key]) {
        ready.push(label);
      } else {
        pending.push(label);
      }
    });
    return { readyDocs: ready, pendingDocs: pending };
  }, [selectedArea, checkedDocs, lang]);

  const generatedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    []
  );

  const handleToggle = (key: string) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopy = async () => {
    const lines = [
      `${pickText(ADVOCATE_PROFILE.fullTitle, lang)} (${ADVOCATE_PROFILE.barNumber})`,
      `${pickText(selectedArea.title, lang)} — ${pickText(UI_COPY.labels.documentsHeading, lang)}`,
      '',
      ...selectedArea.documentsToBring.map((d, i) => `${i + 1}. ${pickText(d, lang)}`),
      '',
      pickText(UI_COPY.labels.generalInfoNote, lang),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrint = () => {
    document.body.classList.add('print-checklist-only');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-checklist-only');
    }, 300);
  };

  const handlePrintBrief = () => {
    flushSync(() => {
      setShowBriefPreview(true);
      setIsPrintingBrief(true);
    });
    document.body.classList.add('print-brief-only');
    window.print();
    setTimeout(() => {
      document.body.classList.remove('print-brief-only');
      setIsPrintingBrief(false);
    }, 400);
  };

  const handleDownloadBriefText = () => {
    const content = [
      `CONSULTATION BRIEF SUMMARY — ${briefRefId}`,
      `Date: ${generatedDate}`,
      `Practice Area: ${pickText(selectedArea.title, lang)}`,
      `Primary Court Forum: ${pickText(selectedArea.courtForum, lang)}`,
      '',
      `Documents Ready (${readyDocs.length}):`,
      ...(readyDocs.length > 0 ? readyDocs.map((d, i) => `  [x] ${i + 1}. ${d}`) : ['  None marked ready yet']),
      '',
      `Documents Remaining to Arrange (${pendingDocs.length}):`,
      ...(pendingDocs.length > 0 ? pendingDocs.map((d, i) => `  [ ] ${i + 1}. ${d}`) : ['  All listed documents marked ready']),
      '',
      'CHAMBER CONTACT DETAILS',
      `${pickText(ADVOCATE_PROFILE.fullTitle, lang)} · Bar Enrolment No: ${ADVOCATE_PROFILE.barNumber}`,
      `Office: ${pickText(ADVOCATE_PROFILE.officeAddress, lang)}`,
      `Phone / WhatsApp: +91 ${ADVOCATE_PROFILE.phoneDisplay} · Email: ${ADVOCATE_PROFILE.email}`,
      '',
      pickText(ADVOCATE_PROFILE.bciDisclaimer, lang),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${briefRefId}-consultation-brief.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="print-surface bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-4 sm:p-8 space-y-6">
      <div className="print-hide-when-brief flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E2E7EC] dark:border-[#23394F] pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
            {lang === 'te' ? 'సంప్రదింపుకు ముందు సిద్ధత' : 'Before Your Consultation'}
          </p>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white">
            {lang === 'te'
              ? 'అవసరమైన పత్రాల జాబితా రూపకర్త'
              : 'Interactive Document Checklist Builder'}
          </h2>
          <p className="text-sm text-[#334454] dark:text-slate-300">
            {lang === 'te'
              ? 'మీ న్యాయ విభాగాన్ని ఎంచుకుని, తీసుకురావాల్సిన పత్రాల జాబితాను కాపీ లేదా ప్రింట్ చేయండి.'
              : 'Select a practice area to generate a tailored document checklist to carry to chambers.'}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#CBD4DC] dark:border-slate-600 text-xs font-semibold text-[#0F1B26] dark:text-white hover:bg-[#F3F5F6] dark:hover:bg-[#0F1B26] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>{lang === 'te' ? 'కాపీ అయింది' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'జాబితా కాపీ' : 'Copy Checklist'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadBriefText}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#CBD4DC] dark:border-slate-600 text-xs font-semibold text-[#0F1B26] dark:text-white hover:bg-[#F3F5F6] dark:hover:bg-[#0F1B26] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'te' ? 'డౌన్‌లోడ్ (.txt)' : 'Download (.txt)'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] text-xs font-semibold hover:bg-[#16283A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'te' ? 'ప్రింట్ చేయండి' : 'Print Checklist'}</span>
          </button>
        </div>
      </div>

      {/* Practice Area Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select Practice Area for Checklist"
        className="no-print print-hide-when-brief flex flex-wrap gap-2"
      >
        {PRACTICE_AREAS.map((area) => {
          const active = area.id === selectedAreaId;
          return (
            <button
              key={area.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedAreaId(area.id)}
              className={`min-h-[40px] sm:min-h-0 px-3 sm:px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-left sm:text-center shrink-0 ${
                active
                  ? 'bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] border-[#0F1B26] dark:border-[#D9B25F]'
                  : 'bg-[#F3F5F6] dark:bg-[#0F1B26] text-[#334454] dark:text-slate-300 border-[#E2E7EC] dark:border-[#2A435B] hover:border-[#D9B25F]'
              }`}
            >
              {area.indexLabel}. {pickText(area.title, lang)}
            </button>
          );
        })}
      </div>

      {/* Tailored Checklist Output */}
      <div className="print-hide-when-brief space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-serif-display text-xl font-semibold text-[#0F1B26] dark:text-white">
            {pickText(selectedArea.title, lang)}
          </h3>
          <span className="text-xs text-[#526475] dark:text-slate-400">
            {pickText(selectedArea.courtForum, lang)}
          </span>
        </div>

        <ul className="space-y-2.5">
          {selectedArea.documentsToBring.map((doc, idx) => {
            const key = `${selectedArea.id}-${idx}`;
            const checked = Boolean(checkedDocs[key]);
            return (
              <li key={key}>
                <label className="flex items-start gap-3 p-3.5 rounded-md bg-[#F3F5F6] dark:bg-[#0F1B26] border border-[#E2E7EC] dark:border-[#2A435B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleToggle(key)}
                    className="mt-1 h-4 w-4 rounded border-[#CBD4DC] text-[#0F1B26] focus:ring-[#D9B25F]"
                  />
                  <span
                    className={`text-sm leading-relaxed ${
                      checked
                        ? 'line-through text-slate-400'
                        : 'text-[#0F1B26] dark:text-slate-200'
                    }`}
                  >
                    {pickText(doc, lang)}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="no-print pt-4 border-t border-[#E2E7EC] dark:border-[#23394F] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-[#526475] dark:text-slate-400">
            {pickText(UI_COPY.labels.generalInfoNote, lang)}
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handlePrintBrief}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md border border-[#0F1B26] dark:border-[#D9B25F] text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:bg-[#0F1B26] hover:text-white dark:hover:bg-[#D9B25F] dark:hover:text-[#0F1B26] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'te'
                  ? 'సంప్రదింపు బ్రీఫ్ డౌన్‌లోడ్ / ప్రింట్'
                  : 'Download / Print Consultation Brief'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openBookingWithMatter({ matterType: selectedArea.id })}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer whitespace-normal sm:whitespace-nowrap shrink-0"
            >
              <span>{pickText(UI_COPY.labels.bookThisMatter, lang)}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Printable Consultation Brief Summary Sheet */}
      {showBriefPreview && (
        <div
          className={`${
            isPrintingBrief ? 'consultation-brief-sheet' : 'print-hide-when-brief'
          } rounded-lg border border-[#D9B25F]/60 bg-[#F3F5F6] dark:bg-[#0F1B26] p-6 space-y-5`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#CBD4DC] dark:border-[#23394F] pb-4">
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-[#8A6518] dark:text-[#D9B25F]">
                REF ID: {briefRefId} · {generatedDate}
              </p>
              <h4 className="font-serif-display text-xl font-semibold text-[#0F1B26] dark:text-white mt-1">
                {lang === 'te' ? 'సంప్రదింపు సిద్ధత సారాంశం' : 'Consultation Brief Summary'}
              </h4>
              <p className="text-xs text-[#334454] dark:text-slate-300 mt-0.5">
                {pickText(selectedArea.title, lang)} · {pickText(selectedArea.courtForum, lang)}
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadBriefText}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#CBD4DC] dark:border-slate-600 bg-white dark:bg-[#16283A] text-xs font-semibold text-[#0F1B26] dark:text-white cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'te' ? 'బ్రీఫ్ (.txt)' : 'Download (.txt)'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowBriefPreview(false)}
                className="px-3 py-1.5 rounded text-xs font-medium text-[#526475] dark:text-slate-400 hover:underline cursor-pointer"
              >
                {lang === 'te' ? 'దాచండి' : 'Hide'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] space-y-2">
              <p className="font-semibold text-[#0F1B26] dark:text-white">
                {lang === 'te'
                  ? `సిద్ధంగా ఉన్న పత్రాలు (${readyDocs.length})`
                  : `Documents Ready (${readyDocs.length})`}
              </p>
              {readyDocs.length === 0 ? (
                <p className="text-xs text-[#526475] dark:text-slate-400">
                  {lang === 'te' ? 'ఇంకా టిక్ చేసినవి లేవు.' : 'No items checked off yet.'}
                </p>
              ) : (
                <ul className="space-y-1 text-xs text-[#334454] dark:text-slate-300">
                  {readyDocs.map((doc, idx) => (
                    <li key={idx}>✓ {doc}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="p-4 rounded bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] space-y-2">
              <p className="font-semibold text-[#0F1B26] dark:text-white">
                {lang === 'te'
                  ? `తీసుకురావాల్సిన మిగిలిన పత్రాలు (${pendingDocs.length})`
                  : `Documents Remaining to Bring (${pendingDocs.length})`}
              </p>
              {pendingDocs.length === 0 ? (
                <p className="text-xs text-emerald-700 dark:text-emerald-400">
                  {lang === 'te' ? 'అన్ని పత్రాలు సిద్ధంగా ఉన్నాయి.' : 'All listed documents checked ready.'}
                </p>
              ) : (
                <ul className="space-y-1 text-xs text-[#334454] dark:text-slate-300">
                  {pendingDocs.map((doc, idx) => (
                    <li key={idx}>□ {doc}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-[#CBD4DC] dark:border-[#23394F] text-xs text-[#334454] dark:text-slate-300 space-y-1">
            <p className="font-semibold text-[#0F1B26] dark:text-white">
              {pickText(ADVOCATE_PROFILE.fullTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
            </p>
            <p>
              {pickText(ADVOCATE_PROFILE.officeAddress, lang)} · +91 {ADVOCATE_PROFILE.phoneDisplay} ·{' '}
              {ADVOCATE_PROFILE.email}
            </p>
            <p className="text-[#526475] dark:text-slate-400 pt-1">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
