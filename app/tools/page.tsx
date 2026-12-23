import Link from "next/link";
import type { Metadata } from "next";
import { TOOLS, type ToolCategory } from "@/data/tools";
import { RESOURCES } from "@/data/resources";
import GrohubzPromo from "@/components/GrohubzPromo";

export const metadata: Metadata = {
  title: "Free Instagram Tools — Counters, Size Checkers & Calculators",
  description:
    "Free Instagram tools for creators and small businesses: caption counters, bio checker, size checkers, engagement calculators, QR code generator and more. No signup, runs in your browser.",
  keywords: [
    "instagram tools",
    "instagram caption character counter",
    "instagram bio character counter",
    "instagram hashtag counter",
    "instagram engagement rate calculator",
    "instagram reel size checker",
    "free instagram tools",
  ],
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Free Instagram Tools — Creator Toolkit",
    description:
      "Free browser-based Instagram tools for creators and small businesses. No signup required.",
    url: "/tools",
    type: "website",
  },
};
 
const CATEGORIES: ToolCategory[] = [
  "Text & Captions",
  "Sizes & Dimensions",
  "Growth & Money",
  "Preview & Generate",
];

export default function ToolsPage() {
  const itemList = TOOLS.map((tool, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: tool.title,
    url: `https://dineshpawar.work/tools/${tool.slug}`,
  }));

  return (
    <div>
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:pt-20 sm:pb-14">
        <p className="text-xs font-mono-data text-[var(--signal-ink)] mb-3">
          25 FREE TOOLS · NO SIGNUP · RUNS IN YOUR BROWSER
        </p>
        <h1 className="text-4xl sm:text-6xl font-semibold leading-[1.05] max-w-3xl mb-5">
          Free Instagram tools for creators and small businesses.
        </h1>
        <p className="text-lg text-[var(--ink-soft)] max-w-2xl mb-8">
          Check caption length, fix line breaks, verify reel sizes, calculate
          engagement rate, and generate QR codes — fast, free, and private.
          Built by{" "}
          <Link href="/" className="underline-signal text-[var(--ink)]">
            Dinesh Pawar
          </Link>
          .
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <Link href="/resources" className="device-panel px-4 py-2 hover:border-[var(--signal)] transition-colors">
            Read practical guides →
          </Link>
          <a
            href="https://grohubz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="device-panel px-4 py-2 hover:border-[var(--signal)] transition-colors text-[var(--ink-soft)]"
          >
            Need DM automation? See Grohubz
          </a>
        </div>
      </section>

      <div className="tick-rule" />

      <section id="tools" className="mx-auto max-w-6xl px-5 py-14 flex flex-col gap-14">
        {CATEGORIES.map((cat) => {
          const items = TOOLS.filter((t) => t.category === cat);
          return (
            <div key={cat}>
              <h2 className="text-2xl font-semibold mb-5">{cat}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="device-panel p-5 flex flex-col gap-2 hover:border-[var(--signal)] transition-colors"
                  >
                    <span className="font-medium">{tool.shortTitle}</span>
                    <span className="text-sm text-[var(--ink-soft)] line-clamp-2">{tool.description}</span>
                    <span className="text-xs font-mono-data text-[var(--signal-ink)] mt-1">Open tool →</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10">
        <div className="mb-6">
          <p className="text-xs font-mono-data text-[var(--signal-ink)] mb-2 uppercase tracking-wide">Guides</p>
          <h2 className="text-2xl font-semibold mb-2">Practical Instagram guides</h2>
          <p className="text-[var(--ink-soft)] max-w-2xl">
            The tools handle quick checks. These guides explain the workflows behind them.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {RESOURCES.map((r) => (
            <Link
              key={r.slug}
              href={`/resources/${r.slug}`}
              className="device-panel p-5 flex flex-col gap-2 hover:border-[var(--signal)] transition-colors"
            >
              <span className="font-medium">{r.shortTitle}</span>
              <span className="text-sm text-[var(--ink-soft)] line-clamp-2">{r.description}</span>
              <span className="text-xs font-mono-data text-[var(--signal-ink)] mt-1">Read guide →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <GrohubzPromo
          variant="banner"
          context="handling repetitive Instagram DMs, comment replies, and lead capture"
        />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                name: "Free Instagram Tools",
                description:
                  "Free browser-based Instagram tools for creators and small businesses.",
                url: "https://dineshpawar.work/tools",
                author: {
                  "@type": "Person",
                  name: "Dinesh Pawar",
                  url: "https://dineshpawar.work",
                },
              },
              {
                "@type": "ItemList",
                name: "Free Instagram tools",
                itemListElement: itemList,
              },
            ],
          }),
        }}
      />
    </div>
  );
}
