import "server-only";

// In-memory, per-serverless-instance sliding window. Not a distributed limiter (would need something like
// Upstash Redis for that, real infra this project doesn't have set up), but Vercel keeps a small number of
// warm instances for a site at this traffic level, so this still meaningfully throttles a single bad actor
// instead of doing nothing at all. Same pragmatic tradeoff as the in-memory caches elsewhere in this codebase.
const buckets = new Map();

// Prunes on every call instead of a separate interval, keeps the map from growing unbounded over a long
// server lifetime without needing a background timer.
function prune(now) {
  for (const [key, hits] of buckets) {
    const fresh = hits.filter((t) => now - t < 5 * 60 * 1000);
    if (fresh.length === 0) buckets.delete(key);
    else buckets.set(key, fresh);
  }
}

// Returns true if this key is currently over its limit. Call this before doing the real work, not after.
export function isRateLimited(key, limit, windowMs) {
  const now = Date.now();
  if (Math.random() < 0.01) prune(now);

  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    return true;
  }

  hits.push(now);
  buckets.set(key, hits);
  return false;
}

// Vercel's edge appends the real connecting IP as the LAST entry in x-forwarded-for, anything before that
// is client-supplied and trivially spoofable, request.ip isn't populated on this runtime.
export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (!forwarded) return "unknown";
  const parts = forwarded.split(",");
  return parts[parts.length - 1].trim();
}

// A Server Action is just a POST endpoint with no UI in front of it, a signed-in user (or a stolen/scripted
// session) can call addWatchlistTicker/addAlertAction/buyPositionAction directly at machine speed, each one
// a DB write plus a getQuote() that's a real Yahoo/Finnhub call on any ticker not already warm in cache.
// One shared bucket per user across every mutation, not per action, so spreading calls across watchlist/
// alerts/portfolio doesn't dodge it.
export function isMutationRateLimited(userId) {
  return isRateLimited(`mutate:${userId}`, 30, 60 * 1000);
}
