import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  CheckSquare,
  Copy,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { SITE_EMAIL_DOMAIN } from '../config/site';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, CONSULTATION_MODES, PRACTICE_AREAS } from '../data/advocateData';
import { isValidIndianPhone, pickText, sanitizeInput, sanitizePhone } from '../utils/sanitize';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  description?: string;
  consent?: string;
}

function getNextBusinessDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().slice(0, 10);
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

function toUtcIcsTimestamp(dateIso: string, istHour: number, istMinute: number): string {
  const [y, m, day] = dateIso.split('-').map(Number);
  // Convert Asia/Kolkata (UTC+05:30) wall time into UTC Date cleanly
  const utcMs = Date.UTC(y, (m || 1) - 1, day || 1, istHour, istMinute) - 330 * 60 * 1000;
  const d = new Date(utcMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
    d.getUTCHours()
  )}${pad(d.getUTCMinutes())}00Z`;
}

export const BookingForm: React.FC = () => {
  const { lang, bookingPrefill, setBookingPrefill } = useApp();

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const defaultDateIso = useMemo(() => getNextBusinessDateIso(), []);

  const [step, setStep] = useState<1 | 2>(1);
  const [matterType, setMatterType] = useState('criminal');
  const [consultationMode, setConsultationMode] = useState('chamber');
  const [preferredDate, setPreferredDate] = useState(defaultDateIso);
  const [preferredTime, setPreferredTime] = useState('evening');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [reminderOptIn, setReminderOptIn] = useState(true);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const inFlightRef = useRef(false);

  const [submittedSummary, setSubmittedSummary] = useState<{
    referenceCode: string;
    name: string;
    phone: string;
    email?: string;
    matterId: string;
    matterLabel: string;
    modeLabel: string;
    preferredDate: string;
    preferredTimeId: string;
    preferredTimeLabel: string;
    description: string;
  } | null>(null);

  useEffect(() => {
    if (bookingPrefill) {
      if (bookingPrefill.matterType) {
        setMatterType(bookingPrefill.matterType);
      }
      if (bookingPrefill.description) {
        setDescription(bookingPrefill.description);
      }
      setStep(1);
      setBookingPrefill(null);
    }
  }, [bookingPrefill, setBookingPrefill]);

  const timeSlots = [
    {
      id: 'morning',
      startHour: 9,
      startMinute: 30,
      endHour: 10,
      endMinute: 15,
      label: { en: 'Morning · 9:00 AM – 10:15 AM (Before Court)', te: 'ఉదయం · 9:00 – 10:15 (కోర్టుకు ముందు)' },
    },
    {
      id: 'afternoon',
      startHour: 13,
      startMinute: 30,
      endHour: 14,
      endMinute: 15,
      label: { en: 'Afternoon · 1:30 PM – 2:30 PM (Recess Call)', te: 'మధ్యాహ్నం · 1:30 – 2:30 (విరామ సమయం)' },
    },
    {
      id: 'evening',
      startHour: 17,
      startMinute: 30,
      endHour: 18,
      endMinute: 15,
      label: { en: 'Evening · 5:30 PM – 8:00 PM (Saroor Nagar Chambers)', te: 'సాయంత్రం · 5:30 – 8:00 (సరూర్‌నగర్ ఛాంబర్)' },
    },
  ];

  const handleCopyReference = async () => {
    if (!submittedSummary?.referenceCode) return;
    const code = submittedSummary.referenceCode;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.setAttribute('readonly', 'true');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedRef(true);
    window.setTimeout(() => setCopiedRef(false), 2500);
  };

  const handleDownloadCalendarInvite = () => {
    if (!submittedSummary) return;
    const slot =
      timeSlots.find((s) => s.id === submittedSummary.preferredTimeId) ?? timeSlots[2];
    const dateIso = submittedSummary.preferredDate || defaultDateIso;
    const dtStart = toUtcIcsTimestamp(dateIso, slot.startHour, slot.startMinute);
    const dtEnd = toUtcIcsTimestamp(dateIso, slot.endHour, slot.endMinute);
    const nowStamp = `${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;

    const summary = `Consultation Request (${submittedSummary.referenceCode}) - Advocate Arun Alluri`;
    const location = pickText(ADVOCATE_PROFILE.officeAddress, 'en');
    const desc = [
      `Reference ID: ${submittedSummary.referenceCode}`,
      `Matter: ${submittedSummary.matterLabel}`,
      `Mode: ${submittedSummary.modeLabel}`,
      `Requested Window: ${submittedSummary.preferredTimeLabel}`,
      `Chambers Phone / WhatsApp: +91 ${ADVOCATE_PROFILE.phoneDisplay}`,
      `Note: Appointment is subject to confirmation by chambers.`,
    ].join('\n');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Arun Alluri Advocate//Consultation Request//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${submittedSummary.referenceCode}@${SITE_EMAIL_DOMAIN}`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `LOCATION:${escapeIcsText(location)}`,
      `DESCRIPTION:${escapeIcsText(desc)}`,
      'STATUS:TENTATIVE',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${submittedSummary.referenceCode}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || isSubmitting) return;
    setSubmitError(null);

    const cleanName = sanitizeInput(name, 80);
    const cleanPhone = sanitizePhone(phone);
    const cleanEmail = sanitizeInput(email, 120);
    const cleanDesc = sanitizeInput(description, 600);

    const nextErrors: FormErrors = {};
    if (cleanName.length < 2) {
      nextErrors.name =
        lang === 'te' ? 'దయచేసి మీ పూర్తి పేరును వ్రాయండి.' : 'Please enter your full name.';
    }
    if (!isValidIndianPhone(cleanPhone)) {
      nextErrors.phone =
        lang === 'te'
          ? 'దయచేసి చెల్లుబాటు అయ్యే 10 అంకెల మొబైల్ నంబర్ వ్రాయండి.'
          : 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      nextErrors.email =
        lang === 'te' ? 'దయచేసి సరైన ఇమెయిల్ చిరునామా వ్రాయండి.' : 'Please enter a valid email address.';
    }
    if (cleanDesc.length < 10) {
      nextErrors.description =
        lang === 'te'
          ? 'దయచేసి మీ విషయాన్ని కనీసం 10 అక్షరాలలో క్లుప్తంగా వివరించండి.'
          : 'Please provide a brief factual summary (at least 10 characters).';
    }
    if (!consentAccepted) {
      nextErrors.consent =
        lang === 'te'
          ? 'దయచేసి గోప్యతా మరియు సంప్రదింపు నిబంధనను అంగీకరించండి.'
          : 'Please accept the privacy and non-confidentiality notice.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalidId = nextErrors.name
        ? 'booking-name'
        : nextErrors.phone
          ? 'booking-phone'
          : nextErrors.email
            ? 'booking-email'
            : nextErrors.description
              ? 'booking-description'
              : 'booking-consent';
      window.setTimeout(() => {
        document.getElementById(firstInvalidId)?.focus();
      }, 20);
      return;
    }

    setErrors({});

    const matchedArea = PRACTICE_AREAS.find((a) => a.id === matterType);
    const matterLabel = matchedArea
      ? pickText(matchedArea.title, lang)
      : lang === 'te'
        ? 'ఇతర న్యాయ విషయం'
        : 'Other Legal Matter';
    const modeObj = CONSULTATION_MODES.find((m) => m.id === consultationMode) ?? CONSULTATION_MODES[0];
    const timeObj = timeSlots.find((t) => t.id === preferredTime) ?? timeSlots[2];
    const validDate = preferredDate && preferredDate >= todayIso ? preferredDate : defaultDateIso;
    const combinedWindowLabel = `${validDate} · ${pickText(timeObj.label, lang)}`;

    inFlightRef.current = true;
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail || undefined,
          matterId: matterType,
          matterLabel,
          modeId: modeObj.id,
          modeLabel: pickText(modeObj.label, lang),
          preferredTimeId: timeObj.id,
          preferredTimeLabel: combinedWindowLabel,
          description: cleanDesc,
          reminderOptIn,
          consentAccepted,
        }),
      });

      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
      };

      if (res.status === 429) {
        throw new Error(
          lang === 'te'
            ? 'ఈ పరికరం నుండి చాలా సంప్రదింపు అభ్యర్థనలు వచ్చాయి. దయచేసి ఒక నిమిషం ఆగి మళ్లీ ప్రయత్నించండి లేదా +91 8790274174 కు కాల్ చేయండి.'
            : 'Too many consultation requests from this device right now. Please wait a minute and try again, or call +91 8790274174.'
        );
      }

      if (!res.ok || !payload.ok || !payload.referenceCode) {
        throw new Error(
          payload.error ||
            'Unable to save consultation request right now. Please try again or call +91 8790274174.'
        );
      }

      setCopiedRef(false);
      setSubmittedSummary({
        referenceCode: payload.referenceCode,
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail || undefined,
        matterId: matterType,
        matterLabel,
        modeLabel: pickText(modeObj.label, lang),
        preferredDate: validDate,
        preferredTimeId: timeObj.id,
        preferredTimeLabel: combinedWindowLabel,
        description: cleanDesc,
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Failed to submit consultation request. Please call +91 8790274174 directly.'
      );
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (submittedSummary) {
    const matchedArea = PRACTICE_AREAS.find((a) => a.id === submittedSummary.matterId);
    const whatsappMessage = encodeURIComponent(
      `Consultation Request (${submittedSummary.referenceCode}) — ${submittedSummary.name} (${submittedSummary.phone})\nMatter: ${submittedSummary.matterLabel}\nMode: ${submittedSummary.modeLabel}\nRequested Slot: ${submittedSummary.preferredTimeLabel}\nSummary: ${submittedSummary.description}`
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white dark:bg-[#11213A] border border-[#B5945B] rounded-lg p-4 sm:p-8 space-y-6 shadow-sm"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0 flex-1 space-y-2">
            <h3 className="font-serif-display text-2xl font-semibold text-[#0F1E36] dark:text-white">
              {lang === 'te'
                ? 'సంప్రదింపు అభ్యర్థన నమోదు చేయబడింది'
                : 'Consultation Request Recorded'}
            </h3>
            <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
              {lang === 'te'
                ? 'మీ అభ్యర్థన ఛాంబర్ డెస్క్‌లో భద్రపరచబడింది. దిగువ రిఫరెన్స్ సంఖ్యను భద్రపరచండి; ఛాంబర్ నుండి నిర్ధారణ అందిన తర్వాత అపాయింట్‌మెంట్ ఖరారవుతుంది.'
                : 'Your enquiry is saved with chambers. Keep the Reference ID below to track status anytime. Appointments are confirmed upon review by chambers.'}
            </p>
          </div>
        </div>

        {/* Highlighted Reference Number Banner with Copy Button */}
        <div className="p-4 rounded-lg bg-[#0F1E36] text-white border border-[#B5945B]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#B5945B]">
              {lang === 'te' ? 'మీ రిఫరెన్స్ సంఖ్య' : 'Your Reference ID'}
            </p>
            <p className="font-mono-tabular text-lg sm:text-xl font-bold tracking-wide text-white mt-0.5 break-all">
              {submittedSummary.referenceCode}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyReference()}
            aria-label={
              copiedRef
                ? lang === 'te'
                  ? 'రిఫరెన్స్ సంఖ్య కాపీ చేయబడింది'
                  : 'Reference number copied'
                : lang === 'te'
                  ? 'రిఫరెన్స్ సంఖ్యను కాపీ చేయండి'
                  : 'Copy Reference Number'
            }
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#B5945B] text-[#0B1526] text-xs sm:text-sm font-bold hover:bg-[#C6A770] transition-colors cursor-pointer shrink-0"
          >
            {copiedRef ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'te' ? 'కాపీ చేయబడింది!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'te' ? 'రిఫరెన్స్ సంఖ్య కాపీ చేయండి' : 'Copy Reference Number'}</span>
              </>
            )}
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-md bg-[#F9F7F2] dark:bg-[#0F1E36] border border-[#E6E1D6] dark:border-[#243A57] text-sm">
          <div>
            <dt className="text-xs text-[#334155] dark:text-slate-300">
              {lang === 'te' ? 'పేరు & ఫోన్' : 'Name & Phone'}
            </dt>
            <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
              {submittedSummary.name} · <span className="font-mono-tabular">{submittedSummary.phone}</span>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#334155] dark:text-slate-300">
              {lang === 'te' ? 'న్యాయ విభాగం' : 'Matter Category'}
            </dt>
            <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
              {submittedSummary.matterLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#334155] dark:text-slate-300">
              {lang === 'te' ? 'సంప్రదింపు విధానం' : 'Consultation Mode'}
            </dt>
            <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
              {submittedSummary.modeLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#334155] dark:text-slate-300">
              {lang === 'te' ? 'తేదీ & సమయం' : 'Preferred Date & Window'}
            </dt>
            <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
              {submittedSummary.preferredTimeLabel}
            </dd>
          </div>
        </dl>

        {matchedArea && (
          <div className="p-4 rounded-md bg-[#F9F7F2] dark:bg-[#0F1E36] border border-[#E6E1D6] dark:border-[#243A57] space-y-2.5">
            <p className="text-xs font-semibold text-[#7A5E2E] dark:text-[#B5945B]">
              {lang === 'te'
                ? 'మీ సంప్రదింపునకు సిద్ధం చేసుకోవాల్సిన పత్రాలు'
                : 'Recommended Documents to Keep Ready'}
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#334155] dark:text-slate-200">
              {matchedArea.documentsToBring.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckSquare className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pickText(doc, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadCalendarInvite}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-[#0F1E36] dark:border-[#B5945B] text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:bg-[#0F1E36] hover:text-white dark:hover:bg-[#B5945B] dark:hover:text-[#0F1E36] transition-colors cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'te' ? 'క్యాలెండర్ ఆహ్వానం (.ics)' : 'Add to Calendar (.ics)'}</span>
          </button>

          <a
            href={`${ADVOCATE_PROFILE.whatsappHref}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#e3be6d] transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'te' ? 'వాట్సాప్ ద్వారా పంపండి' : 'Send Request on WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedSummary(null);
              setCopiedRef(false);
              setStep(1);
            }}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] text-sm font-medium text-[#334155] dark:text-slate-200 hover:bg-[#F9F7F2] dark:hover:bg-[#0F1E36] cursor-pointer"
          >
            {lang === 'te' ? 'కొత్త అభ్యర్థన' : 'Submit Another Request'}
          </button>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as Array<
    [keyof FormErrors, string]
  >;

  return (
    <form
      onSubmit={(e) => void handleSubmit(e)}
      noValidate
      aria-busy={isSubmitting}
      className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-4 sm:p-8 space-y-6 shadow-sm"
    >
      {/* 2-Step Progress Header */}
      <div className="grid grid-cols-2 gap-3 border-b border-[#E6E1D6] dark:border-[#243A57] pb-4 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setStep(1)}
          disabled={isSubmitting}
          className={`text-left pb-2 border-b-2 transition-colors cursor-pointer disabled:opacity-60 ${
            step === 1
              ? 'border-[#B5945B] text-[#0F1E36] dark:text-white'
              : 'border-transparent text-[#334155] dark:text-slate-300'
          }`}
        >
          {lang === 'te' ? '01. విభాగం, విధానం & సమయం' : '01. Matter, Mode & Time'}
        </button>
        <button
          type="button"
          onClick={() => setStep(2)}
          disabled={isSubmitting}
          className={`text-left pb-2 border-b-2 transition-colors cursor-pointer disabled:opacity-60 ${
            step === 2
              ? 'border-[#B5945B] text-[#0F1E36] dark:text-white'
              : 'border-transparent text-[#334155] dark:text-slate-300'
          }`}
        >
          {lang === 'te' ? '02. సంప్రదింపు వివరాలు & సారాంశం' : '02. Details & Submit'}
        </button>
      </div>

      {step === 1 ? (
        <div className="space-y-5">
          <div>
            <label
              htmlFor="booking-matter"
              className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
            >
              {lang === 'te' ? 'న్యాయ విభాగం' : 'Matter Category'}
            </label>
            <select
              id="booking-matter"
              value={matterType}
              onChange={(e) => setMatterType(e.target.value)}
              className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
            >
              {PRACTICE_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.indexLabel}. {pickText(area.title, lang)}
                </option>
              ))}
              <option value="other">{lang === 'te' ? 'ఇతర న్యాయ విషయం' : 'Other Legal Matter'}</option>
            </select>
          </div>

          <div>
            <p className="text-sm font-semibold text-[#0F1E36] dark:text-white mb-2">
              {lang === 'te' ? 'సంప్రదింపు విధానం' : 'Preferred Consultation Mode'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {CONSULTATION_MODES.map((mode) => {
                const active = consultationMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setConsultationMode(mode.id)}
                    className={`p-3 rounded-md border text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#B5945B] bg-[#0F1E36] text-white dark:bg-[#B5945B] dark:text-[#0F1E36]'
                        : 'border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] text-[#0F1E36] dark:text-slate-200 hover:border-[#B5945B]/60'
                    }`}
                  >
                    {pickText(mode.label, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-date"
                className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
              >
                {lang === 'te' ? 'కోరిన తేదీ' : 'Preferred Date'}
              </label>
              <input
                id="booking-date"
                type="date"
                min={todayIso}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm font-mono-tabular text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="booking-time"
                className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
              >
                {lang === 'te' ? 'అనుకూల సమయం' : 'Preferred Time Window'}
              </label>
              <select
                id="booking-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
              >
                {timeSlots.map((slot) => (
                  <option key={slot.id} value={slot.id}>
                    {pickText(slot.label, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E6E1D6] dark:border-[#243A57]">
            <p className="text-xs text-[#334155] dark:text-slate-300">
              {lang === 'te'
                ? 'ఛాంబర్ నుండి నిర్ధారణ అందిన తర్వాత అపాయింట్‌మెంట్ సమయం ఖరారు చేయబడుతుంది.'
                : 'Chamber slots are confirmed directly upon review of your request.'}
            </p>
            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#e3be6d] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0"
            >
              <span>{lang === 'te' ? 'తదుపరి: వివరాలు వ్రాయండి' : 'Continue to Step 2'}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {errorEntries.length > 0 && (
            <div
              role="alert"
              className="p-3.5 rounded-md bg-[#FDF6F7] dark:bg-[#2A1219] border border-[#6B1D1D]/50 dark:border-[#B5945B]/40 text-xs text-[#6B1D1D] dark:text-rose-200 space-y-1.5"
            >
              <div className="flex items-center gap-2 font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'te'
                    ? 'దయచేసి దిగువ వివరాలు సరిదిద్దండి:'
                    : 'Please correct the following details before submitting:'}
                </span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5">
                {errorEntries.map(([field, msg]) => (
                  <li key={field}>{msg}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="booking-name"
                className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
              >
                {lang === 'te' ? 'పూర్తి పేరు *' : 'Full Name *'}
              </label>
              <input
                id="booking-name"
                type="text"
                required
                maxLength={80}
                value={name}
                disabled={isSubmitting}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'booking-name-error' : undefined}
                placeholder={lang === 'te' ? 'మీ పేరు' : 'Enter your full name'}
                className={`w-full rounded-md border bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none ${
                  errors.name
                    ? 'border-[#6B1D1D] dark:border-rose-400'
                    : 'border-[#E6E1D6] dark:border-[#243A57]'
                }`}
              />
              {errors.name && (
                <p id="booking-name-error" className="mt-1.5 text-xs text-[#6B1D1D] dark:text-rose-300 font-medium">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
              >
                {lang === 'te' ? 'ఫోన్ / వాట్సాప్ నంబర్ *' : 'Phone / WhatsApp *'}
              </label>
              <input
                id="booking-phone"
                type="tel"
                required
                maxLength={20}
                value={phone}
                disabled={isSubmitting}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                placeholder="98XXXXXXXX"
                className={`w-full rounded-md border bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm font-mono-tabular text-[#0F1E36] dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none ${
                  errors.phone
                    ? 'border-[#6B1D1D] dark:border-rose-400'
                    : 'border-[#E6E1D6] dark:border-[#243A57]'
                }`}
              />
              {errors.phone && (
                <p id="booking-phone-error" className="mt-1.5 text-xs text-[#6B1D1D] dark:text-rose-300 font-medium">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-email"
              className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
            >
              {lang === 'te' ? 'ఇమెయిల్ (ఐచ్ఛికం)' : 'Email Address (Optional)'}
            </label>
            <input
              id="booking-email"
              type="email"
              maxLength={120}
              value={email}
              disabled={isSubmitting}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'booking-email-error' : undefined}
              placeholder="name@example.com"
              className={`w-full rounded-md border bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none ${
                errors.email
                  ? 'border-[#6B1D1D] dark:border-rose-400'
                  : 'border-[#E6E1D6] dark:border-[#243A57]'
              }`}
            />
            {errors.email && (
              <p id="booking-email-error" className="mt-1.5 text-xs text-[#6B1D1D] dark:text-rose-300 font-medium">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-description"
              className="block text-sm font-semibold text-[#0F1E36] dark:text-white mb-1.5"
            >
              {lang === 'te' ? 'వాస్తవ సారాంశం *' : 'Brief Factual Summary *'}
            </label>
            <textarea
              id="booking-description"
              rows={3}
              required
              maxLength={600}
              value={description}
              disabled={isSubmitting}
              onChange={(e) => {
                setDescription(e.target.value);
                if (errors.description) setErrors((prev) => ({ ...prev, description: undefined }));
              }}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={errors.description ? 'booking-description-error' : undefined}
              placeholder={
                lang === 'te'
                  ? 'కోర్టు లేదా పోలీస్ స్టేషన్ పేరు, నోటీసు తేదీ, మరియు క్లుప్త వివరాలు వ్రాయండి. దయచేసి రహస్య పత్రాలు పంచుకోవద్దు.'
                  : 'Briefly state the court/authority, date of notice/order, and core facts. Do not include confidential documents here.'
              }
              className={`w-full rounded-md border bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm text-[#0F1E36] dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:border-[#B5945B] focus:outline-none ${
                errors.description
                  ? 'border-[#6B1D1D] dark:border-rose-400'
                  : 'border-[#E6E1D6] dark:border-[#243A57]'
              }`}
            />
            {errors.description && (
              <p id="booking-description-error" className="mt-1.5 text-xs text-[#6B1D1D] dark:text-rose-300 font-medium">
                {errors.description}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="flex items-start gap-2.5">
              <input
                id="booking-reminder"
                type="checkbox"
                checked={reminderOptIn}
                disabled={isSubmitting}
                onChange={(e) => setReminderOptIn(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[#E6E1D6] text-[#0F1E36] focus:ring-[#B5945B]"
              />
              <label htmlFor="booking-reminder" className="text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                {lang === 'te'
                  ? 'అపాయింట్‌మెంట్ మరియు విచారణ తేదీ రిమైండర్‌లను స్వీకరించడానికి అంగీకరిస్తున్నాను.'
                  : 'Opt in to appointment & hearing date reminders via SMS / WhatsApp.'}
              </label>
            </div>

            <div className="flex items-start gap-2.5">
              <input
                id="booking-consent"
                type="checkbox"
                checked={consentAccepted}
                disabled={isSubmitting}
                onChange={(e) => {
                  setConsentAccepted(e.target.checked);
                  if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                }}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'booking-consent-error' : undefined}
                className="mt-1 h-4 w-4 rounded border-[#E6E1D6] text-[#0F1E36] focus:ring-[#B5945B]"
              />
              <label htmlFor="booking-consent" className="text-xs sm:text-sm text-[#334155] dark:text-slate-300">
                {lang === 'te'
                  ? 'ఈ ఫారమ్ సమర్పించడం వల్ల న్యాయవాది-క్లయింట్ సంబంధం ఏర్పడదని మరియు రహస్య పత్రాలను ఇక్కడ పంచుకోకూడదని నేను అర్థం చేసుకున్నాను. *'
                  : 'I understand submitting this request does not establish an advocate-client relationship, and I have not attached confidential documents. *'}
              </label>
            </div>
            {errors.consent && (
              <p id="booking-consent-error" className="text-xs text-[#6B1D1D] dark:text-rose-300 font-medium">
                {errors.consent}
              </p>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              className="p-3 rounded-md bg-[#FDF6F7] dark:bg-[#2A1219] border border-[#6B1D1D]/40 dark:border-[#B5945B]/30 text-xs text-[#6B1D1D] dark:text-rose-200 flex items-start gap-2"
            >
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="pt-3 border-t border-[#E6E1D6] dark:border-[#243A57] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              disabled={isSubmitting}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-medium text-[#334155] dark:text-slate-300 hover:underline cursor-pointer disabled:opacity-50"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'దశ 1 కు వెళ్లండి' : 'Back to Step 1'}</span>
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#e3be6d] transition-colors cursor-pointer whitespace-normal sm:whitespace-nowrap text-center shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />}
              <span>
                {isSubmitting
                  ? lang === 'te'
                    ? 'నమోదు అవుతోంది...'
                    : 'Submitting...'
                  : lang === 'te'
                    ? 'సంప్రదింపు అభ్యర్థన పంపండి'
                    : 'Submit Consultation Request'}
              </span>
            </button>
          </div>
        </div>
      )}
    </form>
  );
};
