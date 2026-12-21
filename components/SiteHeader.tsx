import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--paper)]/95 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between gap-4">
        <Link href="/tools" className="flex items-baseline gap-2 min-w-0">
          <span className="font-display text-xl font-semibold tracking-tight">
            Creator Toolkit
          </span>
          <span className="hidden sm:inline text-xs font-mono-data text-[var(--ink-faint)]">
            free Instagram tools & guides
          </span>
        </Link>
        <nav className="flex items-center gap-4 sm:gap-5 text-sm">
          <Link href="/tools" className="hover:text-[var(--signal)] transition-colors">
            Tools
          </Link>
          <Link href="/resources" className="hover:text-[var(--signal)] transition-colors">
            Guides
          </Link>
          <Link
            href="https://grohubz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ink-soft)] hover:text-[var(--signal)] transition-colors"
          >
            Grohubz
          </Link>
        </nav>
      </div>
      <div className="tick-rule" />
    </header>
  );
}
