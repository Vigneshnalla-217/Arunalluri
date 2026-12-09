import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  MessageSquare,
  RotateCcw,
  Scale,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE } from '../data/advocateData';
import { sanitizeInput } from '../utils/sanitize';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

const STARTER_PROMPTS = [
  {
    en: 'How does a Writ Petition work in Telangana High Court?',
    te: 'తెలంగాణ హైకోర్టులో రిట్ పిటిషన్ ఎలా పనిచేస్తుంది?',
  },
  {
    en: 'What documents should I bring for a civil/property consultation?',
    te: 'సివిల్/ఆస్తి వివాద సంప్రదింపు కోసం ఏ పత్రాలు తీసుకురావాలి?',
  },
  {
    en: 'How do I book a chamber appointment?',
    te: 'ఛాంబర్ అపాయింట్‌మెంట్ ఎలా బుక్ చేసుకోవాలి?',
  },
];

function formatTimeNow(): string {
  try {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export const AskArunChat: React.FC = () => {
  const { lang, navigate } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string, options?: { isRetry?: boolean }) => {
    const cleanText = sanitizeInput(rawText, 800);
    if (!cleanText || inFlightRef.current || isLoading) return;

    inFlightRef.current = true;
    setErrorBanner(null);
    setFailedPrompt(null);

    const isRetry = Boolean(options?.isRetry);
    const lastMsg = messages[messages.length - 1];
    const baseHistory =
      isRetry && lastMsg?.role === 'user' && lastMsg.text === cleanText
        ? messages.slice(0, -1)
        : messages;

    if (!isRetry || !(lastMsg?.role === 'user' && lastMsg.text === cleanText)) {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: cleanText,
        timestamp: formatTimeNow(),
      };
      setMessages([...baseHistory, userMsg]);
    }

    if (!isRetry) {
      setInput('');
    }
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 25_000);

    try {
      const res = await fetch('/api/ask-arun', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: cleanText,
          history: baseHistory.map((m) => ({ role: m.role, text: m.text })),
          lang,
        }),
      });

      const rawBody = await res.text().catch(() => '');
      let data: { reply?: string; error?: string; code?: string } = {};
      let isJson = true;
      try {
        data = JSON.parse(rawBody);
      } catch {
        isJson = false;
      }

      if (!res.ok || !data.reply) {
        console.error('[ASK ARUN] Chat request failed', {
          status: res.status,
          isJson,
          bodyPreview: rawBody.slice(0, 300),
        });
        const diagTag =
          isJson && data.code
            ? `[${data.code}]`
            : isJson
              ? `[HTTP ${res.status}]`
              : `[HTTP ${res.status}, backend returned a non-JSON page]`;

        setFailedPrompt(cleanText);
        setErrorBanner(
          res.status === 429
            ? lang === 'te'
              ? `ASK ARUN ప్రస్తుతం ఎక్కువ అభ్యర్థనలను అందుకుంటోంది. దయచేసి ఒక క్షణం వేచి ఉండి మళ్లీ ప్రయత్నించండి లేదా నేరుగా ఛాంబర్‌కు కాల్/బుక్ చేయండి. ${diagTag}`
              : `ASK ARUN is receiving high request volume right now. Please wait a moment and try again, or call/book chambers directly. ${diagTag}`
            : lang === 'te'
              ? `ప్రస్తుతం ఆటోమేటిక్ సహాయకుడిని చేరుకోలేకపోయాము. తక్షణ సహాయం కోసం ఛాంబర్‌కు కాల్ చేయండి, వాట్సాప్ చేయండి లేదా సంప్రదింపు అభ్యర్థనను నమోదు చేయండి. ${diagTag}`
              : `ASK ARUN could not respond right now. Please call chambers, send a WhatsApp message, or book a consultation directly. ${diagTag}`
        );
        return;
      }

      const botMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
        timestamp: formatTimeNow(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: unknown) {
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setFailedPrompt(cleanText);
      setErrorBanner(
        isTimeout
          ? lang === 'te'
            ? 'సమాధానం రావడానికి ఎక్కువ సమయం పట్టింది. దయచేసి మళ్లీ ప్రయత్నించండి లేదా ఛాంబర్‌కు కాల్/వాట్సాప్ చేయండి.'
            : 'ASK ARUN took too long to respond. Please retry or contact chambers directly by phone or WhatsApp.'
          : lang === 'te'
            ? 'నెట్‌వర్క్ సమస్య ఏర్పడింది. దయచేసి కొద్దిసేపటి తర్వాత మళ్లీ ప్రయత్నించండి లేదా ఛాంబర్‌కు కాల్/వాట్సాప్ చేయండి.'
            : 'Connection interrupted while reaching ASK ARUN. Please try again or reach chambers directly by phone or WhatsApp.'
      );
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRef.current = false;
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleRetry = () => {
    if (failedPrompt) {
      void sendMessage(failedPrompt, { isRetry: true });
    }
  };

  const handleClear = () => {
    setMessages([]);
    setErrorBanner(null);
    setFailedPrompt(null);
  };

  const handleBookClick = () => {
    setIsOpen(false);
    navigate('/contact');
  };

  const renderInlineMarkdown = (segment: string, keyPrefix: string): React.ReactNode[] => {
    const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(\/[a-zA-Z0-9/_-]*\))/g;
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let partIdx = 0;

    while ((match = tokenRegex.exec(segment)) !== null) {
      if (match.index > lastIndex) {
        parts.push(segment.slice(lastIndex, match.index));
      }
      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        parts.push(
          <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-semibold text-[#0F1B26] dark:text-white">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(
          <code
            key={`${keyPrefix}-c-${partIdx++}`}
            className="px-1 py-0.5 rounded bg-[#F3F5F6] dark:bg-[#09121A] font-mono-tabular text-[11px]"
          >
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith('[')) {
        const linkMatch = /^\[([^\]]+)\]\((\/[a-zA-Z0-9/_-]*)\)$/.exec(token);
        if (linkMatch) {
          const [, linkLabel, linkPath] = linkMatch;
          parts.push(
            <button
              key={`${keyPrefix}-l-${partIdx++}`}
              type="button"
              onClick={() => {
                setIsOpen(false);
                navigate(linkPath);
              }}
              className="inline font-semibold underline text-[#8A6518] dark:text-[#D9B25F] hover:opacity-80 cursor-pointer"
            >
              {linkLabel}
            </button>
          );
        } else {
          parts.push(token);
        }
      }
      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < segment.length) {
      parts.push(segment.slice(lastIndex));
    }
    return parts;
  };

  const renderMessageText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return <div key={i} className="h-1.5" />;
      }
      if (/^---+$/.test(trimmed)) {
        return <hr key={i} className="border-t border-[#E2E7EC] dark:border-[#23394F] my-1.5" />;
      }
      const headingMatch = /^#{1,4}\s+(.*)$/.exec(trimmed);
      if (headingMatch) {
        return (
          <p
            key={i}
            className="pt-1 font-serif-display text-sm font-semibold text-[#0F1B26] dark:text-[#D9B25F] leading-snug"
          >
            {renderInlineMarkdown(headingMatch[1], `h-${i}`)}
          </p>
        );
      }
      const numberedMatch = /^(\d+\.)\s+(.*)$/.exec(trimmed);
      if (numberedMatch) {
        return (
          <p key={i} className="pl-2 relative leading-relaxed">
            <span className="font-mono-tabular font-semibold text-[#8A6518] dark:text-[#D9B25F] mr-1.5">
              {numberedMatch[1]}
            </span>
            <span>{renderInlineMarkdown(numberedMatch[2], `n-${i}`)}</span>
          </p>
        );
      }
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <p key={i} className="pl-3 relative leading-relaxed">
            <span className="font-semibold text-[#8A6518] dark:text-[#D9B25F] mr-1.5">•</span>
            <span>{renderInlineMarkdown(trimmed.replace(/^[-*]\s+/, ''), `u-${i}`)}</span>
          </p>
        );
      }
      return (
        <p key={i} className="leading-relaxed">
          {renderInlineMarkdown(trimmed, `p-${i}`)}
        </p>
      );
    });
  };

  return (
    <div className="no-print">
      {/* Floating Launcher Button — clears StickyMobileBar on mobile */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open ASK ARUN AI legal information assistant"
          className="fixed bottom-[4.5rem] right-3 md:bottom-6 md:right-6 z-40 inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#0F1B26] text-white border border-[#D9B25F] shadow-xl hover:bg-[#16283A] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B25F]"
        >
          <span className="w-7 h-7 rounded-full bg-[#D9B25F] text-[#0F1B26] flex items-center justify-center shrink-0">
            <Scale className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="text-left leading-tight">
            <span className="block font-serif-display text-sm font-semibold tracking-wide text-white">
              ASK ARUN
            </span>
            <span className="block text-[10px] font-mono-tabular text-[#D9B25F]">
              {lang === 'te' ? 'చట్టపరమైన సమాచారం' : 'Legal Info Guide'}
            </span>
          </span>
        </button>
      )}

      {/* Open Chat Widget / Drawer */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="ASK ARUN Legal Information Assistant"
          className="fixed bottom-[4.5rem] right-2.5 left-2.5 sm:left-auto sm:w-[410px] md:bottom-6 md:right-6 z-50 h-[70dvh] sm:h-[72vh] max-h-[calc(100dvh-6rem)] sm:max-h-[580px] flex flex-col rounded-xl overflow-hidden bg-white dark:bg-[#0F1B26] border border-[#D9B25F]/70 shadow-2xl"
        >
          {/* Header */}
          <div className="bg-[#0F1B26] text-white px-4 py-3.5 border-b border-[#D9B25F]/40 flex items-start justify-between gap-3 shrink-0">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-[#16283A] border border-[#D9B25F]/70 flex items-center justify-center shrink-0 mt-0.5">
                <Scale className="w-4 h-4 text-[#D9B25F]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif-display text-lg font-semibold tracking-wide text-white">
                    ASK ARUN
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-tabular text-[#D9B25F]">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>AI Guide</span>
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  {lang === 'te'
                    ? 'AI-ఆధారిత న్యాయ సమాచారం & ఛాంబర్ మార్గదర్శకత్వం · తెలంగాణ హైకోర్టు'
                    : 'AI-assisted legal information & chamber guidance · Telangana High Court'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={lang === 'te' ? 'చాట్ క్లియర్ చేయండి' : 'Clear chat'}
                  aria-label={lang === 'te' ? 'చాట్ క్లియర్ చేయండి' : 'Clear chat'}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-[#16283A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title={lang === 'te' ? 'మూసివేయండి' : 'Close chat'}
                aria-label={lang === 'te' ? 'మూసివేయండి' : 'Close chat'}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-[#16283A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BCI Rule 36 Strip */}
          <div className="px-4 py-2 bg-[#FBF8F1] dark:bg-[#16283A] border-b border-[#E2E7EC] dark:border-[#23394F] text-[11px] text-[#526475] dark:text-slate-300 shrink-0">
            {lang === 'te'
              ? 'సాధారణ సమాచారం మాత్రమే — ఇది న్యాయవాది-క్లయింట్ సంబంధాన్ని ఏర్పరచదు.'
              : 'General procedural information only — does not create an advocate-client relationship.'}
          </div>

          {/* Message History */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#F3F5F6] dark:bg-[#09121A]">
            {/* Welcome Card */}
            <div className="bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] rounded-lg p-3.5 space-y-2.5 text-xs sm:text-sm text-[#334454] dark:text-slate-200">
              <div className="flex items-center gap-2 text-[#0F1B26] dark:text-white font-semibold">
                <MessageSquare className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F]" aria-hidden="true" />
                <span>
                  {lang === 'te'
                    ? 'నమస్కారం! మీరు ఏ ప్రక్రియ గురించి తెలుసుకోవాలనుకుంటున్నారు?'
                    : 'Welcome to ASK ARUN Chamber Desk'}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#526475] dark:text-slate-300">
                {lang === 'te'
                  ? 'తెలంగాణ హైకోర్టు విధానాలు, అవసరమైన పత్రాలు మరియు ఛాంబర్ అపాయింట్‌మెంట్ వివరాల గురించి సాధారణ ప్రశ్నలు అడగండి.'
                  : 'Ask general questions about High Court & trial court procedures in Telangana, consultation checklists, or booking an appointment with Advocate Arun Alluri.'}
              </p>

              {/* Suggested Starter Prompts */}
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#8A6518] dark:text-[#D9B25F]">
                  {lang === 'te' ? 'ప్రారంభ ప్రశ్నలు' : 'Suggested Prompts'}
                </p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((prompt, idx) => {
                    const label = lang === 'te' ? prompt.te : prompt.en;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isLoading}
                        onClick={() => void sendMessage(label)}
                        className="text-left px-3 py-2 rounded-md border border-[#E2E7EC] dark:border-[#2A435B] bg-[#F3F5F6] dark:bg-[#0F1B26] text-xs font-medium text-[#0F1B26] dark:text-slate-200 hover:border-[#D9B25F] hover:bg-white dark:hover:bg-[#16283A] transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Conversation Messages */}
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm space-y-1 ${
                      isUser
                        ? 'bg-[#0F1B26] text-white border border-[#D9B25F]/40'
                        : 'bg-white dark:bg-[#16283A] text-[#0F1B26] dark:text-slate-100 border border-[#E2E7EC] dark:border-[#23394F]'
                    }`}
                  >
                    {renderMessageText(msg.text)}
                  </div>
                  <span className="mt-1 px-1 text-[10px] font-mono-tabular text-[#526475] dark:text-slate-400">
                    {isUser ? (lang === 'te' ? 'మీరు' : 'You') : 'ASK ARUN'} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-start">
                <div className="rounded-lg px-3.5 py-2.5 bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] flex items-center gap-2 text-xs text-[#526475] dark:text-slate-300">
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9B25F] animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9B25F] animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D9B25F] animate-bounce" />
                  </span>
                  <span>
                    {lang === 'te' ? 'సమాధానం సిద్ధమవుతోంది…' : 'Preparing procedural note…'}
                  </span>
                </div>
              </div>
            )}

            {/* Error Banner */}
            {errorBanner && (
              <div
                role="alert"
                className="rounded-lg p-3 bg-[#FFF8F6] dark:bg-[#2B1717] border border-[#9E1C20]/40 text-xs text-[#7F1D1D] dark:text-red-200 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#9E1C20] dark:text-red-300" />
                  <p className="leading-relaxed">{errorBanner}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {failedPrompt && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded bg-[#9E1C20] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {lang === 'te' ? 'మళ్లీ ప్రయత్నించండి' : 'Retry'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleBookClick}
                    className="px-2.5 py-1 rounded bg-[#0F1B26] text-white text-[11px] font-semibold cursor-pointer"
                  >
                    {lang === 'te' ? 'బుకింగ్ ఫారమ్' : 'Open Booking Form'}
                  </button>
                  <a
                    href={ADVOCATE_PROFILE.phoneHref}
                    className="px-2.5 py-1 rounded border border-[#9E1C20]/40 text-[11px] font-mono-tabular font-semibold"
                  >
                    {lang === 'te' ? 'కాల్' : 'Call'}: +91 {ADVOCATE_PROFILE.phoneDisplay}
                  </a>
                  <a
                    href={ADVOCATE_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded border border-[#9E1C20]/40 text-[11px] font-semibold"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Consultation Redirect Bar */}
          <div className="px-4 py-2 bg-white dark:bg-[#16283A] border-t border-[#E2E7EC] dark:border-[#23394F] flex items-center justify-between gap-2 shrink-0">
            <span className="text-[11px] text-[#526475] dark:text-slate-300">
              {lang === 'te' ? 'ప్రత్యేక కేసు సలహా కావాలా?' : 'Need case-specific advice?'}
            </span>
            <button
              type="button"
              onClick={handleBookClick}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'సంప్రదింపు బుక్ చేయండి' : 'Book Consultation'}</span>
            </button>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-[#0F1B26] border-t border-[#E2E7EC] dark:border-[#23394F] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={800}
              disabled={isLoading}
              placeholder={
                lang === 'te'
                  ? 'మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...'
                  : 'Ask about court procedures or documents...'
              }
              aria-label="Ask Arun question input"
              className="flex-1 min-w-0 px-3 py-2.5 rounded-md border border-[#CBD4DC] dark:border-[#2A435B] bg-[#F3F5F6] dark:bg-[#16283A] text-xs sm:text-sm text-[#0F1B26] dark:text-white placeholder-[#526475] focus:outline-none focus:border-[#D9B25F]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send question"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center px-3.5 py-2.5 rounded-md bg-[#0F1B26] dark:bg-[#D9B25F] text-white dark:text-[#0F1B26] hover:bg-[#16283A] dark:hover:bg-[#e3be6d] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
