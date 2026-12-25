import { MetadataRoute } from 'next';
import { pages } from '@/app/lib/seoContent';
import { TOOLS } from '@/data/tools';
import { RESOURCES } from '@/data/resources';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dineshpawar.work';

  const contentRoutes = pages.map((page) => ({
    url: `${baseUrl}${page.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: page.type === 'service_hub' ? 0.95 : 0.8,
  }));

  const toolRoutes = TOOLS.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const resourceRoutes = RESOURCES.map((r) => ({
    url: `${baseUrl}/resources/${r.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/industries`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    ...contentRoutes,
    ...resourceRoutes,
    ...toolRoutes,
  ];
}