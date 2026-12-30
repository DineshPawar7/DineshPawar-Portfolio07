import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { getSessionFromCookies } from '@/lib/admin-auth';
import { AdminLoginForm } from './AdminLoginForm';

export const dynamic = 'force-dynamic';

export default function AdminLoginPage() {
  if (getSessionFromCookies()) {
    redirect('/admin');
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#1a1a1a] p-6 sm:p-8 shadow-2xl">
        <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-3">Dinesh Pawar</p>
        <h1 className="text-3xl font-bold text-white mb-2">Admin login</h1>
        <p className="text-gray-400 text-sm leading-relaxed mb-8">
          Sign in to manage Build in Public posts.
        </p>
        <Suspense fallback={<div className="text-sm text-gray-400">Loading…</div>}>
          <AdminLoginForm />
        </Suspense>
        <p className="mt-6 text-xs text-gray-500 leading-relaxed">
          This area is private. Admin pages are not indexed.
        </p>
      </div>
    </main>
  );
}
