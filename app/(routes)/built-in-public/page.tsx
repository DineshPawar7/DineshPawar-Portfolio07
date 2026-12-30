import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublishedPosts } from '@/lib/blog';
import { formatPostDate } from '@/lib/blog-utils';
import { BuildInPublicList } from './BuildInPublicList';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Build in Public | Dinesh Pawar',
  description:
    'Short build-in-public updates from Dinesh Pawar on building GroHubz, SEO experiments, product lessons, and real developer work.',
  alternates: { canonical: '/built-in-public' },
  openGraph: {
    type: 'website',
    url: '/built-in-public',
    title: 'Build in Public | Dinesh Pawar',
    description:
      'Real updates from building GroHubz: SEO, product development, experiments, lessons, and growth.',
    siteName: 'Dinesh Pawar',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Build in Public | Dinesh Pawar',
    description:
      'Real updates from building GroHubz: SEO, product development, experiments, lessons, and growth.',
  },
};

type Props = {
  searchParams?: { page?: string; category?: string };
};

export default async function BuiltInPublicPage({ searchParams }: Props) {
  const page = Number(searchParams?.page || '1');
  const category = searchParams?.category || '';

  let result: Awaited<ReturnType<typeof getPublishedPosts>> | null = null;
  let error: string | null = null;
  try {
    result = await getPublishedPosts({ page, limit: 9, category: category || undefined });
  } catch (e) {
    console.error('Build in public listing failed', e);
    error = 'Posts could not be loaded right now. Please try again in a moment.';
  }

  const posts = (result?.posts ?? []).map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    excerpt: p.excerpt,
    category: p.category,
    featuredImage: p.featuredImage,
    publishedAt: p.publishedAt,
    publishedLabel: formatPostDate(p.publishedAt || p.createdAt),
  }));

  return (
    <section className="w-full py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 md:mb-10">
          <p className="text-primary text-sm font-semibold uppercase tracking-[0.2em] mb-3">
            Build in Public
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            Building GroHubz in public
          </h1>
          <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-3xl">
            Short, honest updates about what I&apos;m building, fixing, learning, and testing while
            growing <a href="https://grohubz.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">GroHubz</a>.
            Real work, real lessons.
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6 text-red-200">
            <p className="font-medium mb-2">Could not load updates</p>
            <p className="text-sm text-red-200/80">{error}</p>
          </div>
        ) : (
          <BuildInPublicList
            initialPosts={posts}
            initialTotal={result?.total ?? 0}
            initialPage={result?.page ?? 1}
            initialTotalPages={result?.totalPages ?? 1}
            initialCategory={category}
          />
        )}

        <div className="mt-12 pt-8 border-t border-white/10">
          <Link href="/contact" className="text-primary underline underline-offset-2 hover:text-white">
            Want to talk about a project?
          </Link>
        </div>
      </div>
    </section>
  );
}
