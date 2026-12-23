import Link from "next/link";
import type { Metadata } from "next";
import { RESOURCES } from "@/data/resources";
import GrohubzPromo from "@/components/GrohubzPromo";

export const metadata: Metadata = {
  title: "Instagram Growth Guides for Creators & Small Businesses",
  description:
    "Practical guides on Instagram DM automation, comment-to-DM, auto replies, and lead generation. Clear, actionable resources for creators and small businesses.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Instagram Growth Guides for Creators & Small Businesses",
    description:
      "Practical guides on Instagram DM automation, comment-to-DM, auto replies, and lead generation.",
    url: "/resources",
    type: "website",
  },
};

export default function ResourcesPage() {
  const itemList = RESOURCES.map((r, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: r.title,
    url: `https://dineshpawar.work/resources/${r.slug}`,
  }));

  return (
    <div>
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:pt-20 sm:pb-14">
        <p className="text-xs font-mono-data text-[var(--signal-ink)] mb-3">
          GUIDES · PRACTICAL · NO FLUFF
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.08] max-w-3xl mb-5">
          Instagram guides for creators who want to work smarter.
        </h1>
        <p className="text-lg text-[var(--ink-soft)] max-w-2xl">
          Plain-English guides on DM automation, comment-to-DM workflows, auto
          replies, and lead generation — written for creators and small
          businesses, not marketers.
        </p>
      </section>

      <div className="tick-rule" />

      <section className="mx-auto max-w-6xl px-5 py-14 grid gap-6 md:grid-cols-2">
        {RESOURCES.map((r) => (
          <Link
            key={r.slug}
            href={`/resources/${r.slug}`}
            className="device-panel p-6 flex flex-col gap-3 hover:border-[var(--signal)] transition-colors"
          >
            <p className="text-[10px] uppercase tracking-wide font-mono-data text-[var(--ink-faint)]">
              {r.readMinutes} min read · Updated {r.updated}
            </p>
            <h2 className="text-xl font-semibold leading-snug">{r.title}</h2>
            <p className="text-sm text-[var(--ink-soft)] line-clamp-3">{r.description}</p>
            <span className="text-xs font-mono-data text-[var(--signal-ink)] mt-1">Read guide →</span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <GrohubzPromo context="handling repetitive Instagram DMs and comment replies" />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Instagram Growth Guides",
            description:
              "Practical guides on Instagram DM automation, comment-to-DM, auto replies, and lead generation.",
            url: "https://dineshpawar.work/resources",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: itemList,
            },
          }),
        }}
      />
    </div>
  );
}
