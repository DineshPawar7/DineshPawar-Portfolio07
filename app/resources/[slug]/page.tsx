import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RESOURCES, getResourceBySlug } from "@/data/resources";
import { getToolBySlug } from "@/data/tools";
import GrohubzPromo from "@/components/GrohubzPromo";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const r = getResourceBySlug(params.slug);
  if (!r) return {};
  return {
    title: r.title,
    description: r.description,
    keywords: [r.keyword, "Instagram automation", "creator tools", "Grohubz"],
    alternates: { canonical: `/resources/${r.slug}` },
    openGraph: {
      title: r.title,
      description: r.description,
      url: `/resources/${r.slug}`,
      type: "article",
      publishedTime: r.published,
      modifiedTime: r.updated,
      authors: ["https://dineshpawar.work"],
    },
    twitter: {
      card: "summary_large_image",
      title: r.title,
      description: r.description,
    },
  };
}

export default function ResourcePage({ params }: Props) {
  const r = getResourceBySlug(params.slug);
  if (!r) notFound();

  const relatedTools = (r.relatedToolSlugs ?? [])
    .map((s) => getToolBySlug(s))
    .filter(Boolean);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: r.title,
    description: r.description,
    datePublished: r.published,
    dateModified: r.updated,
    author: {
      "@type": "Person",
      name: "Dinesh Pawar",
      url: "https://dineshpawar.work",
    },
    publisher: {
      "@type": "Person",
      name: "Dinesh Pawar",
      url: "https://dineshpawar.work",
    },
    mainEntityOfPage: `https://dineshpawar.work/resources/${r.slug}`,
    keywords: r.keyword,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: r.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Creator Toolkit", item: "https://dineshpawar.work/tools" },
      { "@type": "ListItem", position: 2, name: "Guides", item: "https://dineshpawar.work/resources" },
      { "@type": "ListItem", position: 3, name: r.shortTitle, item: `https://dineshpawar.work/resources/${r.slug}` },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <nav className="text-xs text-[var(--ink-faint)] mb-6 flex gap-1.5 flex-wrap" aria-label="Breadcrumb">
        <Link href="/tools" className="hover:text-[var(--signal)]">Creator Toolkit</Link>
        <span>/</span>
        <Link href="/resources" className="hover:text-[var(--signal)]">Guides</Link>
        <span>/</span>
        <span className="text-[var(--ink)]">{r.shortTitle}</span>
      </nav>

      <p className="text-xs font-mono-data text-[var(--signal-ink)] mb-3 uppercase tracking-wide">
        Guide · {r.readMinutes} min read · Updated {r.updated}
      </p>
      <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-4">{r.title}</h1>
      <p className="text-[var(--ink-soft)] text-base sm:text-lg mb-6 max-w-2xl">{r.intro}</p>

      <div className="tick-rule mb-8" />

      <div className="space-y-10">
        {r.sections.map((s, i) => (
          <section key={i}>
            <h2 className="text-xl font-semibold mb-3">{s.heading}</h2>
            <div className="space-y-3">
              {s.paragraphs.map((p, j) => (
                <p key={j} className="text-[var(--ink-soft)] leading-relaxed">{p}</p>
              ))}
            </div>
            {s.bullets && (
              <ul className="list-disc pl-5 space-y-2 text-[var(--ink-soft)] mt-4">
                {s.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="my-10">
        <GrohubzPromo
          variant="card"
          context={r.grohubzContext}
        />
        {r.grohubzPath && (
          <p className="text-sm text-[var(--ink-soft)] mt-4">
            Relevant Grohubz feature:{" "}
            <a
              href={`https://grohubz.com${r.grohubzPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-signal text-[var(--ink)]"
            >
              grohubz.com{r.grohubzPath}
            </a>
          </p>
        )}
      </div>

      {relatedTools.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Related free tools</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedTools.map((t) => (
              <Link
                key={t!.slug}
                href={`/tools/${t!.slug}`}
                className="device-panel p-4 flex flex-col gap-1 hover:border-[var(--signal)] transition-colors"
              >
                <span className="font-medium text-sm">{t!.shortTitle}</span>
                <span className="text-xs text-[var(--ink-soft)] line-clamp-2">{t!.description}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
        <div className="flex flex-col divide-y divide-[var(--line)]">
          {r.faqs.map((f, i) => (
            <div key={i} className="py-4">
              <p className="font-medium mb-1.5">{f.q}</p>
              <p className="text-[var(--ink-soft)] text-sm">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <GrohubzPromo variant="banner" context={r.grohubzContext} />

      <div className="mt-8 text-xs text-[var(--ink-faint)]">
        <p>
          Written by{" "}
          <Link href="/" className="underline-signal">
            Dinesh Pawar
          </Link>
          . This guide is for informational purposes and reflects practical product/creator workflows.
        </p>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
    </article>
  );
}
