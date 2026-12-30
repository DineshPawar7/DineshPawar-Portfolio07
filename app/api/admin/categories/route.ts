import type { NextRequest } from 'next/server';
import { dbConnect } from '@/lib/mongoose';
import { Category } from '@/lib/models/Category';
import { badRequest, guardAdminMutation, guardAdminRead, ok, readJson } from '@/lib/admin-api';
import { POST_CATEGORIES } from '@/lib/blog-constants';
import { normalizeSlug } from '@/lib/blog-utils';

export const dynamic = 'force-dynamic';

async function ensureDefaults() {
  const count = await Category.countDocuments();
  if (count > 0) return;
  await Category.insertMany(
    POST_CATEGORIES.map((name) => ({ name, slug: normalizeSlug(name) })),
    { ordered: false },
  ).catch(() => undefined);
}

export async function GET(request: NextRequest) {
  const authError = guardAdminRead(request);
  if (authError) return authError;
  try {
    await dbConnect();
    await ensureDefaults();
    const docs = await Category.find().sort({ name: 1 }).lean<{ _id: unknown; name: string; slug: string }[]>();
    return ok({ categories: docs.map((d) => ({ id: String(d._id), name: d.name, slug: d.slug })) });
  } catch (error) {
    console.error('Categories GET failed', error);
    return badRequest('Failed to load categories', 500);
  }
}

export async function POST(request: NextRequest) {
  const authError = guardAdminMutation(request);
  if (authError) return authError;
  const body = await readJson<{ name?: string }>(request);
  const name = typeof body?.name === 'string' ? body.name.trim().slice(0, 60) : '';
  if (!name) return badRequest('Category name is required');
  try {
    await dbConnect();
    const slug = normalizeSlug(name);
    const doc = await Category.create({ name, slug });
    return ok({ category: { id: String(doc._id), name: doc.name, slug: doc.slug } }, 201);
  } catch (error) {
    console.error('Category create failed', error);
    return badRequest('Category already exists or could not be created', 409);
  }
}
