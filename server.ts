import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import healthHandler from './api/health.ts';
import askArunHandler from './api/ask-arun.ts';
import publicGalleryHandler from './api/public/gallery.ts';
import publicContentHandler from './api/public/content.ts';
import consultationsHandler from './api/consultations/index.ts';
import consultationStatusHandler from './api/consultations/status.ts';
import adminMeHandler from './api/admin/me.ts';
import adminOverviewHandler from './api/admin/overview.ts';
import adminGalleryHandler from './api/admin/gallery.ts';
import adminEnquiriesHandler from './api/admin/enquiries.ts';
import adminContentHandler from './api/admin/content.ts';
import { ALL_PRERENDER_ROUTES } from './src/data/sitemapManifest.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;

const KNOWN_APP_PATHS = new Set<string>([
  ...ALL_PRERENDER_ROUTES.map((r) => r.path),
  '/admin',
]);

function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  return `/${rawPath.replace(/^\/+|\/+$/g, '')}`;
}

async function startDevServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Preserve window.opener for Firebase Google OAuth popups in hosted browsers
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (!req.path.startsWith('/api/')) {
      res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    }
    next();
  });

  app.all('/api/health', (req, res) => void healthHandler(req, res));
  app.all('/api/ask-arun', (req, res) => void askArunHandler(req, res));
  app.all('/api/public/gallery', (req, res) => void publicGalleryHandler(req, res));
  app.all('/api/public/content', (req, res) => void publicContentHandler(req, res));
  app.all('/api/consultations', (req, res) => void consultationsHandler(req, res));
  app.all('/api/consultations/status', (req, res) => void consultationStatusHandler(req, res));

  app.all('/api/admin/me', (req, res) => void adminMeHandler(req, res));
  app.all('/api/admin/overview', (req, res) => void adminOverviewHandler(req, res));
  app.all('/api/admin/activity', (req, res) => void adminOverviewHandler(req, res));
  app.all('/api/admin/gallery', (req, res) => void adminGalleryHandler(req, res));
  app.all('/api/admin/gallery/*', (req, res) => void adminGalleryHandler(req, res));
  app.all('/api/admin/enquiries/*', (req, res) => void adminEnquiriesHandler(req, res));
  app.all('/api/admin/articles', (req, res) => void adminContentHandler(req, res));
  app.all('/api/admin/articles/*', (req, res) => void adminContentHandler(req, res));
  app.all('/api/admin/faqs', (req, res) => void adminContentHandler(req, res));
  app.all('/api/admin/faqs/*', (req, res) => void adminContentHandler(req, res));

  // Unmatched /api/* endpoints return JSON 404 rather than HTML
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      const cleanPath = normalizePathname(req.path);
      const isViteInternal =
        req.path.startsWith('/@') ||
        req.path.startsWith('/src/') ||
        req.path.startsWith('/node_modules/') ||
        req.path.startsWith('/assets/') ||
        req.path.startsWith('/__');
      const hasFileExtension = path.posix.basename(cleanPath).includes('.');

      if (
        req.method === 'GET' &&
        !isViteInternal &&
        !hasFileExtension &&
        !KNOWN_APP_PATHS.has(cleanPath)
      ) {
        try {
          const template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
          let html = await vite.transformIndexHtml(req.originalUrl, template);
          html = html
            .replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
            .replace(
              '</head>',
              '  <meta name="robots" content="noindex, nofollow" />\n  </head>'
            );
          res.status(404).setHeader('Content-Type', 'text/html').end(html);
          return;
        } catch (err) {
          vite.ssrFixStacktrace(err as Error);
          next(err);
          return;
        }
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { redirect: false }));
    app.get('*', (req: Request, res: Response) => {
      const cleanPath = normalizePathname(req.path);
      const cleanRel = cleanPath.replace(/^\/+|\/+$/g, '');

      if (cleanPath === '/') {
        const indexFile = path.join(distDir, 'index.html');
        if (fs.existsSync(indexFile)) {
          res.sendFile(indexFile);
          return;
        }
      }

      if (KNOWN_APP_PATHS.has(cleanPath)) {
        const prerenderedFile = cleanRel ? path.join(distDir, cleanRel, 'index.html') : '';
        if (prerenderedFile && fs.existsSync(prerenderedFile)) {
          res.sendFile(prerenderedFile);
          return;
        }
        const indexFile = path.join(distDir, 'index.html');
        if (fs.existsSync(indexFile)) {
          res.sendFile(indexFile);
          return;
        }
      }

      const notFoundFile = path.join(distDir, '404.html');
      if (fs.existsSync(notFoundFile)) {
        res.status(404).sendFile(notFoundFile);
        return;
      }

      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        const raw = fs
          .readFileSync(indexFile, 'utf8')
          .replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
          .replace(
            '</head>',
            '  <meta name="robots" content="noindex, nofollow" />\n  </head>'
          );
        res.status(404).setHeader('Content-Type', 'text/html').send(raw);
      } else {
        res.status(404).send('Page not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Local dev server running on http://0.0.0.0:${PORT}`);
  });
}

startDevServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
