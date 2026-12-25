import { Metadata } from 'next';
import { Testimonials } from '../../components/Testimonials';

export const metadata: Metadata = {
  title: 'Testimonials | Dinesh Pawar, Freelance Web Developer',
  description:
    'Client reviews for Dinesh Pawar, freelance full stack web developer. Read what clients say about websites, web apps and Shopify apps, with the project each review relates to.',
  alternates: { canonical: '/testimonials' },
  openGraph: {
    type: 'website',
    url: '/testimonials',
    siteName: 'Dinesh Pawar',
    title: 'Testimonials | Dinesh Pawar, Freelance Web Developer',
    description:
      'Client reviews for Dinesh Pawar, freelance full stack web developer, with the project each review relates to.',
    images: ['/og-image.jpg'],
  },
};

export default function TestimonialsPage() {
  return (
    <section className="w-full py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <Testimonials />
      </div>
    </section>
  );
}