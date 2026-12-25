import type { Metadata } from 'next';
import { pages, type SeoPage } from '@/app/lib/seoContent';
import { SeoPageRenderer, seoFor } from '@/app/components/SeoPageRenderer';

const slug = '/website-developer-chhatrapati-sambhajinagar';

const page = pages.find((p) => p.slug === slug) as SeoPage | undefined;

export const metadata: Metadata = page ? seoFor(page) : {};

export default function SambhajinagarPage() {
  if (!page) return null;
  return <SeoPageRenderer page={page} />;
}