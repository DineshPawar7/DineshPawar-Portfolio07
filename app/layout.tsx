import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';
import './styles/globals.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import LayoutShell from './components/LayoutShell';


const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#0a0a0a',
};

export const metadata: Metadata = {

  metadataBase: new URL('https://dineshpawar.work'),
  title: {
    default: 'Dinesh Pawar: MERN Stack Developer and SaaS Builder',
    template: '%s | Dinesh Pawar',
  },
  description:
    'Dinesh Pawar is a full stack (MERN) web developer and SaaS builder. Business websites, web apps and Shopify apps for businesses in Vaijapur and Chhatrapati Sambhajinagar, Maharashtra.',
  keywords: [
    'Dinesh Pawar',
    'Full Stack Developer',
    'MERN Stack Developer',
    'Freelance Web Developer Maharashtra',
    'Website Developer Vaijapur',
    'Website Developer Chhatrapati Sambhajinagar',
    'React Developer',
    'Node.js Developer',
    'Next.js Developer',
    'SaaS Builder',
  ],
  authors: [{ name: 'Dinesh Pawar', url: 'https://dineshpawar.work/about' }],
  creator: 'Dinesh Pawar',
  publisher: 'Dinesh Pawar',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://dineshpawar.work',
    title: 'Dinesh Pawar: MERN Stack Developer and SaaS Builder',
    description:
      'Full stack (MERN) web developer and SaaS builder. Business websites, web apps and Shopify apps for businesses in Vaijapur and Chhatrapati Sambhajinagar, Maharashtra.',
    siteName: 'Dinesh Pawar',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dinesh Pawar - Full Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dinesh Pawar: MERN Stack Developer and SaaS Builder',
    description:
      'Full stack (MERN) web developer and SaaS builder. Business websites, web apps and Shopify apps for businesses in Vaijapur and Chhatrapati Sambhajinagar, Maharashtra.',
    creator: '@DineshPawarr07',
    images: ['/og-image.jpg'],
  },
  alternates: { canonical: '/' },
  category: 'technology',
};

const siteUrl = 'https://dineshpawar.work';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}#dinesh`,
      name: 'Dinesh Pawar',
      url: siteUrl,
      jobTitle: 'Full Stack Web Developer',
      description:
        'Dinesh Pawar is a full stack (MERN) web developer and SaaS builder who builds websites and web apps for businesses in Vaijapur and Chhatrapati Sambhajinagar, Maharashtra.',
      knowsAbout: [
        'MongoDB',
        'Express.js',
        'React',
        'Node.js',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'PostgreSQL',
        'Prisma',
        'Redis',
        'AWS',
        'Docker',
        'Shopify app development',
      ],
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Hi-Tech Institute of Technology, Aurangabad',
      },
      sameAs: [
        'https://github.com/DineshPawar7',
        'https://www.linkedin.com/in/dineshpawar07/',
        'https://www.youtube.com/@DineshPawarr07',
        'https://www.instagram.com/dineshpawarr07/',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${siteUrl}#service`,
      name: 'Dinesh Pawar',
      url: `${siteUrl}/freelance-web-developer`,
      telephone: '+918446862383',
      email: 'dineshpawarr07@gmail.com',
      founder: { '@id': `${siteUrl}#dinesh` },
      areaServed: [
        { '@type': 'City', name: 'Vaijapur' },
        { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
        { '@type': 'City', name: 'Aurangabad' },
      ],
      knowsAbout: [
        'Business website development',
        'E-commerce website development',
        'Custom web application development',
        'Shopify app development',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = personJsonLd;

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/manifest.json" />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WP1YBT3NNZ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WP1YBT3NNZ');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-dark text-white font-poppins antialiased">
        <LayoutShell>{children}</LayoutShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
