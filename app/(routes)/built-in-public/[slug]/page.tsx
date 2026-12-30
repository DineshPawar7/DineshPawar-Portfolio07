import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAdjacentPublishedPosts, getPublishedPostBySlug, getRelatedPublishedPosts } from '@/lib/blog';
import { formatPostDate, getSiteUrl, renderMarkdownToHtml } from '@/lib/blog-utils';

export const dynamic = 'force-dynamic';

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPostBySlug(params.slug).catch(() => null);
  if (!post) {
    return {
      title: 'Update not found | Dinesh Pawar',
      robots: { index: false, follow: false },
    };
  }

  const siteUrl = getSiteUrl();
  const title = post.seoTitle || `${post.title} | Build in Public`;
  const description = post.seoDescription || post.excerpt || `Build in public update by Dinesh Pawar: ${post.title}`;
  const url = `/built-in-public/${post.slug}`;
  const image = post.featuredImage || `${siteUrl}/og-image.jpg`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      siteName: 'Dinesh Pawar',
      title,
      description,
      publishedTime: post.publishedAt || undefined,
      modifiedTime: post.updatedAt || undefined,
      authors: [siteUrl],
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@DineshPawarr07',
    },
  };
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export default async function BuiltInPublicPostPage({ params }: Props) {
  const post = await getPublishedPostBySlug(params.slug).catch(() => null);
  if (!post) notFound();

  const [adjacent, related] = await Promise.all([
    getAdjacentPublishedPosts(post),
    getRelatedPublishedPosts(post, 3),
  ]);

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/built-in-public/${post.slug}`;
  const image = post.featuredImage || `${siteUrl}/og-image.jpg`;
  const description = post.seoDescription || post.excerpt;

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${pageUrl}#blogposting`,
    headline: post.title,
    description,
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    url: pageUrl,
    image: [image],
    author: {
      '@type': 'Person',
      '@id': `${siteUrl}#dinesh`,
      name: 'Dinesh Pawar',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Person',
      '@id': `${siteUrl}#dinesh`,
      name: 'Dinesh Pawar',
      url: siteUrl,
    },
    articleSection: post.category,
    keywords: [post.category, 'Build in Public', 'GroHubz', 'Dinesh Pawar'],
    inLanguage: 'en',
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Build in Public', item: `${siteUrl}/built-in-public` },
      { '@type': 'ListItem', position: 3, name: post.title, item: pageUrl },
    ],
  };

  const contentHtml = renderMarkdownToHtml(post.content);

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <article className="w-full py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <nav className="mb-8 text-sm text-gray-500 flex flex-wrap items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/built-in-public" className="hover:text-primary transition-colors">Build in Public</Link>
            <span aria-hidden="true">/</span>
            <span className="text-gray-300 truncate max-w-[220px] sm:max-w-sm">{post.title}</span>
          </nav>

          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
              <span className="inline-flex rounded-full bg-primary/10 text-primary px-3 py-1 font-medium">
                {post.category}
              </span>
              <time dateTime={post.publishedAt || post.createdAt} className="text-gray-400">
                {formatPostDate(post.publishedAt || post.createdAt)}
              </time>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              {post.title}
            </h1>
            {post.excerpt ? (
              <p className="text-lg text-gray-300 leading-relaxed">{post.excerpt}</p>
            ) : null}
          </header>

          {post.featuredImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.featuredImage}
              alt={post.title}
              className="mb-8 w-full rounded-3xl border border-white/10 object-cover max-h-[480px]"
            />
          ) : null}

          <div
            className="prose-build-in-public"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <Link
                href="/built-in-public"
                className="inline-flex items-center text-sm font-medium text-gray-300 hover:text-primary transition-colors"
              >
                <span aria-hidden="true" className="mr-2">←</span>
                Back to Build in Public
              </Link>
              <p className="text-sm text-gray-500">
                Building <a href="https://grohubz.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">GroHubz</a>
              </p>
            </div>
          </div>

          {(adjacent.previous || adjacent.next) && (
            <nav className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Previous and next posts">
              {adjacent.previous ? (
                <Link
                  href={`/built-in-public/${adjacent.previous.slug}`}
                  className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 hover:border-primary/40 transition-all"
                >
                  <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Previous</p>
                  <p className="text-white font-medium leading-snug">{adjacent.previous.title}</p>
                </Link>
              ) : <div />}
              {adjacent.next ? (
                <Link
                  href={`/built-in-public/${adjacent.next.slug}`}
                  className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 hover:border-primary/40 transition-all sm:text-right"
                >
                  <p className="text-xs uppercase tracking-wide text-gray-500 mb-2">Next</p>
                  <p className="text-white font-medium leading-snug">{adjacent.next.title}</p>
                </Link>
              ) : null}
            </nav>
          )}

          {related.length > 0 && (
            <section className="mt-12" aria-labelledby="related-updates">
              <h2 id="related-updates" className="text-2xl font-bold text-white mb-5">
                More updates
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/built-in-public/${item.slug}`}
                    className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 hover:border-primary/40 transition-all"
                  >
                    <p className="text-xs text-primary mb-2">{item.category}</p>
                    <p className="text-white font-medium leading-snug mb-2">{item.title}</p>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
