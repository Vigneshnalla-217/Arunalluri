import type { IncomingMessage, ServerResponse } from 'http';
import { createConsultationEnquiry } from '../../server/firestoreStore.js';
import { getClientIp, readJsonBody, sendJson } from '../../server/http.js';
import { checkDistributedRateLimit } from '../../server/rateLimit.js';
import { normalizeIndianPhone, sanitizeServerText } from '../../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const clientIp = getClientIp(req);
  const rate = await checkDistributedRateLimit('consultation_create', clientIp, 10, 60_000);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    sendJson(res, 429, {
      error: `Please wait ${rate.retryAfterSec} seconds before submitting another request.`,
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req, 64 * 1024);
  } catch (err) {
    const status = (err as { status?: number })?.status || 400;
    sendJson(res, status, { error: 'Invalid request payload.' });
    return;
  }

  const name = sanitizeServerText(body.name, 80);
  const phoneRaw = sanitizeServerText(body.phone, 20).replace(/[^0-9+\-\s()]/g, '').trim();
  const phoneNormalized = normalizeIndianPhone(phoneRaw);
  const email = sanitizeServerText(body.email, 120);
  const matterId = sanitizeServerText(body.matterId, 40) || 'other';
  const matterLabel = sanitizeServerText(body.matterLabel, 120) || 'Legal Matter';
  const modeId = sanitizeServerText(body.modeId, 40) || 'chamber';
  const modeLabel = sanitizeServerText(body.modeLabel, 120) || 'Chamber Visit';
  const preferredTimeId = sanitizeServerText(body.preferredTimeId, 40) || 'evening';
  const preferredTimeLabel = sanitizeServerText(body.preferredTimeLabel, 120) || 'Evening';
  const preferredDate = sanitizeServerText(body.preferredDate, 20).replace(/[^0-9-]/g, '') || undefined;
  const description = sanitizeServerText(body.description, 600);
  const reminderOptIn = Boolean(body.reminderOptIn);
  const consentAccepted = body.consentAccepted === true;

  if (name.length < 2) {
    sendJson(res, 400, { error: 'Please enter your full name.' });
    return;
  }
  if (!phoneNormalized) {
    sendJson(res, 400, { error: 'Please enter a valid 10-digit Indian mobile number.' });
    return;
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    sendJson(res, 400, { error: 'Please enter a valid email address.' });
    return;
  }
  if (description.length < 10) {
    sendJson(res, 400, {
      error: 'Please provide a brief factual summary (at least 10 characters).',
    });
    return;
  }
  if (!consentAccepted) {
    sendJson(res, 400, {
      error: 'Please confirm the privacy and non-confidentiality notice before submitting.',
    });
    return;
  }

  try {
    const created = await createConsultationEnquiry({
      name,
      phone: phoneRaw,
      phoneNormalized,
      email: email || undefined,
      matterId,
      matterLabel,
      modeId,
      modeLabel,
      preferredTimeId,
      preferredTimeLabel,
      preferredDate,
      description,
      reminderOptIn,
      consentAccepted,
    });

    sendJson(res, created.duplicate ? 200 : 201, {
      ok: true,
      duplicate: created.duplicate,
      referenceCode: created.referenceCode,
      createdAt: created.createdAt,
    });
  } catch (err) {
    const errObj = err as { status?: number; message?: string };
    console.error('[CONSULTATIONS] Create failed:', errObj?.message || err);
    sendJson(res, errObj?.status || 500, {
      error: 'Unable to record consultation request right now. Please call or WhatsApp chambers directly.',
    });
  }
}
