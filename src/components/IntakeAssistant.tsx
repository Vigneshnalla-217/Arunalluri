import React, { useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckSquare,
  Download,
  FileText,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, PRACTICE_AREAS, UI_COPY } from '../data/advocateData';
import { pickText, sanitizeInput } from '../utils/sanitize';

function generateIntakeBriefRefId(): string {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `AA-TSHC-2026-${randomCode}`;
}

type UrgencyLevel = 'immediate' | 'soon' | 'general';
type DocReadiness = 'ready' | 'partial' | 'need-list';

function inferAreaFromText(input: string): string {
  const lower = input.toLowerCase();
  if (/(fir|bail|arrest|police|pocso|pmla|ed|quash|crime|criminal|41a|35 bnss)/.test(lower)) {
    return 'criminal';
  }
  if (/(writ|226|mandamus|government|municipal|ghmc|collector|revenue|tahsildar|order)/.test(lower)) {
    return 'constitutional-writ';
  }
  if (/(divorce|marriage|custody|maintenance|alimony|family|spouse|wife|husband)/.test(lower)) {
    return 'family';
  }
  if (/(accident|mact|vehicle|motor|insurance|injury|macma)/.test(lower)) {
    return 'motor-accident';
  }
  if (/(arbitration|company|nclt|commercial|contract|invoice|partner|business)/.test(lower)) {
    return 'commercial-arbitration';
  }
  if (/(election|nomination|returning officer|constituency|sarpanch|mla|mp)/.test(lower)) {
    return 'election';
  }
  return 'civil';
}

export const IntakeAssistant: React.FC = () => {
  const { lang, openBookingWithMatter } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [situationText, setSituationText] = useState('');
  const [selectedAreaId, setSelectedAreaId] = useState<string>('criminal');
  const [urgency, setUrgency] = useState<UrgencyLevel>('soon');
  const [docReadiness, setDocReadiness] = useState<DocReadiness>('partial');
  const [validationError, setValidationError] = useState('');
  const [showBriefPreview, setShowBriefPreview] = useState(false);
  const [isPrintingBrief, setIsPrintingBrief] = useState(false);
  const [briefRefId] = useState<string>(() => generateIntakeBriefRefId());

  const generatedDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    []
  );

  const quickSituations = [
    {
      id: 'bail',
      areaId: 'criminal',
      urgency: 'immediate' as UrgencyLevel,
      label: {
        en: 'FIR / Police notice / Anticipatory bail',
        te: 'ఎఫ్‌ఐఆర్ / పోలీసు నోటీసు / ముందస్తు బెయిల్',
      },
    },
    {
      id: 'writ',
      areaId: 'constitutional-writ',
      urgency: 'soon' as UrgencyLevel,
      label: {
        en: 'Challenging a government or revenue order',
        te: 'ప్రభుత్వ లేదా రెవెన్యూ ఉత్తర్వును సవాలు చేయడం',
      },
    },
    {
      id: 'property',
      areaId: 'civil',
      urgency: 'general' as UrgencyLevel,
      label: {
        en: 'Property, land acquisition, or civil suit',
        te: 'ఆస్తి, భూసేకరణ లేదా సివిల్ దావా',
      },
    },
    {
      id: 'family',
      areaId: 'family',
      urgency: 'general' as UrgencyLevel,
      label: {
        en: 'Divorce or Family Court matter',
        te: 'విడాకులు లేదా ఫ్యామిలీ కోర్టు విషయం',
      },
    },
    {
      id: 'accident',
      areaId: 'motor-accident',
      urgency: 'soon' as UrgencyLevel,
      label: {
        en: 'Motor accident claim / Insurance appeal',
        te: 'మోటారు ప్రమాద క్లెయిమ్ / బీమా అప్పీల్',
      },
    },
    {
      id: 'commercial',
      areaId: 'commercial-arbitration',
      urgency: 'general' as UrgencyLevel,
      label: {
        en: 'Commercial contract, NCLT, or arbitration',
        te: 'వాణిజ్య ఒప్పందం, NCLT లేదా ఆర్బిట్రేషన్',
      },
    },
  ];

  const selectedArea =
    PRACTICE_AREAS.find((a) => a.id === selectedAreaId) ?? PRACTICE_AREAS[0];

  const handleQuestion1Next = () => {
    const clean = sanitizeInput(situationText, 400);
    if (clean) {
      setSelectedAreaId(inferAreaFromText(clean));
    }
    setValidationError('');
    setStep(2);
  };

  const handleQuickSelect = (item: (typeof quickSituations)[number]) => {
    setSituationText(pickText(item.label, lang));
    setSelectedAreaId(item.areaId);
    setUrgency(item.urgency);
    setValidationError('');
    setStep(2);
  };

  const handleReset = () => {
    setStep(1);
    setSituationText('');
    setSelectedAreaId('criminal');
    setUrgency('soon');
    setDocReadiness('partial');
    setValidationError('');
    setShowBriefPreview(false);
  };

  const handleBookFromIntake = () => {
    openBookingWithMatter({
      matterType: selectedArea.id,
      description: sanitizeInput(situationText, 400),
      urgency,
    });
  };

  const urgencyLabel =
    urgency === 'immediate'
      ? lang === 'te'
        ? 'తక్షణ అత్యవసరం (48 గంటల్లోపు)'
        : 'Immediate (Within 48 hours)'
      : urgency === 'soon'
        ? lang === 'te'
          ? 'త్వరలో (2–4 వారాల్లో గడువు)'
          : 'Soon (Notice or deadline within 2–4 weeks)'
        : lang === 'te'
          ? 'సాధారణ సంప్రదింపు'
          : 'Planning ahead (General consultation)';

  const readinessLabel =
    docReadiness === 'ready'
      ? lang === 'te'
        ? 'ప్రధాన పత్రాల కాపీలు సిద్ధంగా ఉన్నాయి'
        : 'Copies of notices/orders are ready'
      : docReadiness === 'partial'
        ? lang === 'te'
          ? 'కొన్ని పత్రాలు ఉన్నాయి, మరికొన్ని సేకరించాలి'
          : 'Have some papers; unsure what else is needed'
        : lang === 'te'
          ? 'ఏ పత్రాలు తెవాలో జాబితా కావాలి'
          : 'Need full guidance on what documents to gather';

  const cleanSummary = sanitizeInput(situationText, 400);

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
      `CONSULTATION GUIDE SUMMARY — ${briefRefId}`,
      `Date: ${generatedDate}`,
      `Recommended Practice Area: ${pickText(selectedArea.title, lang)}`,
      `Primary Court Forum: ${pickText(selectedArea.courtForum, lang)}`,
      `Urgency: ${urgencyLabel}`,
      `Document Readiness: ${readinessLabel}`,
      '',
      'Brief Matter Overview:',
      cleanSummary || 'Selected from Practice Area list',
      '',
      'Documents to Keep Ready:',
      ...selectedArea.documentsToBring.map((d, i) => `  ${i + 1}. ${pickText(d, lang)}`),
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
    link.download = `${briefRefId}-help-guide.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-8">
      <div className="print-hide-when-brief flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E6E1D6] dark:border-[#243A57]">
        <div>
          <p className="text-xs font-medium text-[#7A5E2E] dark:text-[#B5945B]">
            {lang === 'te'
              ? '3-ప్రశ్నల మార్గదర్శి · సాధారణ సమాచారం మాత్రమే'
              : '3-Question Guide · General Information Only'}
          </p>
          <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1E36] dark:text-white mt-1">
            {lang === 'te' ? 'సరైన సహాయం కనుగొనండి' : 'Find the Right Help'}
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={ADVOCATE_PROFILE.phoneHref}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#6B1D1D] hover:bg-[#6E2439] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{pickText(UI_COPY.utility.urgentShortcut, lang)}</span>
          </a>

          {step > 1 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-medium text-[#334155] dark:text-slate-200 hover:bg-[#F9F7F2] dark:hover:bg-[#0F1E36] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'మళ్లీ ప్రారంభించండి' : 'Start Over'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 3-Question Progress */}
      <div className="print-hide-when-brief grid grid-cols-2 sm:grid-cols-4 gap-2 py-5 text-xs font-medium">
        {[
          { num: 1, label: lang === 'te' ? 'Q1. విషయం' : 'Q1. Legal Issue' },
          { num: 2, label: lang === 'te' ? 'Q2. అత్యవసరం' : 'Q2. Urgency' },
          { num: 3, label: lang === 'te' ? 'Q3. పత్రాలు' : 'Q3. Documents' },
          { num: 4, label: lang === 'te' ? 'సూచించిన మార్గం' : 'Your Guide' },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            disabled={item.num > step}
            onClick={() => item.num < step && setStep(item.num as 1 | 2 | 3 | 4)}
            className={`text-left py-2 border-b-2 transition-colors truncate ${
              step === item.num
                ? 'border-[#B5945B] text-[#0F1E36] dark:text-white font-semibold'
                : step > item.num
                  ? 'border-[#0F1E36]/30 dark:border-slate-500 text-[#334155] dark:text-slate-300 cursor-pointer'
                  : 'border-[#E6E1D6] dark:border-[#243A57] text-slate-400 cursor-not-allowed'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Question 1: Legal Situation */}
      {step === 1 && (
        <div className="space-y-5 pt-2">
          <div>
            <p className="text-sm font-semibold text-[#0F1E36] dark:text-white mb-2">
              {lang === 'te'
                ? 'ప్రశ్న 1: మీ న్యాయ విషయం ఏ వర్గానికి చెందుతుంది?'
                : 'Question 1 of 3: Which best describes your situation?'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
              {quickSituations.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleQuickSelect(item)}
                  className="text-left px-3.5 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] hover:border-[#B5945B] text-sm text-[#0F1E36] dark:text-slate-100 transition-colors cursor-pointer"
                >
                  {pickText(item.label, lang)}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="intake-area-select"
                className="block text-xs font-semibold text-[#334155] dark:text-slate-300"
              >
                {lang === 'te'
                  ? 'లేదా నేరుగా న్యాయ విభాగాన్ని ఎంచుకోండి:'
                  : 'Or choose a specific practice area directly:'}
              </label>
              <select
                id="intake-area-select"
                value={selectedAreaId}
                onChange={(e) => setSelectedAreaId(e.target.value)}
                className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-white dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              >
                {PRACTICE_AREAS.map((area) => (
                  <option key={area.id} value={area.id}>
                    {area.indexLabel}. {pickText(area.title, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label
                htmlFor="intake-situation"
                className="block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1.5"
              >
                {lang === 'te'
                  ? 'ఐచ్ఛిక చిన్న గమనిక (రహస్య వివరాలు వ్రాయవద్దు):'
                  : 'Optional brief note (avoid confidential IDs here):'}
              </label>
              <textarea
                id="intake-situation"
                rows={2}
                maxLength={400}
                value={situationText}
                onChange={(e) => {
                  setSituationText(e.target.value);
                  if (validationError) setValidationError('');
                }}
                placeholder={
                  lang === 'te'
                    ? 'ఉదా: పోలీసు నోటీసు అందింది, లేదా రెవెన్యూ ఉత్తర్వుపై హైకోర్టులో పిటిషన్ వేయాలి...'
                    : 'Optional: e.g., Received a notice last week and need procedural guidance...'
                }
                className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-white dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none"
              />
            </div>

            {validationError && (
              <p className="mt-2 text-xs text-[#6B1D1D] dark:text-rose-300 font-medium">
                {validationError}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleQuestion1Next}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#E5C16E] transition-colors cursor-pointer"
            >
              <span>{lang === 'te' ? 'తదుపరి ప్రశ్న' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Question 2: Urgency */}
      {step === 2 && (
        <div className="space-y-5 pt-2">
          <p className="text-sm font-semibold text-[#0F1E36] dark:text-white">
            {lang === 'te'
              ? 'ప్రశ్న 2 / 3: మీ విషయంలో కాలపరిమితి ఎంత అత్యవసరం?'
              : 'Question 2 of 3: How time-sensitive is this matter?'}
          </p>
          <div className="space-y-2.5">
            {[
              {
                id: 'immediate' as UrgencyLevel,
                title: {
                  en: 'Urgent (Within 48 hours — arrest apprehension, notice, or immediate court stay)',
                  te: 'అత్యవసరం (48 గంటల్లోపు — అరెస్టు భయం, పోలీసు నోటీసు లేదా అత్యవసర స్టే)',
                },
              },
              {
                id: 'soon' as UrgencyLevel,
                title: {
                  en: 'Soon (Notice received or hearing / limitation window in 2–4 weeks)',
                  te: 'త్వరలో (నోటీసు అందింది లేదా 2–4 వారాల్లో విచారణ/గడువు ఉంది)',
                },
              },
              {
                id: 'general' as UrgencyLevel,
                title: {
                  en: 'Planning ahead (Initial consultation & document review)',
                  te: 'ముందస్తు ప్రణాళిక (ప్రాథమిక సంప్రదింపు మరియు పత్రాల పరిశీలన)',
                },
              },
            ].map((item) => {
              const selected = urgency === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setUrgency(item.id)}
                  className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                    selected
                      ? item.id === 'immediate'
                        ? 'border-[#6B1D1D] bg-[#6B1D1D]/10 text-[#0F1E36] dark:text-white'
                        : 'border-[#B5945B] bg-[#0F1E36] text-white dark:bg-[#B5945B] dark:text-[#0F1E36]'
                      : 'border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] text-[#0F1E36] dark:text-slate-100'
                  }`}
                >
                  <p className="text-sm font-medium">{pickText(item.title, lang)}</p>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="text-sm font-medium text-[#334155] dark:text-slate-300 hover:underline cursor-pointer"
            >
              {lang === 'te' ? 'వెనుకకు' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#E5C16E] cursor-pointer"
            >
              <span>{lang === 'te' ? 'తదుపరి ప్రశ్న' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Question 3: Document Readiness */}
      {step === 3 && (
        <div className="space-y-5 pt-2">
          <p className="text-sm font-semibold text-[#0F1E36] dark:text-white">
            {lang === 'te'
              ? 'ప్రశ్న 3 / 3: మీ వద్ద సంబంధిత పత్రాలు సిద్ధంగా ఉన్నాయా?'
              : 'Question 3 of 3: Are your notices, orders, or key papers ready?'}
          </p>
          <div className="space-y-2.5">
            {[
              {
                id: 'ready' as DocReadiness,
                title: {
                  en: 'Yes — I have copies of the FIR, notice, impugned order, or title deeds',
                  te: 'అవును — ఎఫ్‌ఐఆర్, నోటీసు, ఉత్తర్వు లేదా ఆస్తి పత్రాల కాపీలు సిద్ధంగా ఉన్నాయి',
                },
              },
              {
                id: 'partial' as DocReadiness,
                title: {
                  en: 'Partially — I have a few documents and want to verify what else to carry',
                  te: 'పాక్షికంగా — కొన్ని పత్రాలు ఉన్నాయి, ఇంకా ఏమి తెవాలో చూడాలి',
                },
              },
              {
                id: 'need-list' as DocReadiness,
                title: {
                  en: 'Not yet — show me the exact checklist before I book a chamber visit',
                  te: 'ఇంకా లేదు — సంప్రదింపునకు ముందు పూర్తి పత్రాల జాబితా చూడాలి',
                },
              },
            ].map((item) => {
              const selected = docReadiness === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDocReadiness(item.id)}
                  className={`w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#B5945B] bg-[#0F1E36] text-white dark:bg-[#B5945B] dark:text-[#0F1E36]'
                      : 'border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] text-[#0F1E36] dark:text-slate-100'
                  }`}
                >
                  <p className="text-sm font-medium">{pickText(item.title, lang)}</p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-[44px] sm:min-h-0 text-sm font-medium text-[#334155] dark:text-slate-300 hover:underline cursor-pointer"
            >
              {lang === 'te' ? 'వెనుకకు' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#E5C16E] cursor-pointer"
            >
              <span>{lang === 'te' ? 'సూచనలు చూడండి' : 'Show My Guide'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Result: Recommended Area, Checklist & Next Steps */}
      {step === 4 && (
        <div className="space-y-5 pt-2">
          <div className="print-hide-when-brief space-y-5">
            {urgency === 'immediate' && (
              <div className="p-4 rounded-md bg-[#6B1D1D] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-xs sm:text-sm">
                    <p className="font-semibold">
                      {lang === 'te'
                        ? 'అత్యవసర విచారణ: ఫోన్ ద్వారా నేరుగా సంప్రదించండి'
                        : 'Time-Sensitive Matter: Direct Phone Contact Recommended'}
                    </p>
                    <p className="opacity-90 mt-0.5">
                      {lang === 'te'
                        ? 'అరెస్టు భయం లేదా సమన్ల గడువు ఉన్నప్పుడు వెంటనే కాల్ చేయండి.'
                        : 'For arrest apprehension, police notices, or urgent stay petitions, call chambers directly.'}
                    </p>
                  </div>
                </div>
                <a
                  href={ADVOCATE_PROFILE.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-white text-[#6B1D1D] text-xs font-bold whitespace-nowrap shrink-0"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{ADVOCATE_PROFILE.phoneDisplay}</span>
                </a>
              </div>
            )}

            <div className="p-5 rounded-md bg-[#F9F7F2] dark:bg-[#0F1E36] border border-[#E6E1D6] dark:border-[#243A57] space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6E1D6] dark:border-[#243A57] pb-3">
                <div>
                  <p className="text-xs text-[#4A5568] dark:text-slate-400">
                    {pickText(UI_COPY.labels.courtForumLabel, lang)}
                  </p>
                  <h4 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white">
                    {pickText(selectedArea.title, lang)}
                  </h4>
                </div>
                <p className="text-xs text-[#334155] dark:text-slate-300">
                  {pickText(selectedArea.courtForum, lang)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57]">
                  <span className="text-[#4A5568] dark:text-slate-400">
                    {lang === 'te' ? 'అత్యవసర స్థాయి' : 'Time Sensitivity'}:
                  </span>{' '}
                  <span className="font-semibold text-[#0F1E36] dark:text-white">{urgencyLabel}</span>
                </div>
                <div className="p-3 rounded bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57]">
                  <span className="text-[#4A5568] dark:text-slate-400">
                    {lang === 'te' ? 'పత్రాల సిద్ధత' : 'Documents'}:
                  </span>{' '}
                  <span className="font-semibold text-[#0F1E36] dark:text-white">{readinessLabel}</span>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#0F1E36] dark:text-white mb-2.5">
                  {pickText(UI_COPY.labels.documentsHeading, lang)}
                </p>
                <ul className="space-y-2">
                  {selectedArea.documentsToBring.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#334155] dark:text-slate-200"
                    >
                      <CheckSquare
                        className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pickText(doc, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedArea.confidentialityNotice && (
                <p className="text-xs text-[#334155] dark:text-slate-300 pt-2 border-t border-[#E6E1D6] dark:border-[#243A57]">
                  {pickText(selectedArea.confidentialityNotice, lang)}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[#4A5568] dark:text-slate-400">
                {pickText(UI_COPY.labels.generalInfoNote, lang)}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleDownloadBriefText}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-xs font-semibold text-[#0F1E36] dark:text-white hover:bg-[#F9F7F2] dark:hover:bg-[#0F1E36] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? 'సారాంశం (.txt)' : 'Download (.txt)'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrintBrief}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-[#0F1E36] dark:border-[#B5945B] text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:bg-[#0F1E36] hover:text-white dark:hover:bg-[#B5945B] dark:hover:text-[#0F1E36] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'te' ? 'ప్రింట్ చేయండి' : 'Print Brief'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleBookFromIntake}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#E5C16E] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0"
                >
                  <span>{pickText(UI_COPY.labels.bookThisMatter, lang)}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {showBriefPreview && (
            <div
              className={`${
                isPrintingBrief ? 'consultation-brief-sheet' : 'print-hide-when-brief'
              } rounded-lg border border-[#B5945B]/60 bg-[#F9F7F2] dark:bg-[#0F1E36] p-6 space-y-4`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E6E1D6] dark:border-[#243A57] pb-4">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
                    REF ID: {briefRefId} · {generatedDate}
                  </p>
                  <h4 className="font-serif-display text-xl font-semibold text-[#0F1E36] dark:text-white mt-1">
                    {lang === 'te' ? 'సంప్రదింపు సిద్ధత సారాంశం' : 'Consultation Preparation Summary'}
                  </h4>
                  <p className="text-xs text-[#334155] dark:text-slate-300 mt-0.5">
                    {pickText(selectedArea.title, lang)} · {pickText(selectedArea.courtForum, lang)}
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadBriefText}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E6E1D6] dark:border-[#243A57] bg-white dark:bg-[#11213A] text-xs font-semibold text-[#0F1E36] dark:text-white cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'te' ? 'డౌన్‌లోడ్ (.txt)' : 'Download (.txt)'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBriefPreview(false)}
                    className="px-3 py-1.5 rounded text-xs font-medium text-[#4A5568] dark:text-slate-400 hover:underline cursor-pointer"
                  >
                    {lang === 'te' ? 'దాచండి' : 'Hide'}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] space-y-2">
                  <p className="font-semibold text-[#0F1E36] dark:text-white">
                    {lang === 'te' ? 'విషయ వివరాలు & ప్రాధాన్యత' : 'Matter Overview & Readiness'}
                  </p>
                  <p className="text-xs text-[#334155] dark:text-slate-300">
                    <span className="font-semibold">{lang === 'te' ? 'అత్యవసర స్థాయి:' : 'Urgency:'}</span>{' '}
                    {urgencyLabel}
                  </p>
                  <p className="text-xs text-[#334155] dark:text-slate-300">
                    <span className="font-semibold">{lang === 'te' ? 'పత్రాల స్థితి:' : 'Documents:'}</span>{' '}
                    {readinessLabel}
                  </p>
                  {cleanSummary && (
                    <p className="text-xs text-[#334155] dark:text-slate-300 leading-relaxed pt-1">
                      {cleanSummary}
                    </p>
                  )}
                </div>

                <div className="p-4 rounded bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] space-y-2">
                  <p className="font-semibold text-[#0F1E36] dark:text-white">
                    {pickText(UI_COPY.labels.documentsHeading, lang)}
                  </p>
                  <ul className="space-y-1 text-xs text-[#334155] dark:text-slate-300">
                    {selectedArea.documentsToBring.map((doc, idx) => (
                      <li key={idx}>□ {pickText(doc, lang)}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6E1D6] dark:border-[#243A57] text-xs text-[#334155] dark:text-slate-300 space-y-1">
                <p className="font-semibold text-[#0F1E36] dark:text-white">
                  {pickText(ADVOCATE_PROFILE.fullTitle, lang)} · {ADVOCATE_PROFILE.barNumber}
                </p>
                <p>
                  {pickText(ADVOCATE_PROFILE.officeAddress, lang)} · +91 {ADVOCATE_PROFILE.phoneDisplay} ·{' '}
                  {ADVOCATE_PROFILE.email}
                </p>
                <p className="text-[#4A5568] dark:text-slate-400 pt-1">
                  {pickText(ADVOCATE_PROFILE.bciDisclaimer, lang)}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
