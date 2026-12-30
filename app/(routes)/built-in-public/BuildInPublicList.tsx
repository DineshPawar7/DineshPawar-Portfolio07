'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { POST_CATEGORIES } from '@/lib/blog-constants';

type PostCard = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  featuredImage: string;
  publishedAt: string | null;
  publishedLabel: string;
};

type Props = {
  initialPosts: PostCard[];
  initialTotal: number;
  initialPage: number;
  initialTotalPages: number;
  initialCategory: string;
};

export function BuildInPublicList({
  initialPosts,
  initialTotal,
  initialPage,
  initialTotalPages,
  initialCategory,
}: Props) {
  const [posts, setPosts] = useState<PostCard[]>(initialPosts);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [total, setTotal] = useState(initialTotal);
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPosts(initialPosts);
    setPage(initialPage);
    setTotalPages(initialTotalPages);
    setTotal(initialTotal);
    setCategory(initialCategory);
  }, [initialPosts, initialPage, initialTotalPages, initialTotal, initialCategory]);

  const [categories, setCategories] = useState<string[]>(['All', ...POST_CATEGORIES]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/public/posts/categories', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const names = Array.isArray(data?.categories) ? data.categories.filter((x: unknown) => typeof x === 'string') : [];
        if (names.length) setCategories(['All', ...names]);
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  async function load(nextPage: number, nextCategory: string, append: boolean) {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.set('page', String(nextPage));
      params.set('limit', '9');
      if (nextCategory && nextCategory !== 'All') params.set('category', nextCategory);
      const res = await fetch(`/api/public/posts?${params.toString()}`, { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to load posts');
      const mapped: PostCard[] = (Array.isArray(data.posts) ? data.posts : []).map((raw: unknown) => {
        const p = (raw || {}) as Record<string, unknown>;
        return {
          id: String(p.id || ''),
          title: String(p.title || ''),
          slug: String(p.slug || ''),
          excerpt: String(p.excerpt || ''),
          category: String(p.category || ''),
          featuredImage: String(p.featuredImage || ''),
          publishedAt: typeof p.publishedAt === 'string' ? p.publishedAt : null,
          publishedLabel:
            typeof p.publishedAt === 'string'
              ? new Date(p.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
              : '',
        };
      });
      setPosts((prev) => (append ? [...prev, ...mapped] : mapped));
      setPage(data.page || nextPage);
      setTotalPages(data.totalPages || 1);
      setTotal(data.total || 0);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }

  function onCategoryChange(next: string) {
    const value = next === 'All' ? '' : next;
    setCategory(value);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set('category', value);
    else url.searchParams.delete('category');
    url.searchParams.delete('page');
    window.history.replaceState({}, '', url.toString());
    void load(1, next, false);
  }

  function onLoadMore() {
    if (loading || page >= totalPages) return;
    const nextPage = page + 1;
    const url = new URL(window.location.href);
    url.searchParams.set('page', String(nextPage));
    window.history.replaceState({}, '', url.toString());
    void load(nextPage, category || 'All', true);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
        <div>
          <p className="text-sm text-gray-400">
            {total} {total === 1 ? 'update' : 'updates'}{category ? ` in ${category}` : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const active = (c === 'All' && !category) || c === category;
            return (
              <button
                key={c}
                type="button"
                onClick={() => onCategoryChange(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all border ${
                  active
                    ? 'bg-primary text-black border-primary'
                    : 'bg-transparent text-gray-300 border-white/15 hover:border-primary/40 hover:text-white'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </div>
      )}

      {posts.length === 0 && !loading ? (
        <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-10 text-center">
          <p className="text-white text-lg font-semibold mb-2">No updates yet</p>
          <p className="text-gray-400 max-w-md mx-auto">
            {category
              ? `No published updates in ${category} yet. Try another category.`
              : 'The first build-in-public update will appear here soon.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group rounded-3xl border border-white/10 bg-[#1a1a1a] overflow-hidden transition-all hover:border-primary/40"
            >
              {post.featuredImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="h-48 w-full object-cover border-b border-white/10"
                  loading="lazy"
                />
              ) : null}
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 mb-3 text-xs">
                  <span className="inline-flex rounded-full bg-primary/10 text-primary px-3 py-1 font-medium">
                    {post.category}
                  </span>
                  {post.publishedLabel && <span className="text-gray-500">{post.publishedLabel}</span>}
                </div>
                <h2 className="text-xl font-semibold text-white mb-3 leading-snug group-hover:text-primary transition-colors">
                  <Link href={`/built-in-public/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">{post.excerpt}</p>
                <Link
                  href={`/built-in-public/${post.slug}`}
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-white transition-colors"
                >
                  Read update
                  <span aria-hidden="true" className="ml-2">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {page < totalPages && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onLoadMore}
            disabled={loading}
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white hover:border-primary/40 hover:text-primary transition-all disabled:opacity-50"
          >
            {loading ? 'Loading…' : 'Load more updates'}
          </button>
        </div>
      )}
    </div>
  );
}
