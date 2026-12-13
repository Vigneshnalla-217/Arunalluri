import type { IncomingMessage, ServerResponse } from 'http';
import { listPublicContent } from '../../server/firestoreStore.ts';
import { sendJson } from '../../server/http.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse): Promise<void> {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const parsedUrl = new URL(req.url || '/', 'http://localhost');
  const isFresh = parsedUrl.searchParams.get('fresh') === '1';

  res.setHeader(
    'Cache-Control',
    isFresh ? 'no-store' : 'public, s-maxage=300, stale-while-revalidate=600'
  );

  if (req.method === 'HEAD') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end();
    return;
  }

  const data = await listPublicContent();
  sendJson(res, 200, data);
}
