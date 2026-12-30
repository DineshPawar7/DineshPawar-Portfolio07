import type { NextRequest } from 'next/server';
import { badRequest, guardAdminMutation, guardAdminRead, ok, readJson } from '@/lib/admin-api';
import { deletePost, getAdminPostById, updatePost } from '@/lib/blog';

export const dynamic = 'force-dynamic';

type Ctx = { params: { id: string } };

export async function GET(request: NextRequest, { params }: Ctx) {
  const authError = guardAdminRead(request);
  if (authError) return authError;

  try {
    const post = await getAdminPostById(params.id);
    if (!post) return badRequest('Post not found', 404);
    return ok({ post });
  } catch (error) {
    console.error('Admin post GET failed', error);
    return badRequest('Failed to load post', 500);
  }
}

export async function PUT(request: NextRequest, { params }: Ctx) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;

  const body = await readJson<Record<string, unknown>>(request);
  if (!body) return badRequest('Invalid JSON body');

  try {
    const result = await updatePost(params.id, {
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
    return ok({ post: result.post });
  } catch (error) {
    console.error('Admin post update failed', error);
    const message = error instanceof Error ? error.message : 'Failed to update post';
    if (message.toLowerCase().includes('duplicate key')) {
      return badRequest('A post with this slug already exists', 409);
    }
    return badRequest('Failed to update post', 500);
  }
}

export async function DELETE(request: NextRequest, { params }: Ctx) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;

  try {
    const result = await deletePost(params.id);
    if (!result.ok) return badRequest(result.error, result.status ?? 400);
    return ok({ ok: true });
  } catch (error) {
    console.error('Admin post delete failed', error);
    return badRequest('Failed to delete post', 500);
  }
}
