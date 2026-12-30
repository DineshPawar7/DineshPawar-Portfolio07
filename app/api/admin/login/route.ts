import { NextResponse, type NextRequest } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminConfigured,
  sessionCookieOptions,
  verifyPassword,
} from '@/lib/admin-auth';
import { getClientIp, rateLimit } from '@/lib/rate-limit';
import { readJson, badRequest } from '@/lib/admin-api';

export const dynamic = 'force-dynamic';

type Body = { password?: string };

export async function POST(request: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: 'Admin login is not configured. Set ADMIN_PASSWORD in the environment.' },
      { status: 503 },
    );
  }

  const ip = getClientIp(request);
  const limit = rateLimit({ key: `admin-login:${ip}`, limit: 10, windowMs: 15 * 60 * 1000 });
  if (!limit.ok) {
    return NextResponse.json(
      { error: 'Too many login attempts. Try again later.' },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
        },
      },
    );
  }

  const body = await readJson<Body>(request);
  const password = typeof body?.password === 'string' ? body.password : '';
  if (!password) return badRequest('Password is required');

  if (!verifyPassword(password)) {
    return NextResponse.json({ error: 'Incorrect password' }, { status: 401 });
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json({ error: 'Could not create session' }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, sessionCookieOptions());
  return response;
}
