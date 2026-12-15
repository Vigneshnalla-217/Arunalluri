import { SITE_ALTERNATE_NAME, SITE_URL } from '../config/site';
import { ADVOCATE_PROFILE } from '../data/advocateData';
import { BilingualText, Language } from '../types/legal';

/**
 * Strips potentially unsafe HTML brackets, script tags, and control characters
 * from user-submitted form strings prior to display or backend forwarding.
 */
export function sanitizeInput(value: string, maxLength = 800): string {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizePhone(value: string): string {
  return value.replace(/[^0-9+\-\s()]/g, '').trim().slice(0, 20);
}

export function sanitizeImageUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('/')) {
    return trimmed.replace(/[\u0000-\u001F\u007F]/g, '');
  }

  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[a-zA-Z0-9+/=]+$/i.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }

  return '';
}

export function isValidIndianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return false;
}

export function pickText(text: BilingualText, lang: Language): string {
  return lang === 'te' ? text.te : text.en;
}

interface SeoConfig {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

export function updateDocumentSeo({ title, description, path, noindex = false }: SeoConfig): void {
  if (typeof document === 'undefined') return;

  document.title = title;

  const setMeta = (selector: string, attr: string, attrValue: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const ogImageUrl = `${SITE_URL}/og-image.jpg`;
  const portraitUrl = `${SITE_URL}/arun-alluri-advocate-hyderabad.jpg`;
  const logoUrl = `${SITE_URL}/favicon.svg`;
  setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
  setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

  const robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
  if (noindex) {
    setMeta('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow');
  } else if (robotsMeta) {
    robotsMeta.remove();
  }

  const origin = SITE_URL;
  const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${origin}${cleanPath}`;
  setMeta('meta[property="og:url"]', 'property', 'og:url', fullUrl);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (noindex) {
    if (canonical) canonical.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);
  }

  const existingScripts = Array.from(
    document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')
  );
  let script =
    existingScripts.find((el) => el.id === 'static-legal-schema') ??
    existingScripts[0] ??
    null;
  existingScripts.forEach((el) => {
    if (el !== script) el.remove();
  });

  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.id = 'static-legal-schema';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${origin}/#arun-alluri-person`,
        name: 'Arun Alluri',
        alternateName: SITE_ALTERNATE_NAME,
        url: origin,
        image: portraitUrl,
        jobTitle: 'Advocate',
        identifier: ADVOCATE_PROFILE.barNumber,
        email: ADVOCATE_PROFILE.email,
        telephone: `+91-${ADVOCATE_PROFILE.phoneDisplay}`,
        knowsLanguage: ['English', 'Telugu'],
        sameAs: [ADVOCATE_PROFILE.instagramUrl],
        memberOf: {
          '@type': 'Organization',
          name: 'Bar Council of Telangana',
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '10-12, Saradhanagar, Saroor Nagar',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          addressCountry: 'IN',
        },
      },
      {
        '@type': 'LegalService',
        '@id': `${origin}/#arun-alluri-legalservice`,
        name: 'Arun Alluri, Advocate',
        alternateName: SITE_ALTERNATE_NAME,
        url: origin,
        image: portraitUrl,
        logo: logoUrl,
        telephone: `+91-${ADVOCATE_PROFILE.phoneDisplay}`,
        email: ADVOCATE_PROFILE.email,
        availableLanguage: ['English', 'Telugu'],
        description,
        areaServed: [
          { '@type': 'State', name: 'Telangana' },
          { '@type': 'State', name: 'Andhra Pradesh' },
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '10-12, Saradhanagar, Saroor Nagar',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          addressCountry: 'IN',
        },
        provider: { '@id': `${origin}/#arun-alluri-person` },
      },
    ],
  };

  script.textContent = JSON.stringify(structuredData);
}
