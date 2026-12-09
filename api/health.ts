import type { IncomingMessage, ServerResponse } from 'http';
import { isGeminiKeyConfigured } from '../server/gemini.js';
import { sendJson } from '../server/http.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method && req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  sendJson(res, 200, {
    ok: true,
    status: 'healthy',
    aiAvailable: isGeminiKeyConfigured(),
    timestamp: new Date().toISOString(),
  });
}
