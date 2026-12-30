'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { POST_CATEGORIES } from '@/lib/blog-constants';
import { renderMarkdownToHtml, slugify } from '@/lib/blog-utils';

type PostFormValue = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  featuredImage: string;
  seoTitle: string;
  seoDescription: string;
  status: 'draft' | 'published';
};

const EMPTY: PostFormValue = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: 'Development',
  featuredImage: '',
  seoTitle: '',
  seoDescription: '',
  status: 'draft',
};

export function PostEditor({ initial }: { initial?: Partial<PostFormValue> }) {
  const router = useRouter();
  const [value, setValue] = useState<PostFormValue>({ ...EMPTY, ...initial });
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [categories, setCategories] = useState<string[]>([...POST_CATEGORIES]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/admin/categories', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const names = Array.isArray(data?.categories)
          ? data.categories
              .map((c: unknown) => (c && typeof c === 'object' && 'name' in c ? String((c as { name?: unknown }).name || '') : ''))
              .filter(Boolean)
          : [];
        if (names.length > 0) setCategories(names);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);

  const isEdit = Boolean(value.id);
  const canPreview = value.content.trim().length > 0;
  const contentHtml = useMemo(() => renderMarkdownToHtml(value.content), [value.content]);

  function set<K extends keyof PostFormValue>(key: K, val: PostFormValue[K]) {
    setValue((prev) => ({ ...prev, [key]: val }));
  }

  function onTitleChange(next: string) {
    setValue((prev) => ({
      ...prev,
      title: next,
      slug: !slugTouched && !prev.id ? slugify(next) : prev.slug,
    }));
  }

  function onSlugChange(next: string) {
    setSlugTouched(true);
    set('slug', next);
  }

  async function uploadImage(file: File) {
    setBusy('upload');
    setError(null);
    setMessage(null);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Upload failed');
      set('featuredImage', data.url);
      setMessage('Image uploaded.');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed');
    } finally {
      setBusy(null);
    }
  }

  async function save(nextStatus: 'draft' | 'published') {
    setBusy(nextStatus === 'published' ? 'publish' : 'save');
    setError(null);
    setMessage(null);

    const payload = { ...value, status: nextStatus, slug: value.slug || slugify(value.title) };
    try {
      const url = isEdit ? `/api/admin/posts/${value.id}` : '/api/admin/posts';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to save post');

      const saved = data.post;
      setMessage(nextStatus === 'published' ? 'Post published.' : 'Draft saved.');
      if (!isEdit && saved?.id) {
        router.push(`/admin/posts/edit/${saved.id}`);
        router.refresh();
        return;
      }
      if (saved?.slug) {
        setValue((prev) => ({ ...prev, slug: saved.slug, id: saved.id || prev.id }));
      }
      if (saved) {
        setValue((prev) => ({
          ...prev,
          ...saved,
          featuredImage: saved.featuredImage || '',
          seoTitle: saved.seoTitle || '',
          seoDescription: saved.seoDescription || '',
          excerpt: saved.excerpt || '',
        }));
      }
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save post');
    } finally {
      setBusy(null);
    }
  }

  async function remove() {
    if (!value.id) return;
    const ok = window.confirm(`Delete "${value.title || 'this post'}"? This cannot be undone.`);
    if (!ok) return;
    setBusy('delete');
    setError(null);
    try {
      const res = await fetch(`/api/admin/posts/${value.id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || 'Failed to delete post');
      router.push('/admin/posts');
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to delete post');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            {isEdit ? 'Edit post' : 'New post'}
          </p>
          <h1 className="text-3xl font-bold text-white">{isEdit ? 'Edit update' : 'Create a new update'}</h1>
          <p className="text-gray-400 mt-2">Write a short build-in-public update. Keep it real and useful.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {isEdit && value.id && (
            <a
              href={`/admin/posts/preview/${value.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-primary/40 hover:text-primary transition-all"
            >
              Preview
            </a>
          )}
          {isEdit && value.status === 'published' && (
            <a
              href={`/built-in-public/${value.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-primary/40 hover:text-primary transition-all"
            >
              View live
            </a>
          )}
          {isEdit && (
            <button
              type="button"
              onClick={() => void remove()}
              disabled={busy !== null}
              className="rounded-full border border-red-400/30 px-4 py-2 text-sm text-red-200 hover:bg-red-500/10 transition-all disabled:opacity-50"
            >
              {busy === 'delete' ? 'Deleting…' : 'Delete'}
            </button>
          )}
        </div>
      </div>

      {error && <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-200">{error}</div>}
      {message && <div className="rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-200">{message}</div>}

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] gap-6">
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-5 sm:p-6 space-y-5">
            <Field label="Title" htmlFor="title">
              <input
                id="title"
                value={value.title}
                onChange={(e) => onTitleChange(e.target.value)}
                placeholder="Today I worked on GroHubz SEO"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
              />
            </Field>

            <Field label="Slug" htmlFor="slug" hint="Used in the post URL. Keep it stable after publishing.">
              <input
                id="slug"
                value={value.slug}
                onChange={(e) => onSlugChange(e.target.value)}
                placeholder="today-i-worked-on-grohubz-seo"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
              />
              <p className="mt-2 text-xs text-gray-500">URL: /built-in-public/{value.slug || slugify(value.title || 'your-post')}</p>
            </Field>

            <Field label="Short description" htmlFor="excerpt" hint="Shown on the listing page and used as default SEO description.">
              <textarea
                id="excerpt"
                value={value.excerpt}
                onChange={(e) => set('excerpt', e.target.value)}
                rows={3}
                placeholder="A quick summary of what changed today..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary resize-y"
              />
            </Field>

            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <label htmlFor="content" className="text-sm text-gray-300">Content</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPreview(false)}
                    className={`rounded-full px-3 py-1.5 text-xs border ${!preview ? 'bg-primary text-black border-primary' : 'border-white/10 text-gray-300'}`}
                  >
                    Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreview(true)}
                    disabled={!canPreview}
                    className={`rounded-full px-3 py-1.5 text-xs border ${preview ? 'bg-primary text-black border-primary' : 'border-white/10 text-gray-300'} disabled:opacity-50`}
                  >
                    Preview
                  </button>
                </div>
              </div>
              {!preview ? (
                <textarea
                  id="content"
                  value={value.content}
                  onChange={(e) => set('content', e.target.value)}
                  rows={18}
                  placeholder={`Write your update here...\n\nYou can use:\n# Heading\n## Subheading\n**bold** and *italic*\n- bullet list\n1. numbered list\n[link](https://example.com)\n\nShort updates are fine.`}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary resize-y font-mono text-sm leading-relaxed"
                />
              ) : (
                <div className="min-h-[280px] rounded-2xl border border-white/10 bg-black/20 px-5 py-4">
                  {contentHtml ? (
                    <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
                  ) : (
                    <p className="text-gray-500 text-sm">Nothing to preview yet.</p>
                  )}
                </div>
              )}
              <p className="mt-2 text-xs text-gray-500">
                Supports headings, bold, italic, lists, links, images, and fenced code blocks.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-5 sm:p-6 space-y-5">
            <Field label="Status" htmlFor="status">
              <select
                id="status"
                value={value.status}
                onChange={(e) => set('status', e.target.value as 'draft' | 'published')}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
              >
                <option value="draft" className="bg-[#1a1a1a]">Draft</option>
                <option value="published" className="bg-[#1a1a1a]">Published</option>
              </select>
            </Field>

            <Field label="Category" htmlFor="category">
              <select
                id="category"
                value={value.category}
                onChange={(e) => set('category', e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
              >
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-[#1a1a1a]">{c}</option>
                ))}
              </select>
            </Field>

            <Field label="Featured image" htmlFor="featuredImage" hint="Optional. Upload an image or paste a URL.">
              <input
                id="featuredImage"
                value={value.featuredImage}
                onChange={(e) => set('featuredImage', e.target.value)}
                placeholder="https://... or /api/media/..."
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
              />
              <div className="mt-3 flex items-center gap-3">
                <label className="inline-flex cursor-pointer rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-primary/40 hover:text-primary transition-all">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void uploadImage(file);
                      e.currentTarget.value = '';
                    }}
                  />
                  {busy === 'upload' ? 'Uploading…' : 'Upload image'}
                </label>
                {value.featuredImage && (
                  <button type="button" onClick={() => set('featuredImage', '')} className="text-sm text-gray-400 hover:text-white">
                    Remove
                  </button>
                )}
              </div>
              {value.featuredImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={value.featuredImage} alt="Featured preview" className="mt-4 w-full rounded-2xl border border-white/10 object-cover max-h-56" />
              ) : null}
            </Field>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">SEO</h2>
              <p className="text-sm text-gray-400">Optional. Defaults to the post title and excerpt.</p>
            </div>
            <Field label="SEO title" htmlFor="seoTitle">
              <input
                id="seoTitle"
                value={value.seoTitle}
                onChange={(e) => set('seoTitle', e.target.value)}
                placeholder="Custom title for search results"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
              />
            </Field>
            <Field label="SEO description" htmlFor="seoDescription">
              <textarea
                id="seoDescription"
                value={value.seoDescription}
                onChange={(e) => set('seoDescription', e.target.value)}
                rows={4}
                placeholder="Custom meta description"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary resize-y"
              />
            </Field>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-5 sm:p-6">
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => void save('draft')}
                disabled={busy !== null}
                className="rounded-2xl border border-white/15 px-5 py-3 font-semibold text-white hover:border-primary/40 hover:text-primary transition-all disabled:opacity-50"
              >
                {busy === 'save' ? 'Saving…' : 'Save as draft'}
              </button>
              <button
                type="button"
                onClick={() => void save('published')}
                disabled={busy !== null}
                className="rounded-2xl bg-primary px-5 py-3 font-semibold text-black hover:bg-white transition-all disabled:opacity-50"
              >
                {busy === 'publish' ? 'Publishing…' : isEdit && value.status === 'published' ? 'Update published post' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm text-gray-300 mb-2">{label}</label>
      {children}
      {hint ? <p className="mt-2 text-xs text-gray-500">{hint}</p> : null}
    </div>
  );
}
