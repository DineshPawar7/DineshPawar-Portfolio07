import { NextResponse, type NextRequest } from 'next/server';
import { getSessionFromRequest, isAdminConfigured } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  return NextResponse.json({
    authenticated: getSessionFromRequest(request),
    configured: isAdminConfigured(),
  });
}
