import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { BookingPrefill, Language, TextSize, ThemeMode } from '../types/legal';

interface AppContextValue {
  lang: Language;
  language: Language;
  setLang: (lang: Language) => void;
  setLanguage: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  cycleTextSize: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  askArunOpen: boolean;
  setAskArunOpen: (open: boolean) => void;
  askArunSeedPrompt: string | null;
  setAskArunSeedPrompt: (prompt: string | null) => void;
  openAskArun: (prompt?: string) => void;
  currentPath: string;
  navigate: (path: string) => void;
  bookingPrefill: BookingPrefill | null;
  setBookingPrefill: (prefill: BookingPrefill | null) => void;
  openBookingWithMatter: (prefill: BookingPrefill) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('arun_advocate_lang');
      if (saved === 'te' || saved === 'en') return saved;
    }
    return 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('arun_advocate_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  const [textSize, setTextSizeState] = useState<TextSize>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('arun_advocate_text_size');
      if (saved === 'normal' || saved === 'large' || saved === 'xlarge') return saved;
    }
    return 'normal';
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [askArunOpen, setAskArunOpen] = useState(false);
  const [askArunSeedPrompt, setAskArunSeedPrompt] = useState<string | null>(null);

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('arun_advocate_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'te' ? 'te' : 'en';
    window.localStorage.setItem('arun_advocate_lang', lang);
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize =
      textSize === 'xlarge' ? '125%' : textSize === 'large' ? '112.5%' : '100%';
    window.localStorage.setItem('arun_advocate_text_size', textSize);
  }, [textSize]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((path: string) => {
    const [rawPath, hashPart] = path.split('#');
    const normalized = (rawPath || '/').startsWith('/') ? rawPath || '/' : `/${rawPath}`;
    const fullUrl = hashPart ? `${normalized}#${hashPart}` : normalized;

    if (fullUrl !== window.location.pathname + window.location.hash) {
      window.history.pushState({}, '', fullUrl);
    }
    setCurrentPath(normalized);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('chambers-route-change'));
    }

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'te' : 'en'));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setTextSize = useCallback((size: TextSize) => {
    setTextSizeState(size);
  }, []);

  const cycleTextSize = useCallback(() => {
    setTextSizeState((prev) =>
      prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal'
    );
  }, []);

  const openBookingWithMatter = useCallback(
    (prefill: BookingPrefill) => {
      setBookingPrefill(prefill);
      navigate('/contact#booking-form');
    },
    [navigate]
  );

  const openAskArun = useCallback((prompt?: string) => {
    if (prompt && prompt.trim()) {
      setAskArunSeedPrompt(prompt.trim());
    }
    setAskArunOpen(true);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        language: lang,
        setLang,
        setLanguage: setLang,
        toggleLang,
        theme,
        toggleTheme,
        textSize,
        setTextSize,
        cycleTextSize,
        searchOpen,
        setSearchOpen,
        askArunOpen,
        setAskArunOpen,
        askArunSeedPrompt,
        setAskArunSeedPrompt,
        openAskArun,
        currentPath,
        navigate,
        bookingPrefill,
        setBookingPrefill,
        openBookingWithMatter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
