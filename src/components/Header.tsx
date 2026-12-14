import React, { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, Type, X } from 'lucide-react';
import { AppLink } from './AppLink';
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
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [mobileOpen, setSearchOpen]);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const textSizeBadge = textSize === 'xlarge' ? 'A++' : textSize === 'large' ? 'A+' : 'A';

  const isPracticeActive =
    currentPath === '/practice-areas' ||
    currentPath.includes('lawyer') ||
    currentPath.includes('writ-petitions') ||
    currentPath.includes('election-petitions') ||
    currentPath.includes('motor-accident');

  const isUtilitiesActive =
    currentPath === '/help-tools' || currentPath === '/client-tools';

  const isInsightsActive =
    currentPath === '/insights' ||
    currentPath === '/articles' ||
    currentPath.startsWith('/insights/') ||
    currentPath.startsWith('/articles/');

  const isGalleryActive =
    currentPath === '/gallery' || currentPath === '/updates';

  const desktopNavItems = [
    {
      path: '/',
      label: lang === 'te' ? 'ఛాంబర్' : 'Chambers',
      active: currentPath === '/' || currentPath === '/about',
    },
    {
      path: '/practice-areas',
      label: pickText(UI_COPY.nav.practiceAreas, lang),
      active: isPracticeActive,
    },
    {
      path: '/help-tools',
      label: pickText(UI_COPY.nav.helpTools, lang),
      active: isUtilitiesActive,
    },
    {
      path: '/insights',
      label: pickText(UI_COPY.nav.articles, lang),
      active: isInsightsActive,
    },
    {
      path: '/gallery',
      label: pickText(UI_COPY.nav.gallery, lang),
      active: isGalleryActive,
    },
    {
      path: '/contact',
      label: pickText(UI_COPY.nav.contact, lang),
      active: currentPath === '/contact',
    },
  ];

  const mobileLinks = [
    { path: '/', label: lang === 'te' ? 'హోమ్ / ఛాంబర్' : 'Chambers (Home)' },
    { path: '/about', label: pickText(UI_COPY.nav.about, lang) },
    { path: '/practice-areas', label: pickText(UI_COPY.nav.practiceAreas, lang) },
    { path: '/help-tools', label: pickText(UI_COPY.nav.helpTools, lang) },
    { path: '/insights', label: pickText(UI_COPY.nav.articles, lang) },
    { path: '/gallery', label: pickText(UI_COPY.nav.gallery, lang) },
    { path: '/contact', label: pickText(UI_COPY.nav.contact, lang) },
  ];

  return (
    <header className="no-print w-full sticky top-0 z-40 bg-white/95 dark:bg-[#0B1526]/95 backdrop-blur-md border-b border-[#0F1E36]/12 dark:border-[#B5945B]/20">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Wordmark */}
        <AppLink
          to="/"
          onClick={closeMobileMenu}
          className="text-left min-w-0 cursor-pointer group shrink-0 block"
        >
          <span className="block font-serif-display text-lg sm:text-xl font-semibold tracking-tight text-[#0F1E36] dark:text-[#F4F1EA] whitespace-nowrap leading-none">
            {pickText(ADVOCATE_PROFILE.name, lang)}
          </span>
          <span className="hidden sm:block text-[10px] font-mono-tabular tracking-[0.1em] uppercase text-[#7A5E2E] dark:text-[#B5945B] mt-0.5 whitespace-nowrap">
            {lang === 'te' ? 'న్యాయవాది · TS/2834/2026' : `Advocate · ${ADVOCATE_PROFILE.barNumber}`}
          </span>
        </AppLink>

        {/* Single-Row Editorial Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] xl:text-sm font-medium text-[#334155] dark:text-slate-300"
        >
          {desktopNavItems.map((item) => (
            <AppLink
              key={item.path}
              to={item.path}
              onClick={closeMobileMenu}
              aria-current={item.active ? 'page' : undefined}
              className={`py-1.5 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors duration-200 ${
                item.active
                  ? 'text-[#0F1E36] dark:text-white border-[#B5945B] font-semibold'
                  : 'border-transparent hover:text-[#0F1E36] dark:hover:text-white hover:border-[#B5945B]/55'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        {/* Compact Utility Controls + Primary Consultation CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={lang === 'te' ? 'వెబ్‌సైట్ శోధన (Cmd+K)' : 'Search site (Cmd+K)'}
            title={lang === 'te' ? 'శోధించండి (⌘K)' : 'Search (⌘K)'}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 h-9 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-[#334155] dark:text-slate-200 hover:bg-[#F1EFEA] dark:hover:bg-[#11213A] cursor-pointer transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
            <kbd className="hidden xl:inline text-[10px] font-mono-tabular text-[#334155] dark:text-slate-400">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'te' ? 'Switch language to English' : 'భాషను తెలుగులోకి మార్చండి'}
            className="px-2.5 h-9 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-xs font-semibold text-[#0F1E36] dark:text-[#B5945B] hover:bg-[#F1EFEA] dark:hover:bg-[#11213A] whitespace-nowrap cursor-pointer transition-colors"
          >
            {lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>

          <button
            type="button"
            onClick={cycleTextSize}
            aria-label={
              lang === 'te'
                ? 'అక్షరాల పరిమాణం మార్చండి'
                : `Change text size (currently ${textSize})`
            }
            title={lang === 'te' ? 'అక్షర పరిమాణం' : 'Text Size'}
            className="hidden sm:inline-flex items-center gap-1 px-2 h-9 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:bg-[#F1EFEA] dark:hover:bg-[#11213A] cursor-pointer transition-colors"
          >
            <Type className="w-3.5 h-3.5 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
            <span>{textSizeBadge}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-[#334155] dark:text-[#B5945B] hover:bg-[#F1EFEA] dark:hover:bg-[#11213A] cursor-pointer transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <AppLink
            to="/contact#booking-form"
            onClick={closeMobileMenu}
            className="hidden sm:inline-flex items-center justify-center px-3.5 h-9 text-xs font-semibold text-[#F9F7F2] bg-[#0F1E36] dark:bg-[#B5945B] dark:text-[#0B1526] rounded-md hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {pickText(UI_COPY.nav.bookConsultation, lang)}
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-[#0F1E36] dark:text-white hover:bg-[#F1EFEA] dark:hover:bg-[#11213A] cursor-pointer transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Single Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-200 ease-out bg-white dark:bg-[#0B1526] ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-[#0F1E36]/12 dark:border-[#B5945B]/20'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile Navigation" className="px-4 py-3 space-y-1">
            {mobileLinks.map((item) => {
              const isActive =
                currentPath === item.path ||
                (item.path === '/help-tools' && currentPath === '/client-tools') ||
                (item.path === '/gallery' && currentPath === '/updates');
              return (
                <AppLink
                  key={item.path}
                  to={item.path}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={closeMobileMenu}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[44px] flex items-center text-left px-3 py-2 text-sm font-medium rounded-md cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#F8F8F6] dark:bg-[#11213A] text-[#0F1E36] dark:text-[#B5945B] border border-[#0F1E36]/12 dark:border-[#B5945B]/25 font-semibold'
                      : 'text-[#0F1E36] dark:text-slate-100 hover:bg-[#F8F8F6] dark:hover:bg-[#11213A]'
                  }`}
                >
                  {item.label}
                </AppLink>
              );
            })}

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={cycleTextSize}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md border border-[#0F1E36]/15 dark:border-[#B5945B]/25 text-xs font-semibold text-[#0F1E36] dark:text-white cursor-pointer"
              >
                <Type className="w-4 h-4 text-[#7A5E2E] dark:text-[#B5945B]" aria-hidden="true" />
                <span>
                  {lang === 'te' ? 'అక్షర పరిమాణం' : 'Text Size'}: {textSizeBadge}
                </span>
              </button>

              <AppLink
                to="/contact#booking-form"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={closeMobileMenu}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center px-3 py-2 text-xs font-semibold text-[#F9F7F2] bg-[#0F1E36] dark:bg-[#B5945B] dark:text-[#0B1526] rounded-md cursor-pointer"
              >
                {pickText(UI_COPY.nav.bookConsultation, lang)}
              </AppLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
