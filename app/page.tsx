import { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';
import { HomeContent } from './components/HomeContent';

export const metadata: Metadata = pageMetadata({
  title: 'Dinesh Pawar: MERN Stack Developer and SaaS Builder',
  description:
    'Portfolio of Dinesh Pawar, a full stack (MERN) developer and SaaS builder. See projects, skills, experience and services. Need a website or web app? View freelance services.',
  path: '/',
});

export default function Home() {
  return (
    <HomeContent />
  );
}
