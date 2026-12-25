import fs from 'fs';

const dir = 'app/(routes)/website-developer-[slug]';
fs.mkdirSync(dir, { recursive: true });
const content = `import type { Metadata } from 'next';
import { pages, type SeoPage } from '@/app/lib/seoContent';
import { SeoPageRenderer, seoFor } from '@/app/components/SeoPageRenderer';

const SLUGS = [
  'website-developer-vaijapur',
  'website-developer-chhatrapati-sambhajinagar',
];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = pages.find((p) => p.slug === '/website-developer-' + params.slug);
  if (!page) return {};
  return seoFor(page);
}

export default function LocationPage({ params }: { params: { slug: string } }) {
  const page = pages.find(
    (p) => p.slug === '/website-developer-' + params.slug,
  ) as SeoPage | undefined;
  if (!page) return null;
  return <SeoPageRenderer page={page} />;
}
`;
fs.writeFileSync(dir + '/page.tsx', content);
console.log('written', fs.readdirSync(dir));