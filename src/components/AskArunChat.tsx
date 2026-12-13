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
  const {
    lang,
    navigate,
    askArunOpen,
    setAskArunOpen,
    askArunSeedPrompt,
    setAskArunSeedPrompt,
  } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    if (askArunOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => window.clearTimeout(timer);
    }
  }, [askArunOpen, messages, isLoading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && askArunOpen) {
        setAskArunOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [askArunOpen, setAskArunOpen]);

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

  const sendMessageRef = useRef(sendMessage);
  sendMessageRef.current = sendMessage;

  useEffect(() => {
    if (!askArunOpen || !askArunSeedPrompt) return;
    if (inFlightRef.current || isLoading) {
      setInput(askArunSeedPrompt);
      setAskArunSeedPrompt(null);
      return;
    }
    const promptToSend = askArunSeedPrompt;
    setAskArunSeedPrompt(null);
    void sendMessageRef.current(promptToSend);
  }, [askArunOpen, askArunSeedPrompt, isLoading, setAskArunSeedPrompt]);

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
    setAskArunOpen(false);
    navigate('/contact#booking-form');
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
          <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-semibold text-[#0F1E36] dark:text-white">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(
          <code
            key={`${keyPrefix}-c-${partIdx++}`}
            className="px-1 py-0.5 rounded bg-[#F9F7F2] dark:bg-[#0F1E36] font-mono-tabular text-[11px]"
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
                setAskArunOpen(false);
                navigate(linkPath);
              }}
              className="inline font-semibold underline text-[#7A5E2E] dark:text-[#B5945B] hover:opacity-80 cursor-pointer"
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
        return <hr key={i} className="border-t border-[#E6E1D6] dark:border-[#243A57] my-1.5" />;
      }
      const headingMatch = /^#{1,4}\s+(.*)$/.exec(trimmed);
      if (headingMatch) {
        return (
          <p
            key={i}
            className="pt-1 font-serif-display text-sm font-semibold text-[#0F1E36] dark:text-[#B5945B] leading-snug"
          >
            {renderInlineMarkdown(headingMatch[1], `h-${i}`)}
          </p>
        );
      }
      const numberedMatch = /^(\d+\.)\s+(.*)$/.exec(trimmed);
      if (numberedMatch) {
        return (
          <p key={i} className="pl-2 relative leading-relaxed">
            <span className="font-mono-tabular font-semibold text-[#7A5E2E] dark:text-[#B5945B] mr-1.5">
              {numberedMatch[1]}
            </span>
            <span>{renderInlineMarkdown(numberedMatch[2], `n-${i}`)}</span>
          </p>
        );
      }
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        return (
          <p key={i} className="pl-3 relative leading-relaxed">
            <span className="font-semibold text-[#7A5E2E] dark:text-[#B5945B] mr-1.5">•</span>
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
      {/* Floating Launcher Button — compact circle on mobile, labeled pill on sm+ */}
      {!askArunOpen && (
        <button
          type="button"
          onClick={() => setAskArunOpen(true)}
          title={lang === 'te' ? 'ASK ARUN · చట్టపరమైన సమాచారం' : 'ASK ARUN · Legal Info Guide'}
          aria-label="Open ASK ARUN AI legal information assistant"
          className="fixed bottom-[4.35rem] right-3 md:bottom-6 md:right-6 z-40 inline-flex items-center justify-center w-11 h-11 sm:w-auto sm:h-auto sm:gap-2.5 sm:px-4 sm:py-2.5 rounded-full bg-[#0F1E36] text-white border border-[#B5945B] shadow-xl hover:bg-[#11213A] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5945B]"
        >
          <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-[#B5945B] text-[#0F1E36] flex items-center justify-center shrink-0">
            <Scale className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:block text-left leading-tight">
            <span className="block font-serif-display text-sm font-semibold tracking-wide text-white">
              ASK ARUN
            </span>
            <span className="block text-[10px] font-mono-tabular text-[#B5945B]">
              {lang === 'te' ? 'చట్టపరమైన సమాచారం' : 'Legal Info Guide'}
            </span>
          </span>
        </button>
      )}

      {/* Open Chat Widget / Drawer */}
      {askArunOpen && (
        <section
          role="dialog"
          aria-label="ASK ARUN Legal Information Assistant"
          className="fixed bottom-[4.5rem] right-2.5 left-2.5 sm:left-auto sm:w-[420px] md:bottom-6 md:right-6 z-50 h-[70dvh] sm:h-[74vh] max-h-[calc(100dvh-6rem)] sm:max-h-[600px] flex flex-col rounded-xl overflow-hidden bg-white dark:bg-[#0F1E36] border border-[#B5945B]/75 shadow-2xl"
        >
          {/* Header */}
          <div className="bg-[#0F1E36] text-white px-4 py-3.5 border-b border-[#B5945B]/40 flex items-start justify-between gap-3 shrink-0">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-[#11213A] border border-[#B5945B]/70 flex items-center justify-center shrink-0 mt-0.5">
                <Scale className="w-4 h-4 text-[#B5945B]" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-serif-display text-lg font-semibold tracking-wide text-white">
                    ASK ARUN
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-tabular text-[#B5945B]">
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
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-[#11213A] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setAskArunOpen(false)}
                title={lang === 'te' ? 'మూసివేయండి' : 'Close chat'}
                aria-label={lang === 'te' ? 'మూసివేయండి' : 'Close chat'}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-[#11213A] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* BCI Rule 36 Strip */}
          <div className="px-4 py-2 bg-[#F9F7F2] dark:bg-[#11213A] border-b border-[#E6E1D6] dark:border-[#243A57] text-[11px] text-[#4A5568] dark:text-slate-300 shrink-0">
            {lang === 'te'
              ? 'సాధారణ సమాచారం మాత్రమే — ఇది న్యాయవాది-క్లయింట్ సంబంధాన్ని ఏర్పరచదు.'
              : 'General procedural information only — does not create an advocate-client relationship.'}
          </div>

          {/* Message History */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#F9F7F2] dark:bg-[#0F1E36]">
            {/* Welcome Card */}
            <div className="bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] rounded-lg p-3.5 space-y-2.5 text-xs sm:text-sm text-[#2D3748] dark:text-slate-200">
              <div className="flex items-center gap-2 text-[#0F1E36] dark:text-white font-semibold">
                <MessageSquare className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
                <span>
                  {lang === 'te'
                    ? 'నమస్కారం! మీరు ఏ ప్రక్రియ గురించి తెలుసుకోవాలనుకుంటున్నారు?'
                    : 'Welcome to ASK ARUN Chamber Desk'}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#4A5568] dark:text-slate-300">
                {lang === 'te'
                  ? 'తెలంగాణ హైకోర్టు విధానాలు, అవసరమైన పత్రాలు మరియు ఛాంబర్ అపాయింట్‌మెంట్ వివరాల గురించి సాధారణ ప్రశ్నలు అడగండి.'
                  : 'Ask general questions about High Court & trial court procedures in Telangana, consultation checklists, or booking an appointment with Advocate Arun Alluri.'}
              </p>

              {/* Suggested Starter Prompts */}
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-mono-tabular uppercase tracking-wider text-[#7A5E2E] dark:text-[#B5945B]">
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
                        className="text-left px-3 py-2 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#0F1E36] text-xs font-medium text-[#0F1E36] dark:text-slate-200 hover:border-[#B5945B] hover:bg-white dark:hover:bg-[#11213A] transition-colors cursor-pointer disabled:opacity-50"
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
                        ? 'bg-[#0F1E36] text-white border border-[#B5945B]/45 dark:bg-[#11213A]'
                        : 'bg-white dark:bg-[#11213A] text-[#0F1E36] dark:text-slate-100 border border-[#E6E1D6] dark:border-[#243A57]'
                    }`}
                  >
                    {renderMessageText(msg.text)}
                  </div>
                  <span className="mt-1 px-1 text-[10px] font-mono-tabular text-[#4A5568] dark:text-slate-400">
                    {isUser ? (lang === 'te' ? 'మీరు' : 'You') : 'ASK ARUN'} · {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-start">
                <div className="rounded-lg px-3.5 py-2.5 bg-white dark:bg-[#11213A] border border-[#E6E1D6] dark:border-[#243A57] flex items-center gap-2 text-xs text-[#4A5568] dark:text-slate-300">
                  <span className="inline-flex items-center gap-1" aria-hidden="true">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B5945B] animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B5945B] animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B5945B] animate-bounce" />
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
                className="rounded-lg p-3 bg-[#FDF6F7] dark:bg-[#2A1219] border border-[#6B1D1D]/40 dark:border-[#B5945B]/30 text-xs text-[#6B1D1D] dark:text-rose-200 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#6B1D1D] dark:text-[#B5945B]" />
                  <p className="leading-relaxed">{errorBanner}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {failedPrompt && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      disabled={isLoading}
                      className="px-2.5 py-1 rounded bg-[#6B1D1D] hover:bg-[#6E2439] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {lang === 'te' ? 'మళ్లీ ప్రయత్నించండి' : 'Retry'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleBookClick}
                    className="px-2.5 py-1 rounded bg-[#0F1E36] text-white text-[11px] font-semibold cursor-pointer"
                  >
                    {lang === 'te' ? 'బుకింగ్ ఫారమ్' : 'Open Booking Form'}
                  </button>
                  <a
                    href={ADVOCATE_PROFILE.phoneHref}
                    className="px-2.5 py-1 rounded border border-[#6B1D1D]/35 dark:border-[#B5945B]/40 text-[11px] font-mono-tabular font-semibold"
                  >
                    {lang === 'te' ? 'కాల్' : 'Call'}: +91 {ADVOCATE_PROFILE.phoneDisplay}
                  </a>
                  <a
                    href={ADVOCATE_PROFILE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded border border-[#6B1D1D]/35 dark:border-[#B5945B]/40 text-[11px] font-semibold"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Consultation Redirect Bar */}
          <div className="px-4 py-2 bg-white dark:bg-[#11213A] border-t border-[#E6E1D6] dark:border-[#243A57] flex items-center justify-between gap-2 shrink-0">
            <span className="text-[11px] text-[#4A5568] dark:text-slate-300">
              {lang === 'te' ? 'ప్రత్యేక కేసు సలహా కావాలా?' : 'Need case-specific advice?'}
            </span>
            <button
              type="button"
              onClick={handleBookClick}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'సంప్రదింపు బుక్ చేయండి' : 'Book Consultation'}</span>
            </button>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-[#0F1E36] border-t border-[#E6E1D6] dark:border-[#243A57] flex items-center gap-2 shrink-0"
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
              className="flex-1 min-w-0 px-3 py-2.5 rounded-md border border-[#E6E1D6] dark:border-[#243A57] bg-[#F9F7F2] dark:bg-[#11213A] text-xs sm:text-sm text-[#0F1E36] dark:text-white placeholder-[#4A5568] dark:placeholder-slate-400 focus:outline-none focus:border-[#B5945B]"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send question"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center px-3.5 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-white dark:text-[#0F1E36] hover:bg-[#11213A] dark:hover:bg-[#e3be6d] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};
