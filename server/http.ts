import type { IncomingMessage, ServerResponse } from 'http';

export function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export function getClientIp(req: IncomingMessage): string {
  const xff = req.headers['x-forwarded-for'];
  const headerVal = Array.isArray(xff) ? xff[0] : xff;
  if (headerVal) {
    const first = headerVal.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.socket?.remoteAddress || 'unknown';
}

export function getQueryParams(req: IncomingMessage): URLSearchParams {
  const rawUrl = req.url || '/';
  const queryIdx = rawUrl.indexOf('?');
  if (queryIdx === -1) return new URLSearchParams();
  return new URLSearchParams(rawUrl.slice(queryIdx + 1));
}

export function getPathSegments(req: IncomingMessage): string[] {
  const rawUrl = req.url || '/';
  const pathOnly = rawUrl.split('?')[0] || '/';
  return pathOnly.split('/').filter(Boolean);
}

export async function readJsonBody(
  req: IncomingMessage,
  maxBytes = 128 * 1024
): Promise<Record<string, unknown>> {
  const reqWithBody = req as IncomingMessage & { body?: unknown };
  if (reqWithBody.body && typeof reqWithBody.body === 'object' && !Buffer.isBuffer(reqWithBody.body)) {
    return reqWithBody.body as Record<string, unknown>;
  }
  if (typeof reqWithBody.body === 'string') {
    if (Buffer.byteLength(reqWithBody.body, 'utf8') > maxBytes) {
      const err = new Error('Payload too large');
      (err as Error & { status?: number }).status = 413;
      throw err;
    }
    return reqWithBody.body.trim() ? (JSON.parse(reqWithBody.body) as Record<string, unknown>) : {};
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      total += buf.length;
      if (total > maxBytes) {
        const err = new Error('Payload too large');
        (err as Error & { status?: number }).status = 413;
        req.destroy();
        reject(err);
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw) as Record<string, unknown>);
      } catch {
        const err = new Error('Malformed JSON');
        (err as Error & { status?: number }).status = 400;
        reject(err);
      }
    });

    req.on('error', reject);
  });
}
