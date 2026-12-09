import type { IncomingMessage, ServerResponse } from 'http';
import { getAdminAuth, hasServiceAccountCredentials } from './firebaseAdmin.js';

export interface VerifiedAdminUser {
  uid: string;
  customClaimGranted: boolean;
}

function parseAdminEmailsEnv(): Set<string> {
  const raw = process.env.ADMIN_EMAILS ?? '';
  const set = new Set<string>();
  for (const part of raw.split(',')) {
    const normalized = part.trim().toLowerCase();
    if (normalized) {
      set.add(normalized);
    }
  }
  return set;
}

export function isServerAdminListConfigured(): boolean {
  return parseAdminEmailsEnv().size > 0;
}

let warnedMissingAdminEmails = false;

export async function verifyAdminToken(idToken: string): Promise<VerifiedAdminUser> {
  const allowed = parseAdminEmailsEnv();
  if (allowed.size === 0) {
    if (!warnedMissingAdminEmails) {
      warnedMissingAdminEmails = true;
      console.warn('[ADMIN AUTH] ADMIN_EMAILS environment variable is not configured; denying admin sign-ins.');
    }
    const err = new Error('Access denied');
    (err as Error & { status?: number; code?: string }).status = 403;
    (err as Error & { status?: number; code?: string }).code = 'ACCESS_DENIED';
    throw err;
  }

  const adminAuth = getAdminAuth();
  const decoded = await adminAuth.verifyIdToken(idToken, false);
  const email = typeof decoded.email === 'string' ? decoded.email.trim().toLowerCase() : '';
  const emailVerified = decoded.email_verified === true;

  if (!emailVerified || !email || !allowed.has(email)) {
    const err = new Error('Access denied');
    (err as Error & { status?: number; code?: string }).status = 403;
    (err as Error & { status?: number; code?: string }).code = 'ACCESS_DENIED';
    throw err;
  }

  let customClaimGranted = decoded.admin === true;
  if (!customClaimGranted && hasServiceAccountCredentials()) {
    try {
      const userRecord = await adminAuth.getUser(decoded.uid);
      const currentClaims = (userRecord.customClaims ?? {}) as Record<string, unknown>;
      if (currentClaims.admin !== true) {
        await adminAuth.setCustomUserClaims(decoded.uid, {
          ...currentClaims,
          admin: true,
        });
      }
      customClaimGranted = true;
    } catch (claimErr) {
      console.warn('[ADMIN AUTH] Unable to set custom claim:', claimErr);
    }
  }

  return {
    uid: decoded.uid,
    customClaimGranted,
  };
}

function sendJsonError(res: ServerResponse, status: number, body: Record<string, unknown>): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

export async function authenticateAdminRequest(
  req: IncomingMessage,
  res: ServerResponse
): Promise<VerifiedAdminUser | null> {
  const rawAuth = req.headers.authorization;
  const authHeader = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    sendJsonError(res, 401, { error: 'Authentication required.' });
    return null;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    sendJsonError(res, 401, { error: 'Authentication required.' });
    return null;
  }

  try {
    return await verifyAdminToken(token);
  } catch (err: unknown) {
    const errObj = err as { status?: number; code?: string; message?: string };
    if (errObj?.status === 403 || errObj?.code === 'ACCESS_DENIED') {
      sendJsonError(res, 403, { error: 'Access denied' });
      return null;
    }

    if (errObj?.code === 'auth/id-token-expired') {
      sendJsonError(res, 401, { error: 'Session expired. Please sign in again.' });
      return null;
    }

    if (
      errObj?.code === 'app/network-error' ||
      errObj?.message?.includes('Fetching public keys')
    ) {
      sendJsonError(res, 503, {
        error: 'Authentication verification service is temporarily unavailable.',
      });
      return null;
    }

    sendJsonError(res, 401, { error: 'Authentication failed. Please sign in again.' });
    return null;
  }
}
