import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SITE_URL } from '../src/config/site.ts';
import { ALL_PRERENDER_ROUTES, type RouteSeoEntry } from '../src/data/sitemapManifest.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '..', 'dist');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceOrInsertTag(
  html: string,
  pattern: RegExp,
  replacement: string
): string {
  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n  </head>`);
}

function renderRouteHtml(template: string, route: RouteSeoEntry): string {
  const cleanPath = route.path === '/' ? '/' : `/${route.path.replace(/^\/+|\/+$/g, '')}`;
  const canonicalUrl = `${SITE_URL}${cleanPath}`;
  const safeTitleText = escapeHtmlText(route.title);
  const safeTitleAttr = escapeHtmlAttr(route.title);
  const safeDescAttr = escapeHtmlAttr(route.description);
  const safeUrlAttr = escapeHtmlAttr(canonicalUrl);

  let out = template;
  out = replaceOrInsertTag(out, /<title>[\s\S]*?<\/title>/i, `<title>${safeTitleText}</title>`);
  out = replaceOrInsertTag(
    out,
    /<meta\s+name="description"[^>]*>/i,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  out = replaceOrInsertTag(
    out,
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" href="${safeUrlAttr}" />`
  );
  out = replaceOrInsertTag(
    out,
    /<meta\s+property="og:title"[^>]*>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  out = replaceOrInsertTag(
    out,
    /<meta\s+property="og:description"[^>]*>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  out = replaceOrInsertTag(
    out,
    /<meta\s+property="og:url"[^>]*>/i,
    `<meta property="og:url" content="${safeUrlAttr}" />`
  );
  out = replaceOrInsertTag(
    out,
    /<meta\s+name="twitter:title"[^>]*>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  out = replaceOrInsertTag(
    out,
    /<meta\s+name="twitter:description"[^>]*>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  return out;
}

function prerender() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built index.html at ${templatePath}. Run vite build first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  let count = 0;

  for (const route of ALL_PRERENDER_ROUTES) {
    const html = renderRouteHtml(template, route);
    if (route.path === '/') {
      fs.writeFileSync(templatePath, html, 'utf8');
    } else {
      const rel = route.path.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(distDir, rel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
    }
    count += 1;
  }

  const robotsTxt = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  console.log(`[prerender] Generated ${count} static HTML route entrypoints and robots.txt.`);
}

prerender();
