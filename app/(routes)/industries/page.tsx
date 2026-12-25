import type { Metadata } from 'next';
import Link from 'next/link';
import { pages } from '@/app/lib/seoContent';

export const metadata: Metadata = {
  title: 'Industries | Dinesh Pawar',
  description:
    'Website development for specific industries in Vaijapur and Chhatrapati Sambhajinagar, including clinics, schools, hotels, manufacturers, agriculture dealers and retail shops.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesIndex() {
  const industries = pages.filter((p) => p.type === 'industry');

  return (
    <section className="w-full py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
          Industries
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed mb-10">
          Each page covers one industry and the website needs that come with it.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {industries.map((page) => (
            <Link
              key={page.slug}
              href={page.slug}
              className="bg-[#1a1a1a] border border-white/10 p-6 rounded-2xl transition-all hover:border-primary/40"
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