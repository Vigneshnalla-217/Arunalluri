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
}

export function updateDocumentSeo({ title, description, path }: SeoConfig): void {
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

  const origin = SITE_URL;
  const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullUrl = `${origin}${cleanPath}`;
  setMeta('meta[property="og:url"]', 'property', 'og:url', fullUrl);

  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', fullUrl);

  const schemaId = 'advocate-structured-data';
  let script = document.getElementById(schemaId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LegalService',
        '@id': `${origin}/#legalservice`,
        name: 'Arun Alluri, Advocate',
        alternateName: SITE_ALTERNATE_NAME,
        url: origin,
        telephone: `+91-${ADVOCATE_PROFILE.phoneDisplay}`,
        email: ADVOCATE_PROFILE.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '10-12, Saradhanagar, Saroor Nagar',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'State', name: 'Telangana' },
          { '@type': 'State', name: 'Andhra Pradesh' },
        ],
        availableLanguage: ['English', 'Telugu'],
        description,
      },
      {
        '@type': 'Attorney',
        '@id': `${origin}/#attorney`,
        name: 'Arun Alluri',
        alternateName: SITE_ALTERNATE_NAME,
        jobTitle: 'Advocate',
        url: origin,
        identifier: ADVOCATE_PROFILE.barNumber,
        worksFor: { '@id': `${origin}/#legalservice` },
        knowsLanguage: ['English', 'Telugu'],
        memberOf: {
          '@type': 'Organization',
          name: 'Bar Council of Telangana',
        },
      },
    ],
  };

  script.textContent = JSON.stringify(structuredData);
}
