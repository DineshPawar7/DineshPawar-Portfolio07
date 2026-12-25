---
name: dineshpawar-seo-pages
description: Turns content.json into SEO, AEO and GEO ready Next.js pages on dineshpawar.work (freelance hub, Vaijapur and Chhatrapati Sambhajinagar pages, industry pages, blogs). Use whenever asked to build, update or audit these pages.
---

# Build SEO pages from content.json

## Core rule
`content.json` is the source of the page text. Render it **word for word**. Do not rewrite, shorten, summarise, translate or add marketing claims. If something looks wrong or is missing, report it to the owner.

Target only Vaijapur and Chhatrapati Sambhajinagar (Aurangabad). Create no pages for other places and no extra spelling-variant pages.

## Steps
1. Inspect the repository: router type, layout, styles, components. Reuse the existing design.
2. Copy `content.json` to `data/seo/content.json`.
3. Build one renderer and these static routes with `generateStaticParams`: `/freelance-web-developer`, the two location pages, `/industries/[slug]`, `/blog/[slug]`. Add index pages `/industries` and `/blog` listing titles and descriptions.
4. Show the plan and a preview. Deploy only after the owner approves, including the `owner_must_confirm` items.

## Field mapping
| JSON | Output |
|---|---|
| `title` | `<title>` using `title.absolute` |
| `meta_description` | meta description, OG and Twitter description |
| `slug` | route and self canonical |
| `h1` | the only H1 |
| `answer_block` | first paragraph under H1, visible |
| `sections[].h2` | H2 |
| blocks `p`, `h3`, `ul`, `ol`, `table` | matching semantic HTML; tables scroll on mobile |
| `faqs` | visible H2 "Frequently asked questions", each question as H3 |
| `internal_links` | "Related" links, anchor text = target page `h1` |
| `cta` | heading, text, `tel:`, `https://wa.me/<number>`, contact form |
| `lang: "mr"` | wrap article in `lang="mr"`, use a Devanagari capable font |
| `primary_keyword`, `secondary_keywords` | editorial reference only; never render or put in meta keywords |

`business.whatsapp` is null until confirmed: hide the WhatsApp button until then. Render no null field.
The text mentions WhatsApp, so confirm the number before launch.

## Page layout
Breadcrumb, H1, answer block, table of contents (blogs), sections, FAQ, CTA, related links. Blogs also show author "Dinesh Pawar" linked to the home or about page, the real publish date and reading time.

## Technical SEO
- Self canonical on every page. Remove any global canonical pointing to the homepage and fix it on existing pages too.
- `metadataBase`, `en_IN` locale (`mr_IN` for Marathi), OG image.
- `app/sitemap.ts` with all published pages and true `lastModified`; `app/robots.ts` allowing crawl and linking the sitemap. Do not block search crawlers.
- Server render all text. Targets: LCP 2.5 s, INP 200 ms, CLS 0.1.
- Link the hub, both location pages, industries and blog from navigation or footer.

## Structured data
- Every page: `BreadcrumbList`.
- Hub and location pages: `ProfessionalService` with `name`, `url`, `telephone`, `sameAs`, `areaServed`; `Person` for Dinesh. No address while null.
- Industry pages: `Service` with `provider` and `areaServed`.
- Blogs: `BlogPosting` with `headline`, `author`, `datePublished`, `dateModified`, `inLanguage`.
- No `Review` or `AggregateRating`. Do not add FAQ or HowTo markup expecting rich results.

## Publishing order
First the hub, two location pages and the fixes. Then industry pages. Then one or two blogs a week. A blog goes into the sitemap only when published.

## Final checks
- Page text equals JSON text
- One H1, unique title, description and canonical
- No broken internal links, no null or placeholder visible
- JSON-LD passes validation; mobile layout checked
- Report published URLs and remaining owner tasks (Search Console, Business Profile, reviews)

Rankings and AI citations cannot be guaranteed.