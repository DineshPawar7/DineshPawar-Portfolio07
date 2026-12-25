import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import MhbhartiImage from '@/public/images/mhbharti.png';
import { pageMetadata, siteUrl } from '@/app/lib/seo';
import { breadcrumbJsonLd, JsonLd } from '@/app/lib/jsonld';

export const metadata: Metadata = pageMetadata({
  title: 'MH Bharti: AWS Job Posting Website by Dinesh Pawar',
  description:
    'MH Bharti is a job posting website deployed on AWS EC2 with MongoDB and Amazon S3 for image storage. Built by Dinesh Pawar, Full Stack Developer.',
  path: '/projects/mh-bharti',
});

export default function MhbhartiCaseStudy() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CreativeWork',
              name: 'MH Bharti',
              url: 'https://mhbharti.in',
              creator: { '@id': `${siteUrl}#dinesh` },
              description:
                'Job posting website deployed on AWS EC2, using MongoDB and Amazon S3 for image storage.',
              keywords: 'job website, AWS EC2, MongoDB, S3, Node.js',
            },
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Projects', path: '/projects' },
              { name: 'MH Bharti', path: '/projects/mh-bharti' },
            ]),
          ],
        }}
      />

      <section className="w-full py-12 px-2">
        <div className="max-w-5xl mx-auto bg-[#1a1a1a] border border-white/10 p-8 md:p-12 rounded-3xl">
          <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/projects" className="hover:text-primary">
              Projects
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-300">MH Bharti</span>
          </nav>

          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">MH Bharti</h1>
          <p className="text-xl text-gray-400 mb-8">
            A job posting website deployed on AWS EC2, with MongoDB for data and Amazon S3
            for image storage.
          </p>

          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-dark mb-8">
            <Image
              src={MhbhartiImage}
              alt="MH Bharti job posting website hosted on AWS"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">The problem</h2>
              <p className="text-gray-300 leading-relaxed">
                A job listing site needs to handle many listings, store posting images and
                remain reachable by job seekers without a dedicated data centre.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">My role and solution</h2>
              <p className="text-gray-300 leading-relaxed">
                I developed and deployed the site on AWS EC2 with MongoDB, using Amazon S3
                for image storage so file handling stays separate from the application
                server.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">Stack</h2>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✦</span>
                  AWS EC2 for hosting
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✦</span>
                  MongoDB for data
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✦</span>
                  Amazon S3 for image storage
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">✦</span>
                  Node.js / Express backend
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white mb-4">Live site</h2>
              <p className="text-gray-300 mb-4">
                The site is public and can be visited below. If it is slow or unavailable,
                tell Dinesh and the issue will be looked at.
              </p>
              <a
                href="https://mhbharti.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors"
              >
                Visit mhbharti.in →
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="px-6 py-3 border border-white/20 text-white rounded-full hover:border-primary/40 hover:text-primary transition-all"
            >
              All projects
            </Link>
            <Link
              href="/freelance-web-developer"
              className="px-6 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors"
            >
              Hire for a similar project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}