import { getKvConfig, kvIncrWindow } from "@/lib/store";

interface RateBucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, RateBucket>();

export function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 15 * 60 * 1000
): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();

  if (buckets.size > 500) {
    for (const [entryKey, bucket] of buckets.entries()) {
      if (bucket.resetAt <= now) {
        buckets.delete(entryKey);
      }
    }
  }

  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, retryAfterSec: 0 };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSec: Math.ceil((current.resetAt - now) / 1000),
    };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: Math.max(limit - current.count, 0),
    retryAfterSec: 0,
  };
}

export async function checkRateLimitAsync(
  key: string,
  limit = 5,
  windowMs = 15 * 60 * 1000
): Promise<{ allowed: boolean; remaining: number; retryAfterSec: number }> {
  if (getKvConfig()) {
    try {
      const windowSec = Math.max(Math.ceil(windowMs / 1000), 1);
      const { count, ttlSec } = await kvIncrWindow(`rl:${key}`, windowSec);
      if (count > limit) {
        return { allowed: false, remaining: 0, retryAfterSec: ttlSec };
      }
      return {
        allowed: true,
        remaining: Math.max(limit - count, 0),
        retryAfterSec: 0,
      };
    } catch {
      // Fall back to process memory rather than blocking legitimate requests
    }
  }
  return checkRateLimit(key, limit, windowMs);
}
