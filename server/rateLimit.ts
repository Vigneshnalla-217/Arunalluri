import crypto from 'crypto';
import { getAdminDb, hasServiceAccountCredentials } from './firebaseAdmin.js';

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const fallbackMemoryBuckets = new Map<string, MemoryBucket>();

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSec: number;
}

function hashIpBucket(scope: string, ip: string): string {
  const digest = crypto.createHash('sha256').update(`${scope}:${ip}`).digest('hex').slice(0, 32);
  return `${scope}_${digest}`;
}

function checkMemoryRateLimit(key: string, maxRequests: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  if (fallbackMemoryBuckets.size > 1500) {
    for (const [k, v] of fallbackMemoryBuckets.entries()) {
      if (v.resetAt <= now) fallbackMemoryBuckets.delete(k);
    }
  }
  const existing = fallbackMemoryBuckets.get(key);
  if (!existing || existing.resetAt <= now) {
    fallbackMemoryBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export async function checkDistributedRateLimit(
  scope: string,
  ip: string,
  maxRequests: number,
  windowMs: number
): Promise<RateLimitResult> {
  const bucketId = hashIpBucket(scope, ip || 'unknown');

  if (!hasServiceAccountCredentials()) {
    return checkMemoryRateLimit(bucketId, maxRequests, windowMs);
  }

  try {
    const db = getAdminDb();
    const docRef = db.collection('rate_limits').doc(bucketId);
    const now = Date.now();

    return await db.runTransaction(async (tx) => {
      const snap = await tx.get(docRef);
      const data = snap.exists ? (snap.data() as { count?: number; resetAt?: number }) : null;

      if (!data || typeof data.resetAt !== 'number' || data.resetAt <= now) {
        tx.set(docRef, {
          scope,
          count: 1,
          resetAt: now + windowMs,
          updatedAtIso: new Date(now).toISOString(),
        });
        return { allowed: true, retryAfterSec: 0 };
      }

      const currentCount = typeof data.count === 'number' ? data.count : 0;
      if (currentCount >= maxRequests) {
        return {
          allowed: false,
          retryAfterSec: Math.max(1, Math.ceil((data.resetAt - now) / 1000)),
        };
      }

      tx.set(
        docRef,
        {
          scope,
          count: currentCount + 1,
          resetAt: data.resetAt,
          updatedAtIso: new Date(now).toISOString(),
        },
        { merge: true }
      );
      return { allowed: true, retryAfterSec: 0 };
    });
  } catch (err) {
    console.warn('[RATE LIMIT] Falling back to local limiter:', (err as Error)?.message || err);
    return checkMemoryRateLimit(bucketId, maxRequests, windowMs);
  }
}
