import type { Metadata } from 'next';
import Link from 'next/link';
import { doc, isMarathi, type SeoPage } from '@/app/lib/seoContent';
import {
  JsonLd,
  breadcrumbJsonLd,
  professionalService,
  servicePage,
  blogPosting,
} from '@/app/lib/seoJsonld';
import { renderBlock } from '@/app/components/SeoBlocks';

const CONFIRMED_PHONE = '+91 8446862383';
const PHONE_HREF = 'tel:+918446862383';
// WhatsApp is null in content.json and is confirmed pending, so it stays hidden.
const whatsappHref: string | null = null;

export function seoFor(page: SeoPage): Metadata {
  const lang = isMarathi(page) ? 'mr_IN' : 'en_IN';
  return {
    title: { absolute: page.title },
    description: page.meta_description,
    alternates: { canonical: page.slug },
    openGraph: {
      type: 'website',
      url: page.slug,
      siteName: 'Dinesh Pawar',
      locale: lang,
      title: page.title,
      description: page.meta_description,
      images: [{ url: `${doc.site}/og-image.jpg`, width: 1200, height: 630, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.meta_description,
      images: [`${doc.site}/og-image.jpg`],
    },
  };
}

function Breadcrumb({ page }: { page: SeoPage }) {
  const segments = page.slug.split('/').filter(Boolean);
  const isHub = page.type === 'service_hub';
  const isBlog = page.type === 'blog';
  const isIndustry = page.type === 'industry';

  const crumbs = isHub
    ? [{ name: 'Home', path: '/' }]
    : isBlog
      ? [
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
          { name: page.h1, path: page.slug },
        ]
      : isIndustry
        ? [
            { name: 'Home', path: '/' },
            { name: 'Industries', path: '/industries' },
            { name: page.h1, path: page.slug },
          ]
        : [
            { name: 'Home', path: '/' },
            { name: 'Freelance Web Developer', path: '/freelance-web-developer' },
            { name: page.h1, path: page.slug },
          ];

  void segments;
  void breadcrumbJsonLd;

  return (
    <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
      {crumbs.map((crumb, index) => {
        const last = index === crumbs.length - 1;
        return (
          <span key={crumb.path} className="inline-flex items-center">
            {index > 0 && <span className="mx-2">/</span>}
            {last ? (
              <span className="text-gray-300">{crumb.name}</span>
            ) : (
              <Link href={crumb.path} className="hover:text-primary">
                {crumb.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

function Cta({ page }: { page: SeoPage }) {
  const actions = new Set(page.cta.actions);
  return (
    <div className="bg-[#1a1a1a] border border-white/10 p-8 rounded-3xl">
      <h2 className="text-2xl font-bold text-white mb-3">{page.cta.heading}</h2>
      <p className="text-gray-400 mb-6">{page.cta.text}</p>
      <div className="flex flex-wrap gap-4">
        {actions.has('call') && (
          <a
            href={PHONE_HREF}
            className="px-6 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors"
          >
            Call {CONFIRMED_PHONE}
          </a>
        )}
        {actions.has('whatsapp') && whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-white/20 text-white rounded-full hover:border-primary/40 hover:text-primary transition-all"
          >
            WhatsApp
          </a>
        )}
        {actions.has('contact_form') && (
          <Link
            href="/contact"
            className="px-6 py-3 border border-white/20 text-white rounded-full hover:border-primary/40 hover:text-primary transition-all"
          >
            Send a project enquiry
          </Link>
        )}
      </div>
    </div>
  );
}

function Related({ links }: { links: string[] }) {
  if (links.length === 0) return null;
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-white mb-4">Related</h2>
      <ul className="space-y-2">
        {links.map((href) => (
          <li key={href}>
            <Link href={href} className="text-primary underline">
              {href}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SeoPageRenderer({ page }: { page: SeoPage }) {
  const lang = isMarathi(page) ? 'mr' : 'en';
  const jsonLd = (() => {
    switch (page.type) {
      case 'service_hub':
        return {
          '@context': 'https://schema.org',
          '@graph': [
            professionalService(page.slug, ['Vaijapur', 'Chhatrapati Sambhajinagar']),
            {
              '@type': 'Person',
              '@id': `${doc.site}#dinesh`,
              name: 'Dinesh Pawar',
              url: doc.site,
              jobTitle: 'Full Stack Web Developer',
            },
            breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: page.h1, path: page.slug }]),
          ],
        };
      case 'location':
        return {
          '@context': 'https://schema.org',
          '@graph': [
            professionalService(page.slug, 'Chhatrapati Sambhajinagar'),
            {
              '@type': 'Person',
              '@id': `${doc.site}#dinesh`,
              name: 'Dinesh Pawar',
              url: doc.site,
              jobTitle: 'Full Stack Web Developer',
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Freelance Web Developer', path: '/freelance-web-developer' },
              { name: page.h1, path: page.slug },
            ]),
          ],
        };
      case 'industry':
        return servicePage(page.slug, ['Vaijapur', 'Chhatrapati Sambhajinagar']);
      case 'blog':
        return blogPosting(page);
    }
  })();

  return (
    <>
      <JsonLd data={jsonLd} />
      <section
        lang={lang}
        className="w-full py-8 md:py-12"
      >
        <div className="max-w-4xl mx-auto">
          <Breadcrumb page={page} />

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            {page.h1}
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            {page.answer_block}
          </p>

          {page.sections.map((section) => (
            <div key={section.h2} className="mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">{section.h2}</h2>
              {section.blocks.map((block, index) => (
                <div key={`${section.h2}-${index}`}>{renderBlock(block)}</div>
              ))}
            </div>
          ))}

          <h2 id="faq" className="text-3xl font-bold text-white mb-4">
            Frequently asked questions
          </h2>
          <div className="space-y-6 mb-12">
            {page.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-white font-semibold text-lg mb-2">{faq.question}</h3>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <Cta page={page} />
          <Related links={page.internal_links} />
        </div>
      </section>
    </>
  );
}