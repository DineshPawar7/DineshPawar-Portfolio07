import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pages, type SeoPage } from '@/app/lib/seoContent';
import { SeoPageRenderer, seoFor } from '@/app/components/SeoPageRenderer';

export function generateStaticParams() {
  return pages
    .filter((p) => p.type === 'industry')
    .map((p) => ({ slug: p.slug.replace('/industries/', '') }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const page = pages.find((p) => p.slug === `/industries/${params.slug}`);
  if (!page) return {};
  return seoFor(page);
}

export default function IndustryPage({
  params,
}: {
  params: { slug: string };
}) {
  const page = pages.find((p) => p.slug === `/industries/${params.slug}`) as
    | SeoPage
    | undefined;
  if (!page) notFound();
  return <SeoPageRenderer page={page} />;
}