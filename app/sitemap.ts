import { MetadataRoute } from 'next';
import { pages } from '@/app/lib/seoContent';
import { TOOLS } from '@/data/tools';
import { RESOURCES } from '@/data/resources';
import { getAllPublishedPostsForSitemap } from '@/lib/blog';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  let buildInPublicRoutes: MetadataRoute.Sitemap = [];
  if (process.env.MONGODB_URI) {
    try {
      const posts = await getAllPublishedPostsForSitemap();
      buildInPublicRoutes = posts.map((post) => ({
        url: `${baseUrl}/built-in-public/${post.slug}`,
        lastModified: post.updatedAt || post.publishedAt || new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
      }));
    } catch (error) {
      console.error('Sitemap: failed to load build-in-public posts', error);
    }
  }

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1.0 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/built-in-public`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${baseUrl}/industries`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    ...contentRoutes,
    ...resourceRoutes,
    ...buildInPublicRoutes,
    ...toolRoutes,
  ];
}