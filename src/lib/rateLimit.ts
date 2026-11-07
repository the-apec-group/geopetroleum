const buckets = new Map<string, number[]>();
const MAX_TRACKED_IPS = 2000;

export function checkRateLimit(
  ip: string,
  maxRequests = 3,
  windowMs = 60_000,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const windowStart = now - windowMs;

  if (buckets.size > MAX_TRACKED_IPS) {
    for (const [key, timestamps] of buckets) {
      const recent = timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        buckets.delete(key);
      } else {
        buckets.set(key, recent);
      }
    }
  }

  const existing = buckets.get(ip) ?? [];
  const recent = existing.filter((t) => t > windowStart);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000),
    );
    buckets.set(ip, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  buckets.set(ip, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

