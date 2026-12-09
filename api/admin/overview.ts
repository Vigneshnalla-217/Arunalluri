import type { IncomingMessage, ServerResponse } from 'http';
import { authenticateAdminRequest } from '../../server/auth.js';
import { appendActivityLog, getAdminOverviewData } from '../../server/firestoreStore.js';
import { readJsonBody, sendJson } from '../../server/http.js';
import { sanitizeServerText } from '../../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const admin = await authenticateAdminRequest(req, res);
  if (!admin) return;

  if (req.method === 'GET') {
    try {
      const overview = await getAdminOverviewData();
      sendJson(res, 200, {
        ok: true,
        ...overview,
      });
    } catch (err) {
      const errObj = err as { status?: number; message?: string };
      console.error('[ADMIN OVERVIEW] Failed:', errObj?.message || err);
      sendJson(res, errObj?.status || 500, {
        error: 'Unable to load dashboard data right now.',
      });
    }
    return;
  }

  if (req.method === 'POST') {
    let body: Record<string, unknown>;
    try {
      body = await readJsonBody(req, 32 * 1024);
    } catch {
      sendJson(res, 400, { error: 'Invalid request body.' });
      return;
    }

    const action = sanitizeServerText(body.action, 120);
    const target = sanitizeServerText(body.target, 200);
    const detail = sanitizeServerText(body.detail, 400) || undefined;
    if (!action || !target) {
      sendJson(res, 400, { error: 'Action and target are required.' });
      return;
    }

    try {
      const entry = await appendActivityLog(admin.uid, action, target, detail);
      sendJson(res, 201, { ok: true, entry });
    } catch (err) {
      console.error('[ADMIN ACTIVITY] Failed:', err);
      sendJson(res, 500, { error: 'Unable to record activity log.' });
    }
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed.' });
}
