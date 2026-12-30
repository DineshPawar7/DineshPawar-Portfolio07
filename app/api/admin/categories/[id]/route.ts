import type { NextRequest } from 'next/server';
import { dbConnect } from '@/lib/mongoose';
import { Category } from '@/lib/models/Category';
import { Post } from '@/lib/models/Post';
import { badRequest, guardAdminMutation, ok, readJson } from '@/lib/admin-api';
import { normalizeSlug } from '@/lib/blog-utils';

export const dynamic = 'force-dynamic';

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;
  if (!params.id.match(/^[a-fA-F0-9]{24}$/)) return badRequest('Invalid category id');
  const body = await readJson<{ name?: string }>(request);
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 60) : '';
  if (!name) return badRequest('Category name is required');

  try {
    await dbConnect();
    const existing = await Category.findById(params.id);
    if (!existing) return badRequest('Category not found', 404);
    const oldName = existing.name;
    existing.name = name;
    existing.slug = normalizeSlug(name);
    await existing.save();
    // Keep existing posts readable by updating their stored category name.
    if (oldName !== name) {
      await Post.updateMany({ category: oldName }, { $set: { category: name } });
    }
    return ok({ category: { id: String(existing._id), name: existing.name, slug: existing.slug } });
  } catch (error) {
    console.error('Category update failed', error);
    return badRequest('Failed to update category', 500);
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;
  if (!params.id.match(/^[a-fA-F0-9]{24}$/)) return badRequest('Invalid category id');
  try {
    await dbConnect();
    const existing = await Category.findById(params.id).lean<{ name: string }>();
    if (!existing) return badRequest('Category not found', 404);
    const inUse = await Post.countDocuments({ category: existing.name });
    if (inUse > 0) {
      return badRequest('Category is used by existing posts. Reassign those posts first.', 409);
    }
    await Category.findByIdAndDelete(params.id);
    return ok({ ok: true });
  } catch (error) {
    console.error('Category delete failed', error);
    return badRequest('Failed to delete category', 500);
  }
}
