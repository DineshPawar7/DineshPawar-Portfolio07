import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { getSessionFromCookies } from '@/lib/admin-auth';
import { getAdminPostById } from '@/lib/blog';
import { formatPostDate, renderMarkdownToHtml } from '@/lib/blog-utils';

export const dynamic = 'force-dynamic';

export default async function AdminPostPreviewPage({ params }: { params: { id: string } }) {
  if (!getSessionFromCookies()) redirect('/admin/login');
  const post = await getAdminPostById(params.id).catch(() => null);
  if (!post) notFound();

  const contentHtml = renderMarkdownToHtml(post.content);

  return (
    <article className="w-full">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <Link href={`/admin/posts/edit/${post.id}`} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-primary/40 hover:text-primary transition-all">
            ← Back to editor
          </Link>
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${post.status === 'published' ? 'bg-green-500/15 text-green-300' : 'bg-yellow-500/15 text-yellow-200'}`}>
            {post.status} preview
          </span>
          {post.status === 'published' && (
            <a href={`/built-in-public/${post.slug}`} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-primary transition-colors">
              Open live page ↗
            </a>
          )}
        </div>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
            <span className="inline-flex rounded-full bg-primary/10 text-primary px-3 py-1 font-medium">{post.category}</span>
            <span className="text-gray-400">{formatPostDate(post.publishedAt || post.updatedAt)}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">{post.title}</h1>
          {post.excerpt ? <p className="text-lg text-gray-300 leading-relaxed">{post.excerpt}</p> : null}
        </header>

        {post.featuredImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.featuredImage} alt={post.title} className="mb-8 w-full rounded-3xl border border-white/10 object-cover max-h-[480px]" />
        ) : null}

        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </div>
    </article>
  );
}
