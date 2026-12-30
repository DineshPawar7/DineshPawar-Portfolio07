import type { NextRequest } from 'next/server';
import { badRequest, guardAdminMutation, guardAdminRead, ok, readJson } from '@/lib/admin-api';
import { createPost, getAdminPosts } from '@/lib/blog';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const authError = guardAdminRead(request);
  if (authError) return authError;

  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get('page') || '1');
  const limit = Number(searchParams.get('limit') || '20');
  const category = searchParams.get('category') || undefined;
  const status = searchParams.get('status') || undefined;
  const q = searchParams.get('q') || undefined;

  try {
    const result = await getAdminPosts({ page, limit, category, status, q });
    return ok(result);
  } catch (error) {
    console.error('Admin posts GET failed', error);
    return badRequest('Failed to load posts', 500);
  }
}

export async function POST(request: NextRequest) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;

  const body = await readJson<Record<string, unknown>>(request);
  if (!body) return badRequest('Invalid JSON body');

  try {
    const result = await createPost({
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      category: body.category,
      featuredImage: body.featuredImage,
      seoTitle: body.seoTitle,
      seoDescription: body.seoDescription,
      status: body.status,
    });
    if (!result.ok) return badRequest(result.error, result.status ?? 400);
    return ok({ post: result.post }, 201);
  } catch (error) {
    console.error('Admin post create failed', error);
    const message = error instanceof Error ? error.message : 'Failed to create post';
    if (message.toLowerCase().includes('duplicate key')) {
      return badRequest('A post with this slug already exists', 409);
    }
    return badRequest('Failed to create post', 500);
  }
}
