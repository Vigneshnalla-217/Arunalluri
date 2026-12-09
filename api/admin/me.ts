import type { IncomingMessage, ServerResponse } from 'http';
import { authenticateAdminRequest } from '../../server/auth.js';
import { sendJson } from '../../server/http.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method && req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const admin = await authenticateAdminRequest(req, res);
  if (!admin) return;

  sendJson(res, 200, {
    ok: true,
    authorized: true,
    customClaimGranted: admin.customClaimGranted,
  });
}
