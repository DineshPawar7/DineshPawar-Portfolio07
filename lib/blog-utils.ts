import { type PostCategory, type PostStatus } from '@/lib/blog-constants';

const SLUG_MAX = 180;

export function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, SLUG_MAX)
    .replace(/-+$/g, '');

  return base || 'post';
}

export function normalizeSlug(input: string): string {
  return slugify(input);
}

export function isValidCategory(value: unknown): value is PostCategory {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 60;
}

export function isValidStatus(value: unknown): value is PostStatus {
  return value === 'draft' || value === 'published';
}

export function cleanString(value: unknown, max = 5000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export function cleanOptionalUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed.slice(0, 500);
  try {
    const url = new URL(trimmed);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
    return url.toString().slice(0, 500);
  } catch {
    return '';
  }
}

export function makeExcerpt(content: string, max = 180): string {
  const plain = content
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~>#-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= max) return plain;
  return plain.slice(0, max).replace(/\s+\S*$/, '').trim() + '…';
}

export function estimateReadingMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatPostDate(date: Date | string | null | undefined): string {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHref(href: string): string {
  const trimmed = href.trim();
  if (!trimmed) return '#';
  if (trimmed.startsWith('/') || trimmed.startsWith('#') || trimmed.startsWith('mailto:')) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.toString();
  } catch {
    return '#';
  }
  return '#';
}

function renderInline(text: string): string {
  let out = escapeHtml(text);
  // code
  out = out.replace(/`([^`]+)`/g, (_, code) => `<code class="rounded bg-white/10 px-1.5 py-0.5 text-[0.9em] text-primary">${code}</code>`);
  // images ![alt](url)
  out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
    const safeSrc = sanitizeHref(src);
    if (safeSrc === '#') return escapeHtml(alt);
    return `<img src="${escapeHtml(safeSrc)}" alt="${alt}" class="my-4 rounded-2xl border border-white/10 max-w-full h-auto" loading="lazy" />`;
  });
  // links [text](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    const safeHref = sanitizeHref(href);
    const external = safeHref.startsWith('http');
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${escapeHtml(safeHref)}" class="text-primary underline underline-offset-2 hover:text-white"${attrs}>${label}</a>`;
  });
  // bold + italic
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-white">$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

export function renderMarkdownToHtml(markdown: string): string {
  const src = markdown.replace(/\r\n/g, '\n').trim();
  if (!src) return '';

  const lines = src.split('\n');
  const html: string[] = [];
  let i = 0;

  const flushParagraph = (buf: string[]) => {
    const text = buf.join(' ').trim();
    if (text) html.push(`<p class="text-gray-300 leading-relaxed mb-4">${renderInline(text)}</p>`);
    buf.length = 0;
  };

  while (i < lines.length) {
    const line = lines[i];

    // fenced code block
    if (line.trim().startsWith('```')) {
      i++;
      const code: string[] = [];
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        code.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++; // closing fence
      html.push(
        `<pre class="mb-4 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-4 text-sm leading-relaxed"><code class="text-gray-200">${escapeHtml(code.join('\n'))}</code></pre>`,
      );
      continue;
    }

    // heading
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = renderInline(heading[2].trim());
      const tag = level === 1 ? 'h2' : level === 2 ? 'h3' : 'h4';
      const cls =
        level === 1
          ? 'text-2xl md:text-3xl font-bold text-white mt-8 mb-4'
          : level === 2
            ? 'text-xl md:text-2xl font-semibold text-white mt-7 mb-3'
            : 'text-lg font-semibold text-white mt-6 mb-2';
      html.push(`<${tag} class="${cls}">${text}</${tag}>`);
      i++;
      continue;
    }

    // unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i++;
      }
      html.push(
        `<ul class="list-disc pl-6 space-y-2 text-gray-300 mb-4">${items.map((it) => `<li>${renderInline(it.trim())}</li>`).join('')}</ul>`,
      );
      continue;
    }

    // ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i++;
      }
      html.push(
        `<ol class="list-decimal pl-6 space-y-2 text-gray-300 mb-4">${items.map((it) => `<li>${renderInline(it.trim())}</li>`).join('')}</ol>`,
      );
      continue;
    }

    // blank line
    if (!line.trim()) {
      i++;
      continue;
    }

    // paragraph (collect contiguous non-special lines)
    const buf: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !/^(#{1,3})\s+/.test(lines[i]) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      buf.push(lines[i].trim());
      i++;
    }
    flushParagraph(buf);
  }

  return html.join('\n');
}

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'https://dineshpawar.work').replace(/\/+$/, '');
}
