import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type GrohubzPromoProps = {
  variant?: "banner" | "inline" | "footnote" | "card";
  context?: string;
};

/**
 * Soft, contextual Grohubz mention used inside creator-resource pages.
 * Framed as a builder note / relevant next step, not a generic ad.
 */
export default function GrohubzPromo({
  variant = "banner",
  context = "handling repetitive Instagram DMs and comment replies",
}: GrohubzPromoProps) {
  if (variant === "inline") {
    return (
      <p className="text-sm text-[var(--ink-soft)]">
        If you&apos;re turning this into a repeatable workflow,{" "}
        <Link
          href="https://grohubz.com"
          className="underline-signal font-medium text-[var(--ink)]"
          target="_blank"
          rel="noopener noreferrer"
        >
          Grohubz
        </Link>{" "}
        is a practical option for {context}.
      </p>
    );
  }

  if (variant === "footnote") {
    return (
      <p className="text-xs text-[var(--ink-faint)]">
        This free tool is part of an independent creator resource hub by Dinesh
        Pawar, who also builds{" "}
        <Link href="https://grohubz.com" className="underline-signal" target="_blank" rel="noopener noreferrer">
          Grohubz
        </Link>
        .
      </p>
    );
  }

  if (variant === "card") {
    return (
      <div className="device-panel p-5 flex flex-col gap-2">
        <span className="text-xs font-mono-data text-[var(--signal-ink)]">BUILDER NOTE</span>
        <h3 className="text-lg font-semibold">When manual replies stop scaling</h3>
        <p className="text-sm text-[var(--ink-soft)]">
          I built these free tools for quick checks. For the next step — {context} — I use{" "}
          <span className="text-[var(--ink)] font-medium">Grohubz</span>. It handles
          comment-to-DM and keyword replies so you don&apos;t have to copy-paste the same answer.
        </p>
        <Link
          href="https://grohubz.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-1 text-sm font-medium text-[var(--ink)] underline-signal"
        >
          See how Grohubz works <ArrowUpRight size={14} />
        </Link>
      </div>
    );
  }

  return (
    <div className="border border-[var(--line)] bg-[var(--paper)] rounded-sm p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
      <div>
        <p className="text-xs font-mono-data text-[var(--signal-ink)] mb-1">
          RELEVANT NEXT STEP
        </p>
        <p className="text-sm sm:text-base text-[var(--ink-soft)]">
          These tools help you get the details right. If the bottleneck is replying to the
          same DMs and comments over and over,{" "}
          <span className="font-semibold text-[var(--ink)]">Grohubz</span> automates that part
          without changing how you create content.
        </p>
      </div>
      <Link
        href="https://grohubz.com"
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 inline-flex items-center gap-1 rounded-sm bg-[var(--ink)] text-[var(--paper)] px-4 py-2 text-sm font-medium hover:bg-[var(--signal)] transition-colors"
      >
        Explore Grohubz <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}
