import type { IncomingMessage, ServerResponse } from 'http';
import { listPublicContent } from '../../server/firestoreStore.ts';
import { sendJson } from '../../server/http.ts';
import { SITE_URL } from '../../src/config/site.ts';
import {
  BUILTIN_INSIGHT_ROUTES,
  BUILTIN_PRACTICE_AREA_ROUTES,
  STATIC_PUBLIC_ROUTES,
} from '../../src/data/sitemapManifest.ts';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().slice(0, 10);
}

function buildSitemapXml(
  dynamicArticles: Array<{ slug: string; updatedAt?: string }>
): string {
  const urls = new Map<
    string,
    { loc: string; lastmod?: string; changefreq: string; priority: string }
  >();

  const staticAndBuiltin = [
    ...STATIC_PUBLIC_ROUTES.filter((r) => r.includeInSitemap !== false),
    ...BUILTIN_PRACTICE_AREA_ROUTES,
    ...BUILTIN_INSIGHT_ROUTES,
  ];

  for (const route of staticAndBuiltin) {
    const cleanPath = route.path === '/' ? '/' : route.path;
    const loc = `${SITE_URL}${cleanPath}`;
    urls.set(loc, {
      loc,
      changefreq: route.changefreq || 'monthly',
      priority: route.priority || '0.7',
    });
  }

  for (const article of dynamicArticles) {
    if (!article.slug) continue;
    const cleanSlug = encodeURIComponent(article.slug.replace(/^\/+|\/+$/g, ''));
    const loc = `${SITE_URL}/insights/${cleanSlug}`;
    urls.set(loc, {
      loc,
      lastmod: toIsoDate(article.updatedAt),
      changefreq: 'monthly',
      priority: '0.75',
    });
  }

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];

  for (const entry of urls.values()) {
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(entry.loc)}</loc>`);
    if (entry.lastmod) {
      lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
    }
    lines.push(`    <changefreq>${escapeXml(entry.changefreq)}</changefreq>`);
    lines.push(`    <priority>${escapeXml(entry.priority)}</priority>`);
    lines.push('  </url>');
  }

  lines.push('</urlset>');
  return `${lines.join('\n')}\n`;
}

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const parsedUrl = new URL(req.url || '/', 'http://localhost');
  const format = parsedUrl.searchParams.get('format');
  const isFresh = parsedUrl.searchParams.get('fresh') === '1';

  if (format === 'sitemap' || parsedUrl.pathname === '/sitemap.xml') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    const data = await listPublicContent();
    const xml = buildSitemapXml(data.articles);
    res.end(xml);
    return;
  }

  res.setHeader(
    'Cache-Control',
    isFresh ? 'no-store' : 'public, s-maxage=300, stale-while-revalidate=600'
  );
  if (req.method === 'HEAD') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end();
    return;
  }
  const data = await listPublicContent();
  sendJson(res, 200, data);
}
