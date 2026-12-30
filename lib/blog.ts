import { dbConnect } from '@/lib/mongoose';
import { Post, type PostDocument, POST_CATEGORIES } from '@/lib/models/Post';
import { cleanOptionalUrl, cleanString, isValidCategory, isValidStatus, makeExcerpt, normalizeSlug, slugify } from '@/lib/blog-utils';

export type PublicPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  status: 'draft' | 'published';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type PostListResult = {
  posts: PublicPost[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export function serializePost(doc: PostDocument): PublicPost {
  return {
    id: String(doc._id),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt || makeExcerpt(doc.content),
    content: doc.content,
    category: doc.category,
    featuredImage: doc.featuredImage || '',
    seoTitle: doc.seoTitle || '',
    seoDescription: doc.seoDescription || '',
    status: doc.status,
    publishedAt: doc.publishedAt ? new Date(doc.publishedAt).toISOString() : null,
    createdAt: new Date(doc.createdAt).toISOString(),
    updatedAt: new Date(doc.updatedAt).toISOString(),
  };
}

export function serializePublicPost(doc: PostDocument): Omit<PublicPost, never> {
  const post = serializePost(doc);
  // keep content for individual page; listing callers can drop it
  return post;
}

export async function getPublishedPosts(options?: {
  page?: number;
  limit?: number;
  category?: string;
}): Promise<PostListResult> {
  await dbConnect();
  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.min(24, Math.max(1, options?.limit ?? 9));
  const filter: Record<string, unknown> = { status: 'published' };
  if (options?.category && isValidCategory(options.category)) {
    filter.category = options.category;
  }

  const [docs, total] = await Promise.all([
    Post.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean<PostDocument[]>(),
    Post.countDocuments(filter),
  ]);

  return {
    posts: docs.map((doc) => serializePublicPost(doc as unknown as PostDocument)),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getPublishedPostBySlug(slug: string): Promise<PublicPost | null> {
  await dbConnect();
  const doc = await Post.findOne({ slug: normalizeSlug(slug), status: 'published' }).lean<PostDocument>();
  if (!doc) return null;
  return serializePublicPost(doc as unknown as PostDocument);
}

export async function getAdjacentPublishedPosts(post: { publishedAt: string | null; createdAt: string; id: string }) {
  await dbConnect();
  const anchor = post.publishedAt ? new Date(post.publishedAt) : new Date(post.createdAt);

  const [previous, next] = await Promise.all([
    // older
    Post.findOne({
      status: 'published',
      _id: { $ne: post.id },
      $or: [
        { publishedAt: { $lt: anchor } },
        { publishedAt: anchor, createdAt: { $lt: new Date(post.createdAt) } },
      ],
    })
      .sort({ publishedAt: -1, createdAt: -1 })
      .select('title slug')
      .lean<{ _id: unknown; title: string; slug: string }>(),
    // newer
    Post.findOne({
      status: 'published',
      _id: { $ne: post.id },
      $or: [
        { publishedAt: { $gt: anchor } },
        { publishedAt: anchor, createdAt: { $gt: new Date(post.createdAt) } },
      ],
    })
      .sort({ publishedAt: 1, createdAt: 1 })
      .select('title slug')
      .lean<{ _id: unknown; title: string; slug: string }>(),
  ]);

  return {
    previous: previous ? { title: previous.title, slug: previous.slug } : null,
    next: next ? { title: next.title, slug: next.slug } : null,
  };
}

export async function getRelatedPublishedPosts(post: { id: string; category: string; slug: string }, limit = 3) {
  await dbConnect();
  const docs = await Post.find({
    status: 'published',
    _id: { $ne: post.id },
    category: post.category,
  })
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(limit)
    .select('title slug excerpt category publishedAt createdAt content')
    .lean<PostDocument[]>();
  return docs.map((doc) => serializePublicPost(doc as unknown as PostDocument));
}

export async function getAllPublishedPostsForSitemap() {
  await dbConnect();
  const docs = await Post.find({ status: 'published' })
    .sort({ publishedAt: -1, createdAt: -1 })
    .select('slug updatedAt publishedAt')
    .lean<{ slug: string; updatedAt: Date; publishedAt: Date | null }[]>();
  return docs.map((d) => ({
    slug: d.slug,
    updatedAt: d.updatedAt,
    publishedAt: d.publishedAt,
  }));
}

export async function getAdminPosts(options?: {
  page?: number;
  limit?: number;
  category?: string;
  status?: string;
  q?: string;
}): Promise<PostListResult & { counts: { total: number; published: number; drafts: number } }> {
  await dbConnect();
  const page = Math.max(1, options?.page ?? 1);
  const limit = Math.min(50, Math.max(1, options?.limit ?? 20));
  const filter: Record<string, unknown> = {};
  if (options?.category && isValidCategory(options.category)) filter.category = options.category;
  if (options?.status && isValidStatus(options.status)) filter.status = options.status;
  if (options?.q) {
    const q = options.q.trim().slice(0, 120);
    if (q) {
      filter.title = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }
  }

  const [docs, total, published, drafts] = await Promise.all([
    Post.find(filter)
      .sort({ updatedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean<PostDocument[]>(),
    Post.countDocuments(filter),
    Post.countDocuments({ status: 'published' }),
    Post.countDocuments({ status: 'draft' }),
  ]);

  return {
    posts: docs.map((d) => serializePost(d as unknown as PostDocument)),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    counts: { total: published + drafts, published, drafts },
  };
}

export async function getAdminPostById(id: string): Promise<PublicPost | null> {
  await dbConnect();
  if (!id || !id.match(/^[a-fA-F0-9]{24}$/)) return null;
  const doc = await Post.findById(id).lean<PostDocument>();
  if (!doc) return null;
  return serializePost(doc as unknown as PostDocument);
}

export type PostInput = {
  title: unknown;
  slug?: unknown;
  excerpt?: unknown;
  content: unknown;
  category?: unknown;
  featuredImage?: unknown;
  seoTitle?: unknown;
  seoDescription?: unknown;
  status?: unknown;
};

export function validatePostInput(input: PostInput): { ok: true; data: Omit<PublicPost, 'id' | 'createdAt' | 'updatedAt' | 'publishedAt'> & { publishedAt?: Date | null } } | { ok: false; error: string } {
  const title = cleanString(input.title, 180);
  const content = cleanString(input.content, 100000);
  const excerpt = cleanString(input.excerpt, 320);
  const seoTitle = cleanString(input.seoTitle, 180);
  const seoDescription = cleanString(input.seoDescription, 320);
  const featuredImage = cleanOptionalUrl(input.featuredImage);
  const categoryRaw = cleanString(input.category, 60);
  const category = isValidCategory(categoryRaw) ? categoryRaw : 'Development';
  const status = isValidStatus(input.status) ? input.status : 'draft';
  const slugRaw = cleanString(input.slug, 200);
  const slug = slugRaw ? normalizeSlug(slugRaw) : slugify(title);

  if (!title) return { ok: false, error: 'Title is required' };
  if (title.length < 3) return { ok: false, error: 'Title is too short' };
  if (!content) return { ok: false, error: 'Content is required' };
  if (content.length < 10) return { ok: false, error: 'Content is too short' };
  if (!slug) return { ok: false, error: 'Slug is required' };

  return {
    ok: true,
    data: {
      title,
      slug,
      excerpt: excerpt || makeExcerpt(content),
      content,
      category,
      featuredImage,
      seoTitle,
      seoDescription,
      status,
    },
  };
}

export async function ensureUniqueSlug(slug: string, excludeId?: string): Promise<string> {
  await dbConnect();
  const base = normalizeSlug(slug);
  let candidate = base;
  let n = 2;

  while (true) {
    const filter: Record<string, unknown> = { slug: candidate };
    if (excludeId && excludeId.match(/^[a-fA-F0-9]{24}$/)) {
      filter._id = { $ne: excludeId };
    }
    const exists = await Post.exists(filter);
    if (!exists) return candidate;
    candidate = `${base}-${n}`;
    n += 1;
    if (n > 200) {
      return `${base}-${Date.now().toString(36)}`;
    }
  }
}

export async function createPost(input: PostInput): Promise<{ ok: true; post: PublicPost } | { ok: false; error: string; status?: number }> {
  const validated = validatePostInput(input);
  if (!validated.ok) return validated;
  await dbConnect();
  const slug = await ensureUniqueSlug(validated.data.slug);
  const now = new Date();
  const doc = await Post.create({
    ...validated.data,
    slug,
    publishedAt: validated.data.status === 'published' ? now : null,
  });
  return { ok: true, post: serializePost(doc) };
}

export async function updatePost(id: string, input: PostInput): Promise<{ ok: true; post: PublicPost } | { ok: false; error: string; status?: number }> {
  if (!id.match(/^[a-fA-F0-9]{24}$/)) return { ok: false, error: 'Invalid post id', status: 400 };
  const validated = validatePostInput(input);
  if (!validated.ok) return validated;
  await dbConnect();

  const existing = await Post.findById(id);
  if (!existing) return { ok: false, error: 'Post not found', status: 404 };

  // Slug management: keep existing slug unless explicitly changed by admin.
  const requestedSlug = normalizeSlug(cleanString(input.slug, 200) || existing.slug);
  const nextSlug = requestedSlug === existing.slug ? existing.slug : await ensureUniqueSlug(requestedSlug, id);

  const wasPublished = existing.status === 'published';
  const nextStatus = validated.data.status;
  let publishedAt = existing.publishedAt;
  if (!wasPublished && nextStatus === 'published') publishedAt = new Date();
  if (wasPublished && nextStatus === 'draft') publishedAt = null;
  if (wasPublished && nextStatus === 'published' && !publishedAt) publishedAt = existing.createdAt;

  existing.title = validated.data.title;
  existing.slug = nextSlug;
  existing.excerpt = validated.data.excerpt;
  existing.content = validated.data.content;
  existing.category = validated.data.category as PostDocument['category'];
  existing.featuredImage = validated.data.featuredImage;
  existing.seoTitle = validated.data.seoTitle;
  existing.seoDescription = validated.data.seoDescription;
  existing.status = nextStatus;
  existing.publishedAt = publishedAt;

  await existing.save();
  return { ok: true, post: serializePost(existing) };
}

export async function deletePost(id: string): Promise<{ ok: true } | { ok: false; error: string; status?: number }> {
  if (!id.match(/^[a-fA-F0-9]{24}$/)) return { ok: false, error: 'Invalid post id', status: 400 };
  await dbConnect();
  const res = await Post.findByIdAndDelete(id);
  if (!res) return { ok: false, error: 'Post not found', status: 404 };
  return { ok: true };
}

export async function setPostPublishState(id: string, publish: boolean) {
  if (!id.match(/^[a-fA-F0-9]{24}$/)) return { ok: false, error: 'Invalid post id', status: 400 } as const;
  await dbConnect();
  const existing = await Post.findById(id);
  if (!existing) return { ok: false, error: 'Post not found', status: 404 } as const;
  if (publish) {
    existing.status = 'published';
    if (!existing.publishedAt) existing.publishedAt = new Date();
  } else {
    existing.status = 'draft';
    existing.publishedAt = null;
  }
  await existing.save();
  return { ok: true, post: serializePost(existing) } as const;
}

export async function getCategories() {
  await dbConnect();
  const { Category } = await import('@/lib/models/Category');
  const count = await Category.countDocuments();
  if (count === 0) {
    await Category.insertMany(
      POST_CATEGORIES.map((name) => ({ name, slug: slugify(name) })),
      { ordered: false }
    ).catch(() => undefined);
  }
  const docs = await Category.find().sort({ name: 1 }).lean<{ name: string }[]>();
  const names = docs.map((d) => d.name).filter(Boolean);
  // Ensure defaults are present even if custom categories exist.
  for (const c of POST_CATEGORIES) {
    if (!names.includes(c)) names.push(c);
  }
  return names;
}
