import React, { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, Type, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ADVOCATE_PROFILE, UI_COPY } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const Header: React.FC = () => {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    textSize,
    cycleTextSize,
    setSearchOpen,
    currentPath,
    navigate,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinks = [
    { path: '/', label: lang === 'te' ? 'హోమ్' : 'Home' },
    { path: '/practice-areas', label: pickText(UI_COPY.nav.practiceAreas, lang) },
    { path: '/about', label: pickText(UI_COPY.nav.about, lang) },
    { path: '/gallery', label: pickText(UI_COPY.nav.gallery, lang) },
    { path: '/help-tools', label: pickText(UI_COPY.nav.helpTools, lang) },
    { path: '/insights', label: pickText(UI_COPY.nav.articles, lang) },
    { path: '/contact', label: pickText(UI_COPY.nav.contact, lang) },
  ];

  const handleNav = (path: string) => {
    setMobileOpen(false);
    navigate(path);
  };

  const textSizeBadge = textSize === 'xlarge' ? 'A++' : textSize === 'large' ? 'A+' : 'A';

  return (
    <header className="no-print w-full sticky top-0 z-40 bg-white dark:bg-[#0F1B26] border-b border-[#E2E7EC] dark:border-[#1E3246]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="font-serif-display text-lg sm:text-xl font-semibold tracking-tight text-[#0F1B26] dark:text-white whitespace-nowrap min-w-0 truncate cursor-pointer"
        >
          {pickText(ADVOCATE_PROFILE.name, lang)}
        </button>

        {/* Clean Single Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium text-[#334454] dark:text-slate-300"
        >
          {navLinks.map((item) => {
            const active =
              currentPath === item.path ||
              (item.path === '/practice-areas' &&
                (currentPath.includes('lawyer') ||
                  currentPath.includes('writ-petitions') ||
                  currentPath.includes('election-petitions') ||
                  currentPath.includes('motor-accident'))) ||
              (item.path === '/gallery' && currentPath === '/updates') ||
              (item.path === '/help-tools' && currentPath === '/client-tools') ||
              (item.path === '/insights' && currentPath.startsWith('/insights/'));

            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                aria-current={active ? 'page' : undefined}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors duration-150 ${
                  active
                    ? 'text-[#0F1B26] dark:text-white border-[#D9B25F] font-semibold'
                    : 'border-transparent hover:text-[#0F1B26] dark:hover:text-white hover:border-[#D9B25F]/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Compact Controls + Primary Book CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={lang === 'te' ? 'వెబ్‌సైట్ శోధన' : 'Search site'}
            title={lang === 'te' ? 'శోధించండి' : 'Search'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E2E7EC] dark:border-[#23394F] text-[#334454] dark:text-slate-200 hover:bg-[#F3F5F6] dark:hover:bg-[#16283A] cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'te' ? 'Switch language to English' : 'భాషను తెలుగులోకి మార్చండి'}
            className="px-2.5 h-9 rounded-md border border-[#E2E7EC] dark:border-[#23394F] text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] hover:bg-[#F3F5F6] dark:hover:bg-[#16283A] whitespace-nowrap cursor-pointer"
          >
            {lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>

          <button
            type="button"
            onClick={cycleTextSize}
            aria-label={lang === 'te' ? 'అక్షరాల పరిమాణం మార్చండి' : `Change text size (currently ${textSize})`}
            title={lang === 'te' ? 'అక్షర పరిమాణం' : 'Text Size'}
            className="hidden sm:inline-flex items-center gap-1 px-2 h-9 rounded-md border border-[#E2E7EC] dark:border-[#23394F] text-xs font-semibold text-[#334454] dark:text-slate-200 hover:bg-[#F3F5F6] dark:hover:bg-[#16283A] cursor-pointer"
          >
            <Type className="w-3.5 h-3.5 text-[#8A6518] dark:text-[#D9B25F]" aria-hidden="true" />
            <span>{textSizeBadge}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#E2E7EC] dark:border-[#23394F] text-[#334454] dark:text-[#D9B25F] hover:bg-[#F3F5F6] dark:hover:bg-[#16283A] cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('/contact#booking-form')}
            className="hidden sm:inline-flex items-center justify-center px-3.5 h-9 text-xs sm:text-sm font-semibold text-white bg-[#0F1B26] dark:bg-[#D9B25F] dark:text-[#0F1B26] rounded-md hover:bg-[#16283A] dark:hover:bg-[#e3be6d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {pickText(UI_COPY.nav.bookConsultation, lang)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E2E7EC] dark:border-[#22384E] text-[#0F1B26] dark:text-white hover:bg-[#F3F5F6] dark:hover:bg-[#16283A] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Clean Single Mobile Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out bg-white dark:bg-[#0F1B26] ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-[#E2E7EC] dark:border-[#1E3246]'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile Navigation" className="px-4 py-3 space-y-1">
            {navLinks.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/help-tools' && currentPath === '/client-tools');
              return (
                <button
                  key={item.path}
                  type="button"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => handleNav(item.path)}
                  className={`w-full min-h-[44px] flex items-center text-left px-3 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#FBF8F1] dark:bg-[#16283A] text-[#0F1B26] dark:text-[#D9B25F] font-semibold'
                      : 'text-[#0F1B26] dark:text-slate-100 hover:bg-[#F3F5F6] dark:hover:bg-[#16283A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={cycleTextSize}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-[#E2E7EC] dark:border-[#23394F] text-xs font-semibold text-[#0F1B26] dark:text-white cursor-pointer"
              >
                <Type className="w-4 h-4 text-[#8A6518] dark:text-[#D9B25F]" aria-hidden="true" />
                <span>
                  {lang === 'te' ? 'అక్షర పరిమాణం' : 'Text Size'}: {textSizeBadge}
                </span>
              </button>

              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => handleNav('/contact#booking-form')}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-white bg-[#0F1B26] dark:bg-[#D9B25F] dark:text-[#0F1B26] rounded-md cursor-pointer"
              >
                {pickText(UI_COPY.nav.bookConsultation, lang)}
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
