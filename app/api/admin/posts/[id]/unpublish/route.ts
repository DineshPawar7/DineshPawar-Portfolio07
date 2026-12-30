import type { NextRequest } from 'next/server';
import { badRequest, guardAdminMutation, ok } from '@/lib/admin-api';
import { setPostPublishState } from '@/lib/blog';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;

  try {
    const result = await setPostPublishState(params.id, false);
    if (!result.ok) return badRequest(result.error, result.status ?? 400);
    return ok({ post: result.post });
  } catch (error) {
    console.error('Unpublish post failed', error);
    return badRequest('Failed to unpublish post', 500);
  }
}
