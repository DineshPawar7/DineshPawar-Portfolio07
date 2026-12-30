import { NextResponse } from 'next/server';
import { getAdjacentPublishedPosts, getPublishedPostBySlug, getRelatedPublishedPosts } from '@/lib/blog';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  try {
    const post = await getPublishedPostBySlug(params.slug);
    if (!post) return NextResponse.json({ error: 'Post not found' }, { status: 404 });

    const [adjacent, related] = await Promise.all([
      getAdjacentPublishedPosts(post),
      getRelatedPublishedPosts(post, 3),
    ]);

    return NextResponse.json({
      post,
      previous: adjacent.previous,
      next: adjacent.next,
      related: related.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        category: p.category,
        featuredImage: p.featuredImage,
        seoTitle: p.seoTitle,
        seoDescription: p.seoDescription,
        status: p.status,
        publishedAt: p.publishedAt,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
      })),
    });
  } catch (error) {
    console.error('Public post GET failed', error);
    return NextResponse.json({ error: 'Failed to load post' }, { status: 500 });
  }
}
