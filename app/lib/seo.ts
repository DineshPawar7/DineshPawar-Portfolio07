import type { Metadata } from 'next';

type PageProps = {
  title: string;
  description: string;
  path: string;
};

export const siteUrl = 'https://dineshpawar.work';

export function pageMetadata({ title, description, path }: PageProps): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'Dinesh Pawar',
      locale: 'en_IN',
      title,
      description,
      images: [
        {
          url: `${siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/og-image.jpg`],
      creator: '@DineshPawarr07',
    },
  };
}