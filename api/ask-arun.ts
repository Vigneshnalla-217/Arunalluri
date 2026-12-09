import type { IncomingMessage, ServerResponse } from 'http';
import { generateAskArunReply } from '../server/gemini.js';
import { getClientIp, readJsonBody, sendJson } from '../server/http.js';
import { checkDistributedRateLimit } from '../server/rateLimit.js';
import { sanitizeServerText } from '../server/validation.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const clientIp = getClientIp(req);
  const rate = await checkDistributedRateLimit('ask_arun', clientIp, 20, 60_000);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    sendJson(res, 429, {
      error: `Too many questions sent in a short window. Please wait ${rate.retryAfterSec} seconds and try again, or contact the chambers directly.`,
    });
    return;
  }

  let body: Record<string, unknown>;
  try {
    body = await readJsonBody(req, 128 * 1024);
  } catch (err) {
    const status = (err as { status?: number })?.status || 400;
    sendJson(res, status, { error: 'Invalid request body.' });
    return;
  }

  const userMessage = sanitizeServerText(body.message, 800);
  if (!userMessage) {
    sendJson(res, 400, { error: 'Please enter a legal or procedural question before sending.' });
    return;
  }

  const lang = body.lang === 'te' ? 'te' : 'en';
  const history: Array<{ role: 'user' | 'model'; text: string }> = [];
  if (Array.isArray(body.history)) {
    for (const item of body.history.slice(-10)) {
      if (!item || typeof item !== 'object') continue;
      const turn = item as { role?: unknown; text?: unknown };
      const role = turn.role === 'model' ? 'model' : turn.role === 'user' ? 'user' : null;
      const text = sanitizeServerText(turn.text, 1500);
      if (role && text) {
        history.push({ role, text });
      }
    }
  }

  const result = await generateAskArunReply({ message: userMessage, history, lang });
  if (!result.ok) {
    const failed = result as { ok: false; status: number; code?: string; message: string };
    sendJson(res, failed.status, { error: failed.message, code: failed.code });
    return;
  }

  sendJson(res, 200, { reply: result.reply });
}
