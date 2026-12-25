import type { Metadata } from 'next';
import Link from 'next/link';
import { pages } from '@/app/lib/seoContent';

export const metadata: Metadata = {
  title: 'Blog | Dinesh Pawar',
  description:
    'Articles about website cost, choosing a developer, Google Business Profile and online shops for businesses in Vaijapur and Chhatrapati Sambhajinagar.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndex() {
  const blogs = pages.filter((p) => p.type === 'blog');

  return (
    <section className="w-full py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Blog
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          Practical guides for business owners planning a website or an online store.
        </p>
        <div className="space-y-4">
          {blogs.map((page) => (
            <Link
              key={page.slug}
              href={page.slug}
              className="block bg-[#1a1a1a] border border-white/10 p-6 rounded-2xl transition-all hover:border-primary/40"
            >
              <h2 className="text-white font-semibold text-lg mb-2">{page.h1}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                {page.meta_description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}