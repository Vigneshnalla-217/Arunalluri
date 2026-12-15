import React, { useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isValidIndianPhone, sanitizeInput, sanitizePhone } from '../utils/sanitize';

interface ConsultationStatusResult {
  referenceCode: string;
  matterLabel: string;
  modeLabel: string;
  preferredTimeLabel: string;
  status: 'new' | 'reviewed' | 'scheduled' | 'closed';
  createdAt: string;
  updatedAt: string;
}

const STATUS_BADGE: Record<
  ConsultationStatusResult['status'],
  { en: string; te: string; classes: string }
> = {
  new: {
    en: 'Received · Pending Review',
    te: 'నమోదు అయింది · సమీక్షలో ఉంది',
    classes: 'bg-[#F9F7F2] text-[#0F1E36] border-[#0F1E36]/25 dark:bg-[#11213A] dark:text-[#F9F7F2] dark:border-[#B5945B]/45',
  },
  reviewed: {
    en: 'Reviewed by Chambers',
    te: 'ఛాంబర్ ద్వారా సమీక్షించబడింది',
    classes: 'bg-[#F9F7F2] text-[#7A5E2E] border-[#B5945B] dark:bg-[#142744] dark:text-[#B5945B] dark:border-[#B5945B]',
  },
  scheduled: {
    en: 'Consultation Scheduled',
    te: 'సంప్రదింపు సమయం ఖరారైంది',
    classes: 'bg-[#0F1E36] text-[#F9F7F2] border-[#B5945B] dark:bg-[#B5945B] dark:text-[#0F1E36] dark:border-[#B5945B]',
  },
  closed: {
    en: 'Completed / Closed',
    te: 'పూర్తయింది / మూసివేయబడింది',
    classes: 'bg-[#F9F7F2] text-[#334155] border-[#0F1E36]/15 dark:bg-[#0B1526] dark:text-slate-300 dark:border-[#243A57]',
  },
};

export const BookingStatusLookup: React.FC = () => {
  const { lang } = useApp();
  const [referenceCode, setReferenceCode] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ConsultationStatusResult | null>(null);
  const inFlightRef = useRef(false);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || loading) return;

    setError(null);
    setResult(null);

    const cleanRef = sanitizeInput(referenceCode, 40).toUpperCase();
    const cleanPhone = sanitizePhone(phone);

    if (cleanRef.length < 6) {
      setError(
        lang === 'te'
          ? 'దయచేసి మీ చెల్లుబాటు అయ్యే రిఫరెన్స్ సంఖ్యను నమోదు చేయండి.'
          : 'Please enter a valid consultation reference ID (e.g. AA-CONS-2026-...).'
      );
      return;
    }

    if (!isValidIndianPhone(cleanPhone)) {
      setError(
        lang === 'te'
          ? 'దయచేసి బుకింగ్ సమయంలో ఇచ్చిన 10 అంకెల మొబైల్ నంబర్‌ను వ్రాయండి.'
          : 'Please enter the 10-digit mobile number used during booking.'
      );
      return;
    }

    inFlightRef.current = true;
    setLoading(true);
    try {
      const res = await fetch('/api/consultations/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ referenceCode: cleanRef, phone: cleanPhone }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        consultation?: ConsultationStatusResult;
        error?: string;
      };

      if (res.status === 429) {
        setError(
          lang === 'te'
            ? 'ఈ పరికరం నుండి చాలా స్థితి తనిఖీ అభ్యర్థనలు వచ్చాయి. దయచేసి ఒక నిమిషం ఆగి మళ్లీ ప్రయత్నించండి లేదా +91 8790274174 కు కాల్ చేయండి.'
            : 'Too many status lookup requests right now. Please wait a minute and try again, or call +91 8790274174.'
        );
        return;
      }

      if (!res.ok || !data.ok || !data.consultation) {
        setError(
          data.error ||
            (lang === 'te'
              ? 'ఈ వివరాలతో సంప్రదింపు అభ్యర్థన కనుగొనబడలేదు.'
              : 'No consultation request matched that reference ID and phone number.')
        );
        return;
      }

      setResult(data.consultation);
    } catch {
      setError(
        lang === 'te'
          ? 'ప్రస్తుతం స్థితిని తనిఖీ చేయడం సాధ్యం కాలేదు. దయచేసి కొద్దిసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.'
          : 'Unable to check status right now. Please try again shortly.'
      );
    } finally {
      inFlightRef.current = false;
      setLoading(false);
    }
  };

  return (
    <div
      id="check-status"
      className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-5 sm:p-7 space-y-5"
    >
      <div className="space-y-1.5 border-b border-[#E6E1D6] dark:border-[#243A57] pb-4">
        <p className="text-xs font-mono-tabular font-semibold text-[#7A5E2E] dark:text-[#B5945B] uppercase tracking-wider">
          {lang === 'te' ? 'అభ్యర్థన స్థితి తనిఖీ' : 'Booking Status Check'}
        </p>
        <h3 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#0F1E36] dark:text-white">
          {lang === 'te'
            ? 'మీ సంప్రదింపు అభ్యర్థన స్థితిని చూడండి'
            : 'Check Consultation Request Status'}
        </h3>
        <p className="text-xs sm:text-sm text-[#2D3748] dark:text-slate-300">
          {lang === 'te'
            ? 'బుకింగ్ తర్వాత వచ్చిన రిఫరెన్స్ సంఖ్య మరియు మొబైల్ నంబర్‌తో ప్రస్తుత స్థితిని చూడవచ్చు.'
            : 'Enter your booking reference ID and 10-digit mobile number to view your current consultation status.'}
        </p>
      </div>

      <form onSubmit={(e) => void handleLookup(e)} noValidate aria-busy={loading} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <div>
          <label
            htmlFor="status-ref-input"
            className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
          >
            {lang === 'te' ? 'రిఫరెన్స్ సంఖ్య *' : 'Reference ID *'}
          </label>
          <input
            id="status-ref-input"
            type="text"
            value={referenceCode}
            onChange={(e) => setReferenceCode(e.target.value)}
            placeholder="AA-CONS-2026-..."
            maxLength={40}
            className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm font-mono-tabular text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="status-phone-input"
            className="block text-xs font-semibold text-[#0F1E36] dark:text-slate-200 mb-1.5"
          >
            {lang === 'te' ? '10 అంకెల మొబైల్ నంబర్ *' : '10-Digit Mobile Number *'}
          </label>
          <input
            id="status-phone-input"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            maxLength={20}
            className="w-full rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] px-3.5 py-2.5 text-sm font-mono-tabular text-[#0F1E36] dark:text-white focus:border-[#B5945B] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] text-sm font-semibold hover:bg-[#11213A] dark:hover:bg-[#e3be6d] transition-colors cursor-pointer disabled:opacity-50"
        >
          <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {loading
              ? lang === 'te'
                ? 'తనిఖీ చేస్తోంది...'
                : 'Checking...'
              : lang === 'te'
                ? 'స్థితి చూడండి'
                : 'Check Status'}
          </span>
        </button>
      </form>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-md bg-[#FDF6F7] dark:bg-[#2A1219] border border-[#6B1D1D]/40 dark:border-[#B5945B]/30 text-xs sm:text-sm text-[#6B1D1D] dark:text-rose-200 flex items-start gap-2"
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 sm:p-5 rounded-md bg-[#F9F7F2] dark:bg-[#0F1E36] border border-[#B5945B]/65 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D6] dark:border-[#243A57] pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
              <span className="font-mono-tabular text-xs font-bold text-[#0F1E36] dark:text-white">
                {result.referenceCode}
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded border text-xs font-semibold ${STATUS_BADGE[result.status].classes}`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? STATUS_BADGE[result.status].te : STATUS_BADGE[result.status].en}</span>
            </span>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
            <div>
              <dt className="text-xs text-[#334155] dark:text-slate-300">
                {lang === 'te' ? 'న్యాయ విభాగం' : 'Practice Area'}
              </dt>
              <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
                {result.matterLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#334155] dark:text-slate-300">
                {lang === 'te' ? 'సంప్రదింపు విధానం' : 'Consultation Mode'}
              </dt>
              <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
                {result.modeLabel}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#334155] dark:text-slate-300">
                {lang === 'te' ? 'కోరిన సమయం' : 'Preferred Window'}
              </dt>
              <dd className="font-medium text-[#0F1E36] dark:text-white mt-0.5">
                {result.preferredTimeLabel}
              </dd>
            </div>
          </dl>

          <p className="text-[11px] font-mono-tabular text-[#334155] dark:text-slate-300">
            {lang === 'te' ? 'నమోదు తేదీ' : 'Submitted'}:{' '}
            {new Date(result.createdAt).toLocaleString('en-IN')} ·{' '}
            {lang === 'te' ? 'చివరి నవీకరణ' : 'Last updated'}:{' '}
            {new Date(result.updatedAt).toLocaleString('en-IN')}
          </p>
        </div>
      )}
    </div>
  );
};
