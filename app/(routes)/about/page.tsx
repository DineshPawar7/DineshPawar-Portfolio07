import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata, siteUrl } from '@/app/lib/seo';
import { breadcrumbJsonLd, JsonLd } from '@/app/lib/jsonld';

export const metadata: Metadata = pageMetadata({
  title: 'About Dinesh Pawar: Full Stack Web Developer',
  description:
    'Dinesh Pawar is a full stack (MERN) web developer and SaaS builder working with React, Next.js, Node.js and MongoDB. Read the story, skills and background.',
  path: '/about',
});

const skills = [
  'MongoDB',
  'Express.js',
  'React',
  'Node.js',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'HTML5',
  'CSS3',
  'Redux',
  'Tailwind CSS',
  'Socket.io',
  'PostgreSQL',
  'Prisma',
  'Firebase',
  'Redis',
  'AWS',
  'Docker',
  'Git',
  'Postman',
  'Figma',
  'Shopify app development',
];

const profiles = [
  { name: 'GitHub', href: 'https://github.com/DineshPawar7' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/dineshpawar07' },
  { name: 'YouTube', href: 'https://www.youtube.com/@DineshPawarr07' },
  { name: 'Instagram', href: 'https://www.instagram.com/dineshpawarr07' },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ProfilePage',
              mainEntity: { '@id': `${siteUrl}#dinesh` },
              name: 'About Dinesh Pawar',
              url: `${siteUrl}/about`,
            },
            {
              '@type': 'Person',
              '@id': `${siteUrl}#dinesh`,
              name: 'Dinesh Pawar',
              url: siteUrl,
              jobTitle: 'Full Stack Web Developer',
              description:
                'Dinesh Pawar is a full stack (MERN) web developer and SaaS builder who builds websites and web apps for businesses in Vaijapur and Chhatrapati Sambhajinagar, Maharashtra.',
              knowsAbout: [
                'MongoDB',
                'Express.js',
                'React',
                'Node.js',
                'Next.js',
                'TypeScript',
                'Tailwind CSS',
                'PostgreSQL',
                'Prisma',
                'Redis',
                'AWS',
                'Docker',
                'Shopify app development',
              ],
              alumniOf: {
                '@type': 'EducationalOrganization',
                name: 'Hi-Tech Institute of Technology, Aurangabad',
              },
              sameAs: profiles.map((p) => p.href),
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'About Dinesh Pawar', path: '/about' },
            ]),
          ],
        }}
      />

      <section className="w-full py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-300">About</span>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            About Dinesh Pawar
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Dinesh Pawar is a full stack (MERN) web developer and SaaS builder who builds
            websites and web apps. He works with React, Next.js, Node.js, Express and
            MongoDB, and most of his work is for businesses that need a clear online
            presence: a company site, an online store or a web app around one real
            workflow.
          </p>

          <h2 className="text-3xl font-bold text-white mb-4">How I work</h2>
          <div className="space-y-4 text-gray-300 leading-relaxed mb-12">
            <p>
              I start with the problem the business needs solved, not with a template. That
              usually means agreeing on a small first version, showing it in a working link
              early, and keeping the written scope and price clear so nothing surprises you
              later.
            </p>
            <p>
              I care about speed, mobile usability and clean code that someone else can
              maintain. When a site is launched, you get the details to run it yourself
              rather than depending on one account.
            </p>
          </div>

          <h2 className="text-3xl font-bold text-white mb-4">Skills and tools</h2>
          <ul className="flex flex-wrap gap-2 mb-12">
            {skills.map((skill) => (
              <li
                key={skill}
                className="bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm text-gray-300"
              >
                {skill}
              </li>
            ))}
          </ul>

          <h2 className="text-3xl font-bold text-white mb-4">Experience and education</h2>
          <div className="space-y-6 text-gray-300 leading-relaxed mb-12">
            <div>
              <h3 className="text-white font-semibold text-lg">
                Full Stack Developer, Techsurvi Pvt Ltd
              </h3>
              <p className="text-sm text-gray-500">From Oct 2026</p>
              <p className="mt-2">
                Develop and improve frontend UI components for the Retenzy Shopify app,
                which runs live on merchant Shopify stores. Debug, modify and maintain
                application code and carry out functional and manual testing before release.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">
                Frontend Developer (Intern), Buzdealz Pvt Ltd
              </h3>
              <p className="text-sm text-gray-500">Jul 2025 - Mar 2026</p>
              <p className="mt-2">
                Developed and managed the frontend of BuzDealz.com, built a responsive
                interface, integrated it with backend APIs and kept improving performance
                and user experience.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">
                Full Stack Web Developer (Intern), Koshank Pvt Ltd
              </h3>
              <p className="text-sm text-gray-500">Feb 2025 - May 2025</p>
              <p className="mt-2">
                Built the complete CRM UI from scratch in React and integrated REST APIs to
                fetch and display dynamic data.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">
                B.Tech CSE, Hi-Tech Institute of Technology, Aurangabad
              </h3>
              <p className="text-sm text-gray-500">From 2021</p>
              <p className="mt-2">
                Also completed Full Stack training with Internshala.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-white mb-4">Profiles</h2>
          <ul className="flex flex-wrap gap-4 mb-12">
            {profiles.map((profile) => (
              <li key={profile.name}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  {profile.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="bg-[#1a1a1a] border border-white/10 p-8 rounded-3xl">
            <h2 className="text-2xl font-bold text-white mb-3">
              Working with Dinesh
            </h2>
            <p className="text-gray-400 mb-6">
              Most work is for businesses in and around Vaijapur and Chhatrapati
              Sambhajinagar, but remote projects are possible. Share what you need and
              Dinesh will reply with a scope and quote. See the{' '}
              <Link
                href="/website-developer-vaijapur"
                className="text-primary underline"
              >
                Vaijapur page
              </Link>{' '}
              or the{' '}
              <Link
                href="/website-developer-chhatrapati-sambhajinagar"
                className="text-primary underline"
              >
                Sambhajinagar page
              </Link>{' '}
              for local details.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/freelance-web-developer"
                className="px-6 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors"
              >
                Freelance services
              </Link>
              <Link
                href="/projects"
                className="px-6 py-3 border border-white/20 text-white rounded-full hover:border-primary/40 hover:text-primary transition-all"
              >
                See projects
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}