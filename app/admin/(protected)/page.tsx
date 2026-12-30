import Link from 'next/link';
import { getAdminPosts } from '@/lib/blog';
import { formatPostDate } from '@/lib/blog-utils';
import { CategoryManager } from './CategoryManager';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  let data: Awaited<ReturnType<typeof getAdminPosts>> | null = null;
  let error: string | null = null;
  try {
    data = await getAdminPosts({ page: 1, limit: 8 });
  } catch (e) {
    console.error('Admin dashboard load failed', e);
    error = 'Could not load dashboard data. Check MongoDB connection and environment variables.';
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-2">Dashboard</p>
          <h1 className="text-3xl font-bold text-white">Build in Public</h1>
          <p className="text-gray-400 mt-2">Create, edit, and publish your updates.</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="inline-flex w-fit rounded-2xl bg-primary px-5 py-3 font-semibold text-black hover:bg-white transition-all"
        >
          Create new post
        </Link>
      </div>

      {error ? (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-5 text-red-200">{error}</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Total posts" value={data?.counts.total ?? 0} />
            <StatCard label="Published" value={data?.counts.published ?? 0} />
            <StatCard label="Drafts" value={data?.counts.drafts ?? 0} />
          </div>

          <section className="rounded-3xl border border-white/10 bg-[#1a1a1a] overflow-hidden">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-white">Recent posts</h2>
              <Link href="/admin/posts" className="text-sm text-primary hover:text-white transition-colors">
                Manage all posts
              </Link>
            </div>
            {data?.posts.length ? (
              <div className="divide-y divide-white/10">
                {data.posts.map((post) => (
                  <div key={post.id} className="px-5 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <p className="text-white font-medium truncate">{post.title}</p>
                        <StatusBadge status={post.status} />
                      </div>
                      <p className="text-sm text-gray-400">
                        {post.category} · {formatPostDate(post.publishedAt || post.updatedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      {post.status === 'published' && (
                        <a href={`/built-in-public/${post.slug}`} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                          View
                        </a>
                      )}
                      <Link href={`/admin/posts/edit/${post.id}`} className="text-primary hover:text-white transition-colors">
                        Edit
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-white font-medium mb-2">No posts yet</p>
                <p className="text-gray-400 text-sm mb-5">Create your first build-in-public update.</p>
                <Link href="/admin/posts/new" className="text-primary underline underline-offset-2">Create post</Link>
              </div>
            )}
          </section>

          <CategoryManager />
        </>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-5">
      <p className="text-sm text-gray-400 mb-2">{label}</p>
      <p className="text-3xl font-bold text-white">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isPublished = status === 'published';
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
        isPublished ? 'bg-green-500/15 text-green-300' : 'bg-yellow-500/15 text-yellow-200'
      }`}
    >
      {status}
    </span>
  );
}
