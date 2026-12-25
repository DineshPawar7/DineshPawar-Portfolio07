import { Metadata } from 'next';
import { Contact } from '../../components/Contact';

export const metadata: Metadata = {
  title: 'Contact Dinesh Pawar | Freelance Web Developer',
  description:
    'Contact Dinesh Pawar, freelance full stack web developer, for a website, web app or Shopify app. Call, WhatsApp or send a project enquiry and get a written quote.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <section className="w-full py-8 md:py-12">
      <div className="max-w-6xl mx-auto">
        <Contact />
      </div>
    </section>
  );
}