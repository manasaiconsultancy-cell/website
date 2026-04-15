/**
 * Simple in-memory rate limiter for Cloudflare Workers edge runtime.
 *
 * Resets on cold starts — this is acceptable for a consultancy site
 * with low API traffic. For high-traffic apps, use Upstash Redis instead.
 */

const requests = new Map<string, number[]>();

// Clean up stale entries every 5 minutes to prevent memory leaks
const CLEANUP_INTERVAL = 5 * 60 * 1000;
let lastCleanup = Date.now();

function cleanup(windowMs: number) {
  const now = Date.now();
  if (now - lastCleanup < CLEANUP_INTERVAL) return;

  lastCleanup = now;
  for (const [key, timestamps] of requests.entries()) {
    const valid = timestamps.filter((t) => t > now - windowMs);
    if (valid.length === 0) {
      requests.delete(key);
    } else {
      requests.set(key, valid);
    }
  }
}

type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: number;
};

/**
 * Check if a request should be rate-limited.
 *
 * @param identifier - Unique key (usually IP address)
 * @param maxRequests - Maximum requests allowed in the window
 * @param windowMs - Time window in milliseconds
 */
export function rateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60 * 60 * 1000 // 1 hour default
): RateLimitResult {
  cleanup(windowMs);

  const now = Date.now();
  const timestamps = (requests.get(identifier) || []).filter(
    (t) => t > now - windowMs
  );

  const remaining = Math.max(0, maxRequests - timestamps.length);
  const resetAt = timestamps.length > 0 ? timestamps[0] + windowMs : now + windowMs;

  if (timestamps.length >= maxRequests) {
    return { success: false, remaining: 0, resetAt };
  }

  timestamps.push(now);
  requests.set(identifier, timestamps);

  return { success: true, remaining: remaining - 1, resetAt };
}
