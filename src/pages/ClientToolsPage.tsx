import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Scale,
} from 'lucide-react';
import { BookingStatusLookup } from '../components/BookingStatusLookup';
import { CaseTimelines } from '../components/CaseTimelines';
import { ChecklistBuilder } from '../components/ChecklistBuilder';
import { IntakeAssistant } from '../components/IntakeAssistant';
import { useApp } from '../context/AppContext';
import {
  ADVOCATE_PROFILE,
  CLIENT_TEMPLATES,
  HIGH_COURT_CASE_TYPES,
  UI_COPY,
} from '../data/advocateData';
import { useAutoReveal } from '../hooks/useAutoReveal';
import { pickText, sanitizeInput } from '../utils/sanitize';

type ToolTab = 'guide' | 'checklist' | 'timelines' | 'templates' | 'status';

const CASE_PREFIX_MAP: Record<string, string> = {
  WP: 'W.P.',
  CRLP: 'Crl.P.',
  CRP: 'C.R.P.',
  AS: 'A.S.',
  SA: 'S.A.',
  CMA: 'C.M.A.',
  CC: 'C.C.',
};

export const ClientToolsPage: React.FC = () => {
  const { lang } = useApp();
  const [activeTab, setActiveTab] = useState<ToolTab>(() => {
    if (typeof window !== 'undefined') {
      const h = window.location.hash.replace('#', '');
      if (h === 'checklist' || h === 'timelines' || h === 'templates' || h === 'status') {
        return h;
      }
    }
    return 'guide';
  });

  useEffect(() => {
    const syncHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h === 'guide' || h === 'checklist' || h === 'timelines' || h === 'templates' || h === 'status') {
        setActiveTab(h);
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  // High Court Case Status & Cause List Quick-Launcher State
  const [hcCaseType, setHcCaseType] = useState<string>(HIGH_COURT_CASE_TYPES[0].code);
  const [hcCaseNumber, setHcCaseNumber] = useState<string>('');
  const [hcCaseYear, setHcCaseYear] = useState<string>('2026');
  const [copiedCitation, setCopiedCitation] = useState<boolean>(false);

  // Templates State
  const [previewTemplateId, setPreviewTemplateId] = useState<string | null>(null);

  const sanitizedCaseNum = sanitizeInput(hcCaseNumber, 16).replace(/[^a-zA-Z0-9/-]/g, '');
  const sanitizedCaseYear = sanitizeInput(hcCaseYear, 4).replace(/[^0-9]/g, '');
  const formattedPrefix = CASE_PREFIX_MAP[hcCaseType] ?? hcCaseType;
  const formattedCitation = `${formattedPrefix} No. ${sanitizedCaseNum || '____'} of ${sanitizedCaseYear || '2026'} — High Court for the State of Telangana`;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(formattedCitation);
      setCopiedCitation(true);
      setTimeout(() => setCopiedCitation(false), 2000);
    } catch {
      setCopiedCitation(false);
    }
  };

  const handleDownloadTemplate = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const tabs: { id: ToolTab; label: string }[] = [
    {
      id: 'guide',
      label: lang === 'te' ? 'సరైన సహాయం కనుగొనండి' : 'Matter Categorization Guide',
    },
    {
      id: 'checklist',
      label: lang === 'te' ? 'పత్రాల జాబితాలు' : 'Document Checklists',
    },
    {
      id: 'timelines',
      label: lang === 'te' ? 'కోర్టు దశలు' : 'Case Timelines',
    },
    {
      id: 'templates',
      label: lang === 'te' ? 'నమూనా రూపురేఖలు' : 'Sample Outlines',
    },
    {
      id: 'status',
      label: lang === 'te' ? 'బుకింగ్ స్థితి తనిఖీ' : 'Booking Status Lookup',
    },
  ];

  const revealRef = useAutoReveal(`${activeTab}-${lang}`);

  return (
    <div ref={revealRef} className="bg-white dark:bg-[#0B1526] py-10 sm:py-16 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <header className="space-y-2 border-b border-[#B5945B]/40 pb-6">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-[0.12em] text-[#7A5E2E] dark:text-[#B5945B]">
            {pickText(UI_COPY.labels.generalInfoNote, lang)}
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
            {pickText(UI_COPY.nav.helpTools, lang)}
          </h1>
          <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 max-w-3xl">
            {lang === 'te'
              ? 'సరైన విభాగాన్ని కనుగొనే 3-ప్రశ్నల మార్గదర్శి, పత్రాల జాబితాలు, కోర్టు దశలు, హైకోర్టు కేసు రిఫరెన్స్ మరియు బుకింగ్ స్థితి తనిఖీ.'
              : 'Matter categorization wizard, printable document checklists, Telangana High Court citation formatter, monospace procedural timelines, and consultation booking lookup.'}
          </p>
        </header>

        {/* High Court Case Reference & eCourts Helper Card */}
        <section
          aria-labelledby="hc-case-helper-title"
          className="print-hide-when-checklist print-hide-when-brief bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-4 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider font-medium text-[#7A5E2E] dark:text-[#B5945B]">
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'te'
                    ? 'తెలంగాణ హైకోర్టు కేసు స్థితి & కాజ్ లిస్ట్ లాంచర్'
                    : 'Telangana High Court Citation & Portal Launcher'}
                </span>
              </div>
              <h2
                id="hc-case-helper-title"
                className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white"
              >
                {lang === 'te'
                  ? 'హైకోర్టు కేసు రిఫరెన్స్ & ఇ-కోర్ట్స్ సహాయకుడు'
                  : 'High Court Case Reference & eCourts Helper'}
              </h2>
              <p className="text-xs sm:text-sm text-[#334155] dark:text-slate-400">
                {lang === 'te'
                  ? 'కేసు రకం, నంబర్ మరియు సంవత్సరం నమోదు చేసి అధికారిక సైటేషన్‌ను కాపీ చేయండి లేదా tshc.gov.in లో తనిఖీ చేయండి.'
                  : 'Format your High Court case citation for quick lookup and open the official Telangana High Court portal in a new tab.'}
              </p>
            </div>

            <a
              href="https://tshc.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-[#F9F7F2] dark:text-[#0B1526] text-xs font-semibold hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors whitespace-normal sm:whitespace-nowrap shrink-0 text-center"
            >
              <span>{lang === 'te' ? 'tshc.gov.in తెరవండి' : 'Open tshc.gov.in'}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5">
              <label
                htmlFor="hc-case-type"
                className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
              >
                {lang === 'te' ? 'కేసు రకం (Case Type)' : 'Case Type'}
              </label>
              <select
                id="hc-case-type"
                value={hcCaseType}
                onChange={(e) => setHcCaseType(e.target.value)}
                className="w-full rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 bg-[#F9F7F2] dark:bg-[#0B1526] px-3 py-2.5 text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              >
                {HIGH_COURT_CASE_TYPES.map((item) => (
                  <option key={item.code} value={item.code}>
                    {pickText(item.label, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="hc-case-number"
                className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
              >
                {lang === 'te' ? 'కేసు నంబర్ (Case Number)' : 'Case Number'}
              </label>
              <input
                id="hc-case-number"
                type="text"
                inputMode="numeric"
                maxLength={16}
                value={hcCaseNumber}
                onChange={(e) => setHcCaseNumber(e.target.value)}
                placeholder={lang === 'te' ? 'ఉదా: 1245' : 'e.g. 1245'}
                className="w-full rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 bg-[#F9F7F2] dark:bg-[#0B1526] px-3 py-2.5 text-sm font-mono-tabular text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="hc-case-year"
                className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
              >
                {lang === 'te' ? 'సంవత్సరం (Year)' : 'Year'}
              </label>
              <input
                id="hc-case-year"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={hcCaseYear}
                onChange={(e) => setHcCaseYear(e.target.value)}
                placeholder="2026"
                className="w-full rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 bg-[#F9F7F2] dark:bg-[#0B1526] px-3 py-2.5 text-sm font-mono-tabular text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none"
              />
            </div>
          </div>

          <div className="p-4 rounded-md bg-[#F1EFEA] dark:bg-[#0B1526] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#334155] dark:text-slate-400">
                {lang === 'te' ? 'ఫార్మాట్ చేసిన కేసు రిఫరెన్స్' : 'Formatted Citation String'}
              </p>
              <p className="font-mono-tabular text-sm sm:text-base font-semibold text-[#0F1E36] dark:text-white mt-0.5 break-words">
                {formattedCitation}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyCitation}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 bg-white dark:bg-[#11213A] text-xs font-semibold text-[#0F1E36] dark:text-white hover:border-[#B5945B] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap shrink-0"
            >
              {copiedCitation ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  <span>{lang === 'te' ? 'కాపీ అయింది' : 'Copied Citation'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'te' ? 'సైటేషన్ కాపీ' : 'Copy Citation'}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Functional Tab Bar */}
        <div
          id={activeTab}
          role="tablist"
          aria-label="Help Tools Navigation"
          className="print-hide-when-checklist print-hide-when-brief flex flex-wrap gap-2 p-1.5 bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 rounded-lg"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-normal sm:whitespace-nowrap sm:shrink-0 cursor-pointer text-center ${
                  active
                    ? 'bg-[#0F1E36] dark:bg-[#B5945B] text-[#F9F7F2] dark:text-[#0B1526]'
                    : 'text-[#334155] dark:text-slate-300 hover:bg-[#F1EFEA] dark:hover:bg-[#0B1526]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 1. 3-Question Guide */}
        {activeTab === 'guide' && <IntakeAssistant />}

        {/* 2. Interactive Document Checklists */}
        {activeTab === 'checklist' && <ChecklistBuilder />}

        {/* 3. Educational Court Stage Timelines */}
        {activeTab === 'timelines' && <CaseTimelines />}

        {/* 4. Downloadable Sample Outlines */}
        {activeTab === 'templates' && (
          <section className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CLIENT_TEMPLATES.map((tpl) => {
                const isPreviewing = previewTemplateId === tpl.id;
                return (
                  <article
                    key={tpl.id}
                    className="bg-white dark:bg-[#11213A] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 rounded-lg p-4 sm:p-6 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider text-[#7A5E2E] dark:text-[#B5945B] font-semibold">
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        <span>{lang === 'te' ? 'నమూనా రూపురేఖ' : 'Sample Educational Outline'}</span>
                      </div>
                      <h2 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                        {pickText(tpl.title, lang)}
                      </h2>
                      <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                        {pickText(tpl.description, lang)}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20">
                      <button
                        type="button"
                        onClick={() => handleDownloadTemplate(tpl.filename, tpl.content)}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-[#F9F7F2] dark:text-[#0B1526] text-xs font-semibold cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'te' ? 'డౌన్‌లోడ్ (.txt)' : 'Download (.txt)'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPreviewTemplateId(isPreviewing ? null : tpl.id)}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-4 py-2 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-xs font-semibold text-[#0F1E36] dark:text-white cursor-pointer"
                      >
                        {isPreviewing
                          ? lang === 'te'
                            ? 'ప్రివ్యూ మూసివేయండి'
                            : 'Hide Preview'
                          : lang === 'te'
                            ? 'ప్రివ్యూ చూడండి'
                            : 'Preview Text'}
                      </button>
                    </div>

                    {isPreviewing && (
                      <pre className="mt-3 max-w-full p-3 sm:p-4 rounded bg-[#F1EFEA] dark:bg-[#0B1526] border border-[#0F1E36]/12 dark:border-[#B5945B]/20 text-xs font-mono-tabular text-[#0F1E36] dark:text-slate-200 whitespace-pre-wrap break-words overflow-x-auto">
                        {tpl.content}
                      </pre>
                    )}
                  </article>
                );
              })}
            </div>
            <p className="text-xs text-[#334155] dark:text-slate-400">
              {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
            </p>
          </section>
        )}

        {/* 5. Booking Status Check */}
        {activeTab === 'status' && <BookingStatusLookup />}
      </div>
    </div>
  );
};
