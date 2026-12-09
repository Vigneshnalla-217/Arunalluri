import type { IncomingMessage, ServerResponse } from 'http';
import { lookupConsultationStatus } from '../../server/firestoreStore.js';
import { getClientIp, readJsonBody, sendJson } from '../../server/http.js';
import { checkDistributedRateLimit } from '../../server/rateLimit.js';
import { normalizeIndianPhone, sanitizeServerText } from '../../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const clientIp = getClientIp(req);
  const rate = await checkDistributedRateLimit('consultation_status', clientIp, 15, 60_000);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    sendJson(res, 429, {
      error: `Too many status checks. Please wait ${rate.retryAfterSec} seconds and try again.`,
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req, 16 * 1024);
  } catch (err) {
    const status = (err as { status?: number })?.status || 400;
    sendJson(res, status, { error: 'Invalid request body.' });
    return;
  }

  const referenceCode = sanitizeServerText(body.referenceCode, 40).toUpperCase().replace(/[^A-Z0-9-]/g, '');
  const phoneNormalized = normalizeIndianPhone(body.phone);

  if (!referenceCode || referenceCode.length < 6) {
    sendJson(res, 400, { error: 'Please enter a valid booking reference number.' });
    return;
  }
  if (!phoneNormalized) {
    sendJson(res, 400, { error: 'Please enter the 10-digit mobile number used during booking.' });
    return;
  }

  try {
    const found = await lookupConsultationStatus(referenceCode, phoneNormalized);
    if (!found) {
      sendJson(res, 404, {
        error: 'No matching consultation request found for that reference number and mobile number.',
      });
      return;
    }

    sendJson(res, 200, { ok: true, consultation: found });
  } catch (err) {
    const errObj = err as { status?: number; message?: string };
    console.error('[CONSULTATIONS STATUS] Lookup failed:', errObj?.message || err);
    sendJson(res, errObj?.status || 500, {
      error: 'Unable to check consultation status right now. Please contact chambers by phone.',
    });
  }
}
