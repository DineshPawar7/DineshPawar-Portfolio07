type Bucket = {
  count: number;
  resetAt: number;
};

type Store = Map<string, Bucket>;

declare global {
  // eslint-disable-next-line no-var
  var __rateLimitStore: Store | undefined;
}

const store: Store = global.__rateLimitStore ?? new Map<string, Bucket>();
global.__rateLimitStore = store;

export function rateLimit(options: {
  key: string;
  limit: number;
  windowMs: number;
}): { ok: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const existing = store.get(options.key);

  if (!existing || existing.resetAt <= now) {
    const bucket = { count: 1, resetAt: now + options.windowMs };
    store.set(options.key, bucket);
    return { ok: true, remaining: options.limit - 1, resetAt: bucket.resetAt };
  }

  if (existing.count >= options.limit) {
    return { ok: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  store.set(options.key, existing);
  return { ok: true, remaining: options.limit - existing.count, resetAt: existing.resetAt };
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const real = request.headers.get('x-real-ip');
  if (real) return real.trim();
  return 'unknown';
}
