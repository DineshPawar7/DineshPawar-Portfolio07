import type { Metadata } from 'next';
import Link from 'next/link';

const SITE = 'https://dineshpawar.work';
const URL = `${SITE}/freelancer`;
const TITLE = 'Freelance Web Developer in Vaijapur & Sambhajinagar | Dinesh Pawar';
const DESCRIPTION =
  'Dinesh Pawar builds business websites, online stores and web applications for clients in Vaijapur, Chhatrapati Sambhajinagar (Aurangabad) and across India.';
const PHONE = '+918446862383';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    locale: 'en_IN',
    siteName: 'Dinesh Pawar',
    images: [{ url: `${SITE}/og-image.jpg`, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [`${SITE}/og-image.jpg`],
  },
};

const services = [
  {
    number: '01',
    title: 'Business websites',
    text: 'Clear, mobile-friendly websites that explain your services and make it easy for customers to get in touch.',
  },
  {
    number: '02',
    title: 'Online stores',
    text: 'E-commerce experiences for businesses that need to present products and accept online orders.',
  },
  {
    number: '03',
    title: 'Web applications',
    text: 'Custom dashboards and tools for managing workflows, records, bookings or leads.',
  },
  {
    number: '04',
    title: 'Shopify apps',
    text: 'Custom Shopify functionality designed around a store’s requirements.',
  },
];

const projects = [
  {
    name: 'Grohubz',
    url: 'https://grohubz.com',
    type: 'SaaS platform',
    text: 'An Instagram DM automation platform for lead capture and engagement workflows.',
  },
  {
    name: 'MH Bharti',
    url: 'https://mhbharti.in',
    type: 'Job portal',
    text: 'A job posting website deployed on AWS, with MongoDB and Amazon S3 for images.',
  },
  {
    name: 'MERN Engineers',
    url: 'https://mernengineers.netlify.app',
    type: 'Agency website',
    text: 'A responsive agency website implemented from a Figma design.',
  },
];

const process = [
  ['Understand the goal', 'Share what your business does, who the website is for and what you want visitors to do.'],
  ['Agree on the scope', 'Review the proposed pages, features and estimate before development begins.'],
  ['Build and review', 'Check a working version, share feedback and confirm the important details on mobile.'],
  ['Launch and check', 'Publish the finished site and verify its key pages, forms and contact links.'],
];

const experience = [
  ['Full Stack Developer, Techsurvi Pvt Ltd', 'Oct 2026 – Present', 'Frontend work on the Retenzy Shopify app used on live merchant stores.'],
  ['Frontend Developer Intern, Buzdealz Pvt Ltd', 'Jul 2025 – Mar 2026', 'Built and maintained the frontend of BuzDealz.com.'],
  ['Full Stack Developer Intern, Koshank Pvt Ltd', 'Feb 2025 – May 2025', 'Built a CRM interface in React with REST API integration.'],
];

const stack = [
  'Next.js',
  'React',
  'TypeScript',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Prisma',
  'MongoDB',
  'Redis',
  'Tailwind CSS',
  'AWS',
  'Docker',
  'Shopify',
];

const faqs = [
  [
    'What does a freelance web developer build?',
    'Depending on the project, I build business websites, online stores, web applications and custom Shopify apps.',
  ],
  [
    'How do I get an estimate for my website?',
    'Tell me about your business, required pages and features. I can then discuss the scope and provide an estimate for the project.',
  ],
  [
    'Do you work with businesses outside these cities?',
    'Yes. I can work remotely with clients across Maharashtra and India.',
  ],
  [
    'Can you update or redesign an existing website?',
    'Yes. Share the current website and the changes you need so we can discuss the right scope.',
  ],
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE}#dinesh`,
      name: 'Dinesh Pawar',
      url: SITE,
      jobTitle: 'Freelance Full Stack Web Developer',
      sameAs: [
        'https://www.linkedin.com/in/dineshpawar07/',
        'https://github.com/DineshPawar7',
        'https://www.instagram.com/dineshpawarr07/',
        'https://www.youtube.com/@DineshPawarr07',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${URL}#service`,
      name: 'Dinesh Pawar – Freelance Web Developer',
      url: URL,
      image: `${SITE}/og-image.jpg`,
      description: DESCRIPTION,
      telephone: PHONE,
      areaServed: [
        { '@type': 'City', name: 'Vaijapur' },
        { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
      ],
      founder: { '@id': `${SITE}#dinesh` },
      serviceType: [
        'Business website development',
        'E-commerce website development',
        'Web application development',
        'Shopify app development',
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
        { '@type': 'ListItem', position: 2, name: 'Freelancer', item: URL },
      ],
    },
  ],
};

const sectionClass = 'border-t border-white/10 py-14 sm:py-16';
const cardClass =
  'rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary/40 sm:p-6';
const primaryAction =
  'inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-black transition-colors hover:bg-white';
const secondaryAction =
  'inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-colors hover:border-primary hover:text-primary';

export default function Freelancer() {
  return (
    <div className="min-h-screen text-gray-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav className="pt-8 text-sm text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-gray-300" aria-current="page">Freelancer</span>
        </nav>

        <header className="relative overflow-hidden py-16 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
          />
          <div className="relative max-w-4xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Dinesh Pawar <span className="px-2 text-gray-600">/</span> Full Stack Developer
            </p>
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              Freelance Web Developer in Vaijapur and Chhatrapati Sambhajinagar
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300 sm:text-xl">
              I’m Dinesh Pawar, a full stack web developer building business websites, online
              stores and web applications for clients in Vaijapur, Chhatrapati Sambhajinagar
              (Aurangabad) and across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${PHONE}`} className={primaryAction}>
                Call to discuss a project
              </a>
              <Link href="/contact" className={secondaryAction}>
                Send a project enquiry
              </Link>
              <a href="#services" className="inline-flex min-h-12 items-center px-3 text-sm text-gray-400 hover:text-white">
                Explore services <span className="ml-2" aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="mt-7 text-sm text-gray-500">
              Working remotely with businesses in Maharashtra and throughout India.
            </p>
          </div>
        </header>

        <section id="services" className={sectionClass}>
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Services</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Websites and web tools built around your business
            </h2>
            <p className="mt-4 leading-7">
              Start with the problem your customers or team need to solve. We can shape the
              required pages and features around that goal.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <article key={service.number} className={cardClass}>
                <p className="text-sm font-semibold text-primary">{service.number}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-2 leading-7">{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">How we work</p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                A clear path from idea to launch
              </h2>
              <p className="mt-4 leading-7">
                You work directly with the developer. We agree on the scope first, then use
                working previews and feedback to move the project forward.
              </p>
            </div>
            <ol className="space-y-6">
              {process.map(([title, text], index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 text-sm font-semibold text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 leading-7">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Selected work</p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projects I’ve worked on
              </h2>
            </div>
            <p className="max-w-lg leading-7">
              A few examples across SaaS, job listings and design-led business websites.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${cardClass} group`}
              >
                <p className="text-sm font-medium text-primary">{project.type}</p>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {project.name}
                  <span className="ml-2 text-sm text-gray-500 transition-colors group-hover:text-primary" aria-hidden="true">↗</span>
                </h3>
                <p className="mt-3 leading-7">{project.text}</p>
                <span className="mt-5 inline-block text-sm text-gray-400 underline underline-offset-4 group-hover:text-primary">
                  View project
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className={sectionClass}>
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Local service areas</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Web development for Vaijapur and Sambhajinagar
            </h2>
            <p className="mt-4 leading-7">
              Explore the local service pages for details about website development for businesses
              in each area.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <Link href="/website-developer-vaijapur" className={`${cardClass} group`}>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">Vaijapur</span>
              <h3 className="mt-3 text-xl font-semibold text-white group-hover:text-primary">
                Website Developer in Vaijapur
              </h3>
              <p className="mt-2 leading-7">Website services and information for Vaijapur businesses.</p>
              <span className="mt-4 inline-block text-sm text-gray-400 underline underline-offset-4 group-hover:text-primary">
                Explore Vaijapur services
              </span>
            </Link>
            <Link href="/website-developer-chhatrapati-sambhajinagar" className={`${cardClass} group`}>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">Chhatrapati Sambhajinagar</span>
              <h3 className="mt-3 text-xl font-semibold text-white group-hover:text-primary">
                Website Developer in Chhatrapati Sambhajinagar (Aurangabad)
              </h3>
              <p className="mt-2 leading-7">Website services for local businesses, institutes and startups.</p>
              <span className="mt-4 inline-block text-sm text-gray-400 underline underline-offset-4 group-hover:text-primary">
                Explore Sambhajinagar services
              </span>
            </Link>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">About</p>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Developer, collaborator and CSE student
              </h2>
              <p className="mt-4 leading-7">
                I have over a year of professional and internship experience and am pursuing a
                B.Tech in Computer Science and Engineering at Hi-Tech Institute of Technology,
                Aurangabad. I work across frontend and backend development, from an initial design
                through implementation and deployment.
              </p>
              <h3 className="mt-7 font-semibold text-white">Technology I work with</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stack.map((technology) => (
                  <li key={technology} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-gray-300">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">Experience</h3>
              <ol className="mt-5 space-y-5 border-l border-white/10 pl-5">
                {experience.map(([role, date, details]) => (
                  <li key={role} className="relative">
                    <span className="absolute -left-[1.57rem] top-1.5 h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                    <h4 className="font-semibold text-white">{role}</h4>
                    <p className="mt-1 text-sm text-primary">{date}</p>
                    <p className="mt-2 leading-7">{details}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className={sectionClass}>
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Helpful answers</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Frequently asked questions
            </h2>
            <div className="mt-6 divide-y divide-white/10">
              {faqs.map(([question, answer]) => (
                <details key={question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white marker:hidden">
                    {question}
                    <span className="text-xl text-primary transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 max-w-2xl leading-7 text-gray-400">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-white/[0.03] to-transparent p-7 sm:mb-16 sm:p-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Start a conversation</p>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a website or web app in mind?
              </h2>
              <p className="mt-4 leading-7">
                Share what your business does and what you need the site to achieve. We can discuss
                the project scope and next steps.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:${PHONE}`} className={primaryAction}>Call Dinesh</a>
              <Link href="/contact" className={secondaryAction}>Send an enquiry</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
