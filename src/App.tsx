/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useEffect } from 'react';
import { AppLink } from './components/AppLink';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgress } from './components/Reveal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { AppProvider, useApp } from './context/AppContext';
import { FirebaseAuthProvider } from './context/FirebaseAuthContext';
import { PRACTICE_AREAS } from './data/advocateData';
import { usePublicContent } from './services/publicContentService';
import { pickText, updateDocumentSeo } from './utils/sanitize';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const PracticeAreasIndexPage = lazy(() =>
  import('./pages/PracticeAreasPage').then((m) => ({ default: m.PracticeAreasIndexPage }))
);
const PracticeAreaDetailPage = lazy(() =>
  import('./pages/PracticeAreasPage').then((m) => ({ default: m.PracticeAreaDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ClientToolsPage = lazy(() =>
  import('./pages/ClientToolsPage').then((m) => ({ default: m.ClientToolsPage }))
);
const InsightsIndexPage = lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightsIndexPage }))
);
const InsightDetailPage = lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LegalNoticePage = lazy(() =>
  import('./pages/LegalNoticePages').then((m) => ({ default: m.LegalNoticePage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const BciDisclaimerModal = lazy(() =>
  import('./components/BciDisclaimerModal').then((m) => ({ default: m.BciDisclaimerModal }))
);
const SiteSearchModal = lazy(() =>
  import('./components/SiteSearchModal').then((m) => ({ default: m.SiteSearchModal }))
);
const AskArunChat = lazy(() =>
  import('./components/AskArunChat').then((m) => ({ default: m.AskArunChat }))
);

const RouteLoadingFallback: React.FC = () => (
  <div className="py-24 text-center text-sm font-mono-tabular text-[#4A5568] dark:text-slate-300">
    Loading page...
  </div>
);

const AppRouter: React.FC = () => {
  const { currentPath, lang } = useApp();
  const { articles } = usePublicContent();
  const cleanPath = currentPath === '/' ? '/' : currentPath.replace(/\/+$/, '');

  const matchedArea = PRACTICE_AREAS.find((a) => `/${a.slug}` === cleanPath);
  const matchedInsight =
    cleanPath.startsWith('/insights/') || cleanPath.startsWith('/articles/')
      ? articles.find(
          (art) =>
            `/insights/${art.slug}` === cleanPath || `/articles/${art.slug}` === cleanPath
        )
      : undefined;

  useEffect(() => {
    if (matchedArea) {
      updateDocumentSeo({
        title: pickText(matchedArea.seoTitle, lang),
        description: pickText(matchedArea.seoDescription, lang),
        path: cleanPath,
      });
      return;
    }

    if (matchedInsight) {
      updateDocumentSeo({
        title: `${pickText(matchedInsight.title, lang)} | Arun Alluri, Advocate`,
        description: pickText(matchedInsight.seoDescription ?? matchedInsight.summary, lang),
        path: cleanPath,
      });
      return;
    }

    const staticMeta: Record<string, { title: string; description: string }> = {
      '/': {
        title: 'Arun Alluri, Advocate | High Court Telangana | Hyderabad',
        description:
          'Arun Alluri, Advocate (TS/2834/2026) in Hyderabad. General legal information across High Court Telangana, criminal, civil, writ, family, MACT, and arbitration.',
      },
      '/practice-areas': {
        title: 'Practice Areas | Arun Alluri, Advocate Hyderabad',
        description:
          'Overview of seven practice areas handled by Arun Alluri, Advocate in Hyderabad: criminal, constitutional writ, civil, family, MACT, commercial, and election.',
      },
      '/about': {
        title: 'About Arun Alluri, Advocate | TS/2834/2026 Hyderabad',
        description:
          'Profile of Arun Alluri, Advocate (TS/2834/2026), High Court for the State of Telangana, Hyderabad, with 3 years of experience across Telangana and AP courts.',
      },
      '/help-tools': {
        title: 'Client Utilities & Checklists | Arun Alluri, Advocate Hyderabad',
        description:
          'Client utilities by Arun Alluri, Advocate in Hyderabad: 3-question matter guide, document checklists, court timelines, citation formatter, and status lookup.',
      },
      '/client-tools': {
        title: 'Client Utilities & Checklists | Arun Alluri, Advocate Hyderabad',
        description:
          'Client utilities by Arun Alluri, Advocate in Hyderabad: 3-question matter guide, document checklists, court timelines, citation formatter, and status lookup.',
      },
      '/articles': {
        title: 'Legal Insights & Guides | Arun Alluri, Advocate Hyderabad',
        description:
          'Plain-language legal guides by Arun Alluri, Advocate in Hyderabad explaining anticipatory bail, divorce procedures, Article 226 writ petitions, and glossary.',
      },
      '/insights': {
        title: 'Legal Insights & Guides | Arun Alluri, Advocate Hyderabad',
        description:
          'Plain-language legal guides by Arun Alluri, Advocate in Hyderabad explaining anticipatory bail, divorce procedures, Article 226 writ petitions, and glossary.',
      },
      '/contact': {
        title: 'Contact & Consultation Booking | Arun Alluri, Advocate Hyderabad',
        description:
          'Contact Arun Alluri, Advocate in Saroor Nagar, Hyderabad to book an office, phone, or video consultation or check request status. Call +91 8790274174.',
      },
      '/privacy-policy': {
        title: 'Privacy Policy | Arun Alluri, Advocate Hyderabad',
        description:
          'Privacy and confidentiality standards governing consultation requests and visitor inquiries submitted to Arun Alluri, Advocate in Saroor Nagar, Hyderabad.',
      },
      '/terms': {
        title: 'Terms of Use & BCI Disclaimer | Arun Alluri, Advocate Hyderabad',
        description:
          'Terms of use and Bar Council of India Rule 36 informational disclaimer for the chambers website of Arun Alluri, Advocate in Saroor Nagar, Hyderabad.',
      },
      '/legal-notice': {
        title: 'Legal Notice & BCI Rule 36 Disclaimer | Arun Alluri, Advocate',
        description:
          'Bar Council of India Rule 36 notice and statutory disclaimer for the informational website of Arun Alluri, Advocate (TS/2834/2026), Saroor Nagar, Hyderabad.',
      },
      '/gallery': {
        title: 'Chamber Updates & Photo Gallery | Arun Alluri, Advocate Hyderabad',
        description:
          'Chamber updates and official photo archive of Arun Alluri, Advocate (TS/2834/2026) at Saroor Nagar chambers and High Court for Telangana in Hyderabad.',
      },
      '/updates': {
        title: 'Chamber Updates & Photo Gallery | Arun Alluri, Advocate Hyderabad',
        description:
          'Chamber updates and official photo archive of Arun Alluri, Advocate (TS/2834/2026) at Saroor Nagar chambers and High Court for Telangana in Hyderabad.',
      },
      '/admin': {
        title: 'Chambers Admin Portal | Arun Alluri, Advocate',
        description:
          'Restricted administration portal for authorized chamber access.',
      },
    };

    const meta = staticMeta[cleanPath];
    if (meta) {
      updateDocumentSeo({
        title: meta.title,
        description: meta.description,
        path: cleanPath,
        noindex: cleanPath === '/admin',
      });
      return;
    }

    updateDocumentSeo({
      title:
        lang === 'te'
          ? '404 — పేజీ కనుగొనబడలేదు | అరుణ్ అల్లూరి, న్యాయవాది'
          : '404 — Page Not Found | Arun Alluri, Advocate',
      description:
        lang === 'te'
          ? 'మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు.'
          : 'The requested page could not be found.',
      path: cleanPath,
      noindex: true,
    });
  }, [cleanPath, lang, matchedArea, matchedInsight]);

  const renderPage = () => {
    if (cleanPath === '/') return <HomePage />;
    if (cleanPath === '/practice-areas') return <PracticeAreasIndexPage />;
    if (matchedArea) return <PracticeAreaDetailPage area={matchedArea} />;
    if (cleanPath === '/about') return <AboutPage />;
    if (cleanPath === '/help-tools' || cleanPath === '/client-tools') {
      return <ClientToolsPage />;
    }
    if (cleanPath === '/articles' || cleanPath === '/insights') {
      return <InsightsIndexPage />;
    }
    if (matchedInsight) return <InsightDetailPage article={matchedInsight} />;
    if (cleanPath === '/contact') return <ContactPage />;
    if (cleanPath === '/privacy-policy') return <LegalNoticePage type="privacy" />;
    if (cleanPath === '/terms' || cleanPath === '/legal-notice') {
      return <LegalNoticePage type="terms" />;
    }
    if (cleanPath === '/gallery' || cleanPath === '/updates') return <GalleryPage />;
    if (cleanPath === '/admin') return <AdminDashboardPage />;

    return (
      <div className="py-24 bg-white dark:bg-[#0B1526]">
        <div className="max-w-xl mx-auto px-4 text-center space-y-5">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#7A5E2E] dark:text-[#B5945B]">
            404
          </p>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#0F1E36] dark:text-white">
            {lang === 'te' ? 'పేజీ కనుగొనబడలేదు' : 'Page Not Found'}
          </h1>
          <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
            {lang === 'te'
              ? 'మీరు వెతుకుతున్న పేజీ అందుబాటులో లేదు.'
              : 'The requested page could not be found.'}
          </p>
          <AppLink
            to="/"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-md bg-[#0F1E36] dark:bg-[#B5945B] text-[#F9F7F2] dark:text-[#0B1526] text-sm font-semibold hover:bg-[#162B4A] dark:hover:bg-[#C6A770] transition-colors cursor-pointer"
          >
            {lang === 'te' ? 'హోమ్ పేజీకి వెళ్లండి' : 'Return to Home'}
          </AppLink>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B1526] text-[#0F1E36] dark:text-[#F4F1EA]">
      <ScrollProgress />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#0F1E36] focus:text-white focus:border focus:border-[#B5945B] focus:text-sm focus:font-semibold"
      >
        {lang === 'te' ? 'ప్రధాన విషయానికి వెళ్లండి' : 'Skip to main content'}
      </a>
      <Suspense fallback={null}>
        <BciDisclaimerModal />
        <SiteSearchModal />
      </Suspense>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<RouteLoadingFallback />}>{renderPage()}</Suspense>
      </main>
      <Footer />
      <Suspense fallback={null}>
        <AskArunChat />
      </Suspense>
      <StickyMobileBar />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseAuthProvider>
        <AppProvider>
          <AppRouter />
        </AppProvider>
      </FirebaseAuthProvider>
    </ErrorBoundary>
  );
}
