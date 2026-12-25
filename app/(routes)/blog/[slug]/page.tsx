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
  return <SeoPageRenderer page={page} />;
}