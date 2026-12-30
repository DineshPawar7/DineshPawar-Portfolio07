import { NextResponse, type NextRequest } from 'next/server';
import { getPublishedPosts } from '@/lib/blog';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get('page') || '1');
  const limit = Number(searchParams.get('limit') || '9');
  const category = searchParams.get('category') || undefined;

  try {
    const result = await getPublishedPosts({ page, limit, category });
    // Do not send full content in list payload.
    return NextResponse.json({
      ...result,
      posts: result.posts.map((p) => ({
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
    console.error('Public posts GET failed', error);
    return NextResponse.json({ error: 'Failed to load posts' }, { status: 500 });
  }
}
