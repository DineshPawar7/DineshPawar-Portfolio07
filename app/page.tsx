import { Metadata } from 'next';
import { pageMetadata } from '@/app/lib/seo';
import { HomeSection } from './components/HomeSection';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { SkillsAndTools } from './components/SkillsAndTools';
import { GithubCalendar } from './components/GithubCalendar';
import { YouTube } from './components/YouTube';
import { Contact } from './components/Contact';
import { LocalSearchCta } from './components/LocalSearchCta';

export const metadata: Metadata = pageMetadata({
  title: 'Dinesh Pawar: MERN Stack Developer and SaaS Builder',
  description:
    'Portfolio of Dinesh Pawar, a full stack (MERN) developer and SaaS builder. See projects, skills, experience and services. Need a website or web app? View freelance services.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <HomeSection />
      <div className="space-y-16 md:space-y-24 pt-8 md:pt-12">
        <Projects />
        <Experience />
        <Education />
        <SkillsAndTools />
        <GithubCalendar />
        <YouTube />
        {/* <LocalSearchCta /> */}
        <Contact />
      </div>
    </>
  );
}