import { MetadataRoute } from 'next';
import { TOOLS } from '@/data/tools';
import { RESOURCES } from '@/data/resources';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://dineshpawar.work';

  const routes = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/projects', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/experience', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/education', priority: 0.8, changeFrequency: 'yearly' as const },
    { path: '/skills', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'yearly' as const },
    { path: '/github', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/youtube', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/testimonials', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/resume', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    // Creator resource hub (separate audience, but on same domain for authority)
    { path: '/tools', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/resources', priority: 0.9, changeFrequency: 'weekly' as const },
  ];

  const toolRoutes = TOOLS.map((tool) => ({
    path: `/tools/${tool.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  }));

  const resourceRoutes = RESOURCES.map((r) => ({
    path: `/resources/${r.slug}`,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  }));

  return [...routes, ...resourceRoutes, ...toolRoutes].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
