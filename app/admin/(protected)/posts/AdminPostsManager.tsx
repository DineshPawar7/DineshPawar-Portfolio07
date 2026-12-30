'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { POST_CATEGORIES } from '@/lib/blog-constants';

type Post = {
  id: string;
  title: string;
  slug: string;
  category: string;
  status: 'draft' | 'published';
  publishedAt: string | null;
  updatedAt: string;
};

export function AdminPostsManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('all');
  const [busyId, setBusyId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.set('limit', '50');
      if (q.trim()) params.set('q', q.trim());
      if (category !== 'All') params.set('category', category);
      if (status !== 'all') params.set('status', status);
      const res = await fetch(`/api/admin/posts?${params.toString()}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to load posts');
      setPosts(data.posts || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredCount = useMemo(() => posts.length, [posts]);

  async function togglePublish(post: Post) {
    setBusyId(post.id);
    setError(null);
    try {
      const action = post.status === 'published' ? 'unpublish' : 'publish';
      const res = await fetch(`/api/admin/posts/${post.id}/${action}`, { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || `Failed to ${action} post`);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Action failed');
    } finally {
      setBusyId(null);
    }
  }

  async function remove(post: Post) {
    const ok = window.confirm(`Delete "${post.title}"? This cannot be undone.`);
    if (!ok) return;
    setBusyId(post.id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/posts/${post.id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to delete post');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Delete failed');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-2">Posts</p>
          <h1 className="text-3xl font-bold text-white">Manage posts</h1>
          <p className="text-gray-400 mt-2">Search, edit, publish, or remove Build in Public updates.</p>
        </div>
        <Link href="/admin/posts/new" className="inline-flex w-fit rounded-2xl bg-primary px-5 py-3 font-semibold text-black hover:bg-white transition-all">
          New post
        </Link>
      </div>

      <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-4 sm:p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary md:col-span-2"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
          >
            <option value="All" className="bg-[#1a1a1a]">All categories</option>
            {POST_CATEGORIES.map((c) => (
              <option key={c} value={c} className="bg-[#1a1a1a]">{c}</option>
            ))}
          </select>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
          >
            <option value="all" className="bg-[#1a1a1a]">All statuses</option>
            <option value="published" className="bg-[#1a1a1a]">Published</option>
            <option value="draft" className="bg-[#1a1a1a]">Draft</option>
          </select>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-primary/40 hover:text-primary transition-all"
          >
            Apply filters
          </button>
          <button
            type="button"
            onClick={() => { setQ(''); setCategory('All'); setStatus('all'); setTimeout(() => void load(), 0); }}
            className="rounded-full px-4 py-2 text-sm text-gray-400 hover:text-white transition-all"
          >
            Reset
          </button>
          <span className="text-sm text-gray-500">{filteredCount} result{filteredCount === 1 ? '' : 's'}</span>
        </div>
      </div>

      {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{error}</div>}

      <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] overflow-hidden">
        {loading ? (
          <div className="p-8 text-gray-400">Loading posts…</div>
        ) : posts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-white font-medium mb-2">No posts found</p>
            <p className="text-gray-400 text-sm">Try different filters or create a new post.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-5 py-4 font-medium">Title</th>
                  <th className="px-5 py-4 font-medium">Category</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 font-medium">Updated</th>
                  <th className="px-5 py-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {posts.map((post) => (
                  <tr key={post.id} className="align-top">
                    <td className="px-5 py-4">
                      <div className="text-white font-medium">{post.title}</div>
                      <div className="text-xs text-gray-500 mt-1">/built-in-public/{post.slug}</div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-300">{post.category}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${post.status === 'published' ? 'bg-green-500/15 text-green-300' : 'bg-yellow-500/15 text-yellow-200'}`}>
                        {post.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-400">
                      {new Date(post.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-3 text-sm">
                        <Link href={`/admin/posts/edit/${post.id}`} className="text-primary hover:text-white transition-colors">Edit</Link>
                        {post.status === 'published' && (
                          <a href={`/built-in-public/${post.slug}`} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">View</a>
                        )}
                        <button
                          type="button"
                          disabled={busyId === post.id}
                          onClick={() => void togglePublish(post)}
                          className="text-gray-300 hover:text-white transition-colors disabled:opacity-50"
                        >
                          {post.status === 'published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          disabled={busyId === post.id}
                          onClick={() => void remove(post)}
                          className="text-red-300 hover:text-red-200 transition-colors disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
