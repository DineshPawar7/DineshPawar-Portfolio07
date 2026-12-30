import { NextResponse, type NextRequest } from 'next/server';
import { requireAdminApi, requireSameOrigin } from '@/lib/admin-auth';

export async function readJson<T>(request: NextRequest): Promise<T | null> {
  try {
    return (await request.json()) as T;
  } catch {
    return null;
  }
}

export function guardAdminMutation(request: NextRequest): NextResponse | null {
  const originError = requireSameOrigin(request);
  if (originError) return originError;
  return requireAdminApi(request);
}

export function guardAdminRead(request: NextRequest): NextResponse | null {
  return requireAdminApi(request);
}

export function badRequest(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function ok<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}
