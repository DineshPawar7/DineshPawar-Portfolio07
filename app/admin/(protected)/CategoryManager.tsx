'use client';

import { useEffect, useState } from 'react';

type Category = { id: string; name: string; slug: string };

export function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/categories', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok) setCategories(data.categories || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to add category');
      setName('');
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to add category');
    } finally {
      setBusy(false);
    }
  }

  async function remove(cat: Category) {
    const ok = window.confirm(`Delete category "${cat.name}"? Posts using it must be reassigned first.`);
    if (!ok) return;
    setError(null);
    const res = await fetch(`/api/admin/categories/${cat.id}`, { method: 'DELETE' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data?.error || 'Failed to delete category');
      return;
    }
    await load();
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-[#1a1a1a] p-5 sm:p-6">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white">Categories</h2>
        <p className="text-sm text-gray-400 mt-1">Manage categories available for posts.</p>
      </div>

      {error && <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}

      <form onSubmit={add} className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name"
          className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-2xl bg-primary px-5 py-3 font-semibold text-black hover:bg-white transition-all disabled:opacity-60"
        >
          {busy ? 'Adding…' : 'Add category'}
        </button>
      </form>

      {loading ? (
        <p className="text-sm text-gray-400">Loading categories…</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span key={cat.id} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-200">
              {cat.name}
              <button
                type="button"
                onClick={() => void remove(cat)}
                className="text-gray-500 hover:text-red-300 transition-colors"
                aria-label={`Delete ${cat.name}`}
              >
                ×
              </button>
            </span>
          ))}
          {categories.length === 0 && <p className="text-sm text-gray-500">No categories yet. Defaults will be created automatically.</p>}
        </div>
      )}
    </section>
  );
}
