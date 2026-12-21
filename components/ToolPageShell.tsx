import Link from "next/link";
import type { ToolConfig } from "@/data/tools";
import { RESOURCES } from "@/data/resources";
import ToolWidget from "@/components/tools/ToolWidget";
import GrohubzPromo from "@/components/GrohubzPromo";

function relatedResourcesForTool(tool: ToolConfig) {
  const text = `${tool.slug} ${tool.title} ${tool.keyword} ${tool.category}`.toLowerCase();
  return RESOURCES.filter((r) => {
    const hay = `${r.slug} ${r.keyword} ${r.title}`.toLowerCase();
    if (text.includes("caption") || text.includes("hashtag") || text.includes("bio") || text.includes("line break") || text.includes("invisible")) {
      return hay.includes("auto reply") || hay.includes("comment") || hay.includes("dm automation");
    }
    if (text.includes("engagement") || text.includes("follower") || text.includes("sponsored") || text.includes("rate") || text.includes("growth") || text.includes("media kit")) {
      return hay.includes("lead generation") || hay.includes("dm automation");
    }
    if (text.includes("qr") || text.includes("reel")) {
      return hay.includes("comment") || hay.includes("lead generation");
    }
    return hay.includes("dm automation");
  }).slice(0, 2);
}

export default function ToolPageShell({ tool }: { tool: ToolConfig }) {
  const relatedResources = relatedResourcesForTool(tool);
  return (
    <article className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <nav className="text-xs text-[var(--ink-faint)] mb-6 flex gap-1.5 flex-wrap" aria-label="Breadcrumb">
        <Link href="/tools" className="hover:text-[var(--signal)]">Creator Toolkit</Link>
        <span>/</span>
        <span>{tool.category}</span>
        <span>/</span>
        <span className="text-[var(--ink)]">{tool.shortTitle}</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-semibold leading-tight mb-3">{tool.title}</h1>
      <p className="text-[var(--ink-soft)] text-base sm:text-lg mb-6 max-w-2xl">{tool.description}</p>

      <div className="tick-rule mb-8" />

      <section className="device-panel p-5 sm:p-7 mb-6">
        <ToolWidget tool={tool} />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">How this tool works</h2>
        <p className="text-[var(--ink-soft)] mb-4">{tool.intro}</p>
        <ol className="list-decimal pl-5 space-y-2 text-[var(--ink-soft)]">
          {tool.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-3">Tips to get better results</h2>
        <ul className="list-disc pl-5 space-y-2 text-[var(--ink-soft)]">
          {tool.tips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <GrohubzPromo variant="card" context="handling repetitive Instagram DMs and comment replies" />
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
        <div className="flex flex-col divide-y divide-[var(--line)]">
          {tool.faqs.map((f, i) => (
            <div key={i} className="py-4">
              <p className="font-medium mb-1.5">{f.q}</p>
              <p className="text-[var(--ink-soft)] text-sm">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {relatedResources.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Related guides</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {relatedResources.map((r) => (
              <Link
                key={r.slug}
                href={`/resources/${r.slug}`}
                className="device-panel p-4 flex flex-col gap-1 hover:border-[var(--signal)] transition-colors"
              >
                <span className="font-medium text-sm">{r.shortTitle}</span>
                <span className="text-xs text-[var(--ink-soft)] line-clamp-2">{r.description}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8">
        <GrohubzPromo variant="footnote" />
      </div>

      {/* Structured data for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: tool.title,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Web",
            url: `https://dineshpawar.work/tools/${tool.slug}`,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            description: tool.description,
            author: {
              "@type": "Person",
              name: "Dinesh Pawar",
              url: "https://dineshpawar.work",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Creator Toolkit", item: "https://dineshpawar.work/tools" },
              { "@type": "ListItem", position: 2, name: tool.category, item: "https://dineshpawar.work/tools" },
              { "@type": "ListItem", position: 3, name: tool.shortTitle, item: `https://dineshpawar.work/tools/${tool.slug}` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: tool.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </article>
  );
}
