import type { IncomingMessage, ServerResponse } from 'http';
import { listPublicGallery } from '../../server/firestoreStore.js';
import { sendJson } from '../../server/http.js';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method && req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  res.setHeader('Cache-Control', 'no-store');
  const data = await listPublicGallery();
  sendJson(res, 200, data);
}
