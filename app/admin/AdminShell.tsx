'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

const nav = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/posts', label: 'Posts' },
  { href: '/admin/posts/new', label: 'New post' },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f10]">
      <header className="border-b border-white/10 bg-[#121214]/95 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-white font-semibold text-lg">
              Build in Public Admin
            </Link>
            <a href="/built-in-public" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-primary transition-colors">
              View public page ↗
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {nav.map((item) => {
              const active = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all border ${
                    active
                      ? 'bg-primary text-black border-primary'
                      : 'border-white/10 text-gray-300 hover:border-primary/40 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={logout}
              disabled={loading}
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-gray-300 hover:border-red-400/40 hover:text-red-200 transition-all disabled:opacity-60"
            >
              {loading ? 'Signing out…' : 'Logout'}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
