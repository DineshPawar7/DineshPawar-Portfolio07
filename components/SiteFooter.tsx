import Link from "next/link";
import { TOOLS } from "@/data/tools";
import { RESOURCES } from "@/data/resources";

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-5 py-12 grid gap-10 md:grid-cols-[1.1fr_1fr_1.4fr]">
        <div>
          <p className="font-display text-lg font-semibold mb-2">Creator Toolkit</p>
          <p className="text-sm text-[var(--ink-soft)] max-w-sm">
            Free Instagram tools and practical guides for creators and small
            businesses. Built by Dinesh Pawar, maker of{" "}
            <Link
              href="https://grohubz.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-signal text-[var(--ink)]"
            >
              Grohubz
            </Link>
            .
          </p>
        </div>
        <div>
          <p className="text-xs font-mono-data text-[var(--ink-faint)] mb-3 uppercase tracking-wide">Guides</p>
          <div className="flex flex-col gap-2 text-sm">
            {RESOURCES.map((r) => (
              <Link
                key={r.slug}
                href={`/resources/${r.slug}`}
                className="text-[var(--ink-soft)] hover:text-[var(--signal)] transition-colors"
              >
                {r.shortTitle}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-mono-data text-[var(--ink-faint)] mb-3 uppercase tracking-wide">Free tools</p>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {TOOLS.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="text-[var(--ink-soft)] hover:text-[var(--signal)] transition-colors truncate"
              >
                {t.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pb-8 flex flex-col sm:flex-row justify-between gap-2 text-xs text-[var(--ink-faint)]">
        <p>© {new Date().getFullYear()} Creator Toolkit. Independent resource hub.</p>
        <p>
          Looking for Instagram DM automation?{" "}
          <Link href="https://grohubz.com" target="_blank" rel="noopener noreferrer" className="underline-signal">
            Try Grohubz
          </Link>
        </p>
      </div>
    </footer>
  );
}
