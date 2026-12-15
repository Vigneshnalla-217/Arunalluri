import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SITE_NAME, SITE_URL } from '../src/config/site.ts';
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

function buildStaticBodyHtml(route: RouteSeoEntry): string {
  const safeH1 = escapeHtmlText(route.h1);
  const safeSubtitle = escapeHtmlText(route.subtitle);
  const paragraphsHtml = route.paragraphs
    .map((p) => `<p class="text-base leading-relaxed text-[#1E293B]">${escapeHtmlText(p)}</p>`)
    .join('\n          ');

  const bulletsHtml =
    route.bullets && route.bullets.length > 0
      ? `\n        <section class="mt-8 border border-[#E5DEC9] bg-white p-6 rounded-sm">\n          <h2 class="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F3A] mb-3">Key Particulars</h2>\n          <ul class="space-y-2 list-disc pl-5 text-sm text-[#0F1E36]">\n            ${route.bullets
          .map((item) => `<li>${escapeHtmlText(item)}</li>`)
          .join('\n            ')}\n          </ul>\n        </section>`
      : '';

  return `<div class="min-h-screen bg-white text-[#0F1E36] flex flex-col">
      <header class="border-b border-[#0F1E36]/12 bg-white">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <a href="/" class="inline-flex items-center gap-3 font-serif text-lg font-bold tracking-tight text-[#0F1E36]">
            <img src="/assets/brand/scales-mark-navy.svg" alt="" width="34" height="34" />
            <span>
              ${escapeHtmlText(SITE_NAME)}
              <span class="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#8E6F3A]">High Court for the State of Telangana · TS/2834/2026</span>
            </span>
          </a>
          <nav aria-label="Primary Navigation" class="flex flex-wrap items-center gap-4 text-sm font-medium text-[#0F1E36]">
            <a href="/about">About</a>
            <a href="/practice-areas">Practice Areas</a>
            <a href="/help-tools">Client Utilities</a>
            <a href="/insights">Legal Insights</a>
            <a href="/gallery">Gallery</a>
            <a href="/contact">Contact</a>
          </nav>
        </div>
      </header>
      <main class="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-14">
        <p class="text-xs font-mono uppercase tracking-[0.18em] text-[#8E6F3A] mb-3">Arun Alluri · Advocate · Hyderabad</p>
        <h1 class="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1E36] leading-tight mb-4">${safeH1}</h1>
        <p class="text-lg text-[#334155] mb-6">${safeSubtitle}</p>
        <div class="space-y-4">
          ${paragraphsHtml}
        </div>${bulletsHtml}
        <section class="mt-8 border-t border-[#E5DEC9] pt-6 text-sm text-[#334155] space-y-2">
          <p><strong>Chambers:</strong> 10-12, Saradhanagar, Saroor Nagar, Hyderabad, Telangana</p>
          <p><strong>Phone &amp; WhatsApp:</strong> <a href="tel:+918790274174" class="underline">+91 8790274174</a> · <strong>Email:</strong> <a href="mailto:arunalluri14@gmail.com" class="underline">arunalluri14@gmail.com</a></p>
          <p class="text-xs text-[#475569]">General information only under Bar Council of India Rule 36. This website does not advertise, solicit work, or constitute legal advice.</p>
        </section>
      </main>
      <footer class="border-t border-[#E5DEC9] bg-[#0F1E36] text-[#F9F7F2] py-6">
        <div class="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span class="inline-flex items-center gap-2.5">
            <img src="/assets/brand/scales-mark-light.svg" alt="" width="24" height="24" />
            <span>Arun Alluri, Advocate · Bar Enrolment TS/2834/2026</span>
          </span>
          <div class="flex flex-wrap gap-4">
            <a href="/legal-notice">Legal Notice</a>
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms">Terms</a>
            <a href="/contact">Book Consultation</a>
          </div>
        </div>
      </footer>
    </div>`;
}

function renderRouteHtml(
  template: string,
  route: RouteSeoEntry,
  options: { noindex?: boolean } = {}
): string {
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
  if (options.noindex) {
    out = out.replace(/<link\s+rel="canonical"[^>]*>\s*/i, '');
    out = replaceOrInsertTag(
      out,
      /<meta\s+name="robots"[^>]*>/i,
      `<meta name="robots" content="noindex, nofollow" />`
    );
  } else {
    out = replaceOrInsertTag(
      out,
      /<link\s+rel="canonical"[^>]*>/i,
      `<link rel="canonical" href="${safeUrlAttr}" />`
    );
  }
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

  const staticBody = buildStaticBodyHtml(route);
  const rootPattern = /<div\s+id="root"\s*><\/div>/i;
  if (!rootPattern.test(out)) {
    throw new Error('Could not locate <div id="root"></div> placeholder in built index.html');
  }
  out = out.replace(rootPattern, `<div id="root">${staticBody}</div>`);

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

  const adminDir = path.join(distDir, 'admin');
  fs.mkdirSync(adminDir, { recursive: true });
  fs.writeFileSync(
    path.join(adminDir, 'index.html'),
    renderRouteHtml(
      template,
      {
        path: '/admin',
        title: 'Chambers Admin Portal | Arun Alluri, Advocate',
        description: 'Restricted administration portal for authorized chamber access.',
        h1: 'Chambers Administration Portal',
        subtitle: 'Restricted access for authorized chamber administration.',
        paragraphs: ['Sign in with an authorized administrator account to manage chamber records.'],
      },
      { noindex: true }
    ),
    'utf8'
  );

  fs.writeFileSync(
    path.join(distDir, '404.html'),
    renderRouteHtml(
      template,
      {
        path: '/404',
        title: '404 — Page Not Found | Arun Alluri, Advocate',
        description: 'The requested page could not be found.',
        h1: '404 — Page Not Found',
        subtitle: 'The requested page could not be found.',
        paragraphs: ['Please return to the Chambers home page or browse practice areas from the navigation bar.'],
      },
      { noindex: true }
    ),
    'utf8'
  );
  count += 2;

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
  console.log(`[prerender] Generated ${count} static HTML route entrypoints with body content and robots.txt.`);
}

prerender();
