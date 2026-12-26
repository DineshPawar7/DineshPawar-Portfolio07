import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pages, type SeoPage } from '@/app/lib/seoContent';
import { SeoPageRenderer, seoFor } from '@/app/components/SeoPageRenderer';

export function generateStaticParams() {
  return pages
    .filter((p) => p.type === 'blog')
    .map((p) => ({ slug: p.slug.replace('/blog/', '') }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const page = pages.find((p) => p.slug === `/blog/${params.slug}`);
  if (!page) return {};
  return seoFor(page);
}

export default function BlogPage({ params }: { params: { slug: string } }) {
  const page = pages.find((p) => p.slug === `/blog/${params.slug}`) as
    | SeoPage
    | undefined;
  if (!page) notFound();
  return (
    <div className="rounded-3xl border bg-[#1e1e1f] px-4 pb-8 pt-8 sm:px-6 md:px-8 md:pb-12 md:pt-1">
      <SeoPageRenderer page={page} />
    </div>
  );
}