import content from '@/data/seo/content.json';

export type Block =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] };

export type Section = { h2: string; blocks: Block[] };
export type Faq = { question: string; answer: string };
export type Cta = { heading: string; text: string; actions: string[] };

export type SeoPage = {
  type: 'service_hub' | 'location' | 'industry' | 'blog';
  slug: string;
  lang?: 'en' | 'mr';
  title: string;
  meta_description: string;
  h1: string;
  primary_keyword: string;
  secondary_keywords: string[];
  answer_block: string;
  sections: Section[];
  faqs: Faq[];
  internal_links: string[];
  cta: Cta;
};

export type ContentDoc = {
  version: string;
  updated: string;
  site: string;
  target_locations: string[];
  business: {
    name: string;
    phone: string;
    whatsapp: string | null;
    email: string | null;
    address: string | null;
    starting_prices: string | null;
    delivery_timelines: string | null;
    support_terms: string | null;
    sameAs: string[];
    projects: { name: string; url: string }[];
    rule: string;
  };
  owner_must_confirm: string[];
  pages: SeoPage[];
};

export const doc = content as unknown as ContentDoc;

export const pages = doc.pages;

export const getPage = (slug: string): SeoPage | undefined =>
  pages.find((p) => p.slug === slug);

export const baseUrl = doc.site;

export const isMarathi = (page: SeoPage): boolean => page.lang === 'mr';