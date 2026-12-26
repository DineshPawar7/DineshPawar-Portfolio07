'use client';

import { useState } from 'react';
import Link from 'next/link';
import { pages } from '@/app/lib/seoContent';
import { Contact } from './Contact';
import { Education } from './Education';
import { Experience } from './Experience';
import { GithubCalendar } from './GithubCalendar';
import { HomeSection } from './HomeSection';
import { Projects } from './Projects';
import { SkillsAndTools } from './SkillsAndTools';
import type { MenuItemId } from './Header';

export const HomeContent = () => {
  const [activeItem, setActiveItem] = useState<MenuItemId>('home');

  const blogs = pages.filter((page) => page.type === 'blog');

  return (
    <div
      className={`rounded-3xl border bg-[#1e1e1f] px-4 pb-8 pt-8 sm:px-6 md:px-8 md:pb-12 md:pt-1 ${
        activeItem === 'home' ? 'space-y-14 md:space-y-20' : ''
      }`}
    >
      <HomeSection
        showIntro={activeItem === 'home'}
        activeItem={activeItem}
        onItemSelect={setActiveItem}
      />

      {activeItem === 'home' && (
        <>
          <Projects />
          <Experience />
          <Education />
          <SkillsAndTools />
          <GithubCalendar />
          <Contact />
        </>
      )}

      {activeItem !== 'home' && (
        <div className="pt-16">
          {activeItem === 'projects' && <Projects />}
          {activeItem === 'experience' && <Experience />}
          {activeItem === 'contact' && <Contact />}
          {activeItem === 'blog' && (
            <section className="mx-auto w-full">
              <h1 className="mb-7 text-left text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:mb-9 lg:text-4xl">
                Blog
              </h1>
            
              <div className="space-y-4">
                {blogs.map((page) => (
                  <Link
                    key={page.slug}
                    href={page.slug}
                    className="block rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 transition-all hover:border-primary/40 sm:p-6"
                  >
                    <h2 className="mb-2 text-lg font-semibold text-white">
                      {page.h1}
                    </h2>
                    <p className="text-sm leading-relaxed text-gray-400">
                      {page.meta_description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
