import { baseUrl } from './seoContent';

type Json = Record<string, unknown>;

export function JsonLd({ data }: { data: Json }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`,
    })),
  };
}

export function personEntity(): Json {
  return {
    '@type': 'Person',
    '@id': `${baseUrl}#dinesh`,
    name: 'Dinesh Pawar',
    url: baseUrl,
    jobTitle: 'Full Stack Web Developer',
    sameAs: [
      'https://github.com/DineshPawar7',
      'https://www.linkedin.com/in/dineshpawar07/',
      'https://www.youtube.com/@DineshPawarr07',
      'https://www.instagram.com/dineshpawarr07/',
    ],
  };
}

export function professionalService(pagePath: string, area: string | string[]): Json {
  return {
    '@type': 'ProfessionalService',
    '@id': `${baseUrl}${pagePath}#service`,
    name: 'Dinesh Pawar',
    url: `${baseUrl}${pagePath}`,
    telephone: '+918446862383',
    founder: { '@id': `${baseUrl}#dinesh` },
    areaServed: Array.isArray(area)
      ? area.map((name) => ({ '@type': 'City', name }))
      : { '@type': 'City', name: area },
  };
}

export function servicePage(pagePath: string, area: string | string[]): Json {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${baseUrl}${pagePath}#service`,
        name: 'Website development service',
        provider: { '@id': `${baseUrl}#dinesh` },
        areaServed: Array.isArray(area)
          ? area.map((name) => ({ '@type': 'City', name }))
          : { '@type': 'City', name: area },
      },
      personEntity(),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Freelance Web Developer', path: '/freelance-web-developer' },
        { name: pagePath, path: pagePath },
      ]),
    ],
  };
}

export function blogPosting(page: {
  slug: string;
  title: string;
  meta_description: string;
  h1: string;
  lang?: string;
}): Json {
  const inLanguage = page.lang === 'mr' ? 'mr' : 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${baseUrl}${page.slug}#blog`,
        headline: page.h1,
        description: page.meta_description,
        inLanguage,
        author: { '@id': `${baseUrl}#dinesh` },
        publisher: { '@id': `${baseUrl}#dinesh` },
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${baseUrl}${page.slug}` },
      },
      personEntity(),
      breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
        { name: page.h1, path: page.slug },
      ]),
    ],
  };
}