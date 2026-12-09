import type { IncomingMessage, ServerResponse } from 'http';
import { authenticateAdminRequest } from '../../server/auth.js';
import {
  deleteArticleRecord,
  deleteFaqRecord,
  upsertArticleRecord,
  upsertFaqRecord,
} from '../../server/firestoreStore.js';
import { getPathSegments, getQueryParams, readJsonBody, sendJson } from '../../server/http.js';
import { sanitizeSafeId, sanitizeServerText, sanitizeSlug } from '../../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const admin = await authenticateAdminRequest(req, res);
  if (!admin) return;

  const query = getQueryParams(req);
  const segments = getPathSegments(req);

  let kind = query.get('kind') || '';
  let targetId = query.get('id') || '';

  if (!kind) {
    if (segments.includes('articles')) {
      kind = 'articles';
      const idx = segments.indexOf('articles');
      targetId = segments[idx + 1] || '';
    } else if (segments.includes('faqs')) {
      kind = 'faqs';
      const idx = segments.indexOf('faqs');
      targetId = segments[idx + 1] || '';
    }
  }

  try {
    if (kind === 'articles') {
      if (req.method === 'POST') {
        const body = await readJsonBody(req, 128 * 1024);
        const titleEn = sanitizeServerText(body.titleEn, 180);
        const slug = sanitizeSlug(body.slug, titleEn);
        const categoryEn = sanitizeServerText(body.categoryEn, 80) || 'Legal Procedure';
        const categoryTe = sanitizeServerText(body.categoryTe, 120) || categoryEn;
        const titleTe = sanitizeServerText(body.titleTe, 240) || titleEn;
        const summaryEn = sanitizeServerText(body.summaryEn, 600);
        const summaryTe = sanitizeServerText(body.summaryTe, 800) || summaryEn;
        const bodyEn = sanitizeServerText(body.bodyEn, 8000);
        const bodyTe = sanitizeServerText(body.bodyTe, 10000) || bodyEn;
        const publishedLabel =
          sanitizeServerText(body.publishedLabel, 40) || new Date().toISOString().slice(0, 10);
        const readTime = sanitizeServerText(body.readTime, 40) || '4 min read';

        if (!slug || titleEn.length < 3 || summaryEn.length < 10 || bodyEn.length < 15) {
          sendJson(res, 400, { error: 'Article title, summary, and content are required.' });
          return;
        }

        const article = await upsertArticleRecord(
          {
            slug,
            categoryEn,
            categoryTe,
            titleEn,
            titleTe,
            summaryEn,
            summaryTe,
            bodyEn,
            bodyTe,
            publishedLabel,
            readTime,
          },
          admin.uid
        );
        sendJson(res, 201, { ok: true, article });
        return;
      }

      if (req.method === 'DELETE') {
        const slug = sanitizeSlug(targetId);
        if (!slug) {
          sendJson(res, 400, { error: 'Article slug is required.' });
          return;
        }
        const deleted = await deleteArticleRecord(slug, admin.uid);
        if (!deleted) {
          sendJson(res, 404, { error: 'Custom article not found.' });
          return;
        }
        sendJson(res, 200, { ok: true });
        return;
      }
    }

    if (kind === 'faqs') {
      if (req.method === 'POST') {
        const body = await readJsonBody(req, 64 * 1024);
        const id = sanitizeSafeId(body.id, 100) || `faq-${Date.now()}`;
        const areaTitleEn = sanitizeServerText(body.areaTitleEn, 120) || 'General Practice';
        const questionEn = sanitizeServerText(body.questionEn, 300);
        const questionTe = sanitizeServerText(body.questionTe, 400) || questionEn;
        const answerEn = sanitizeServerText(body.answerEn, 1500);
        const answerTe = sanitizeServerText(body.answerTe, 2000) || answerEn;

        if (questionEn.length < 5 || answerEn.length < 5) {
          sendJson(res, 400, { error: 'Question and answer are required.' });
          return;
        }

        const faq = await upsertFaqRecord(
          { id, areaTitleEn, questionEn, questionTe, answerEn, answerTe },
          admin.uid
        );
        sendJson(res, 201, { ok: true, faq });
        return;
      }

      if (req.method === 'DELETE') {
        const id = sanitizeSafeId(targetId, 100);
        if (!id) {
          sendJson(res, 400, { error: 'FAQ ID is required.' });
          return;
        }
        const deleted = await deleteFaqRecord(id, admin.uid);
        if (!deleted) {
          sendJson(res, 404, { error: 'FAQ not found.' });
          return;
        }
        sendJson(res, 200, { ok: true });
        return;
      }
    }

    sendJson(res, 404, { error: 'Content endpoint not found.' });
  } catch (err) {
    const errObj = err as { status?: number; message?: string };
    console.error('[ADMIN CONTENT] Error:', errObj?.message || err);
    sendJson(res, errObj?.status || 500, { error: 'Unable to update website content.' });
  }
}
