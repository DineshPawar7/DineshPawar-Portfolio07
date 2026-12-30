'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Contact } from './Contact';
import { Education } from './Education';
import { Experience } from './Experience';
import { GithubCalendar } from './GithubCalendar';
import { HomeSection } from './HomeSection';
import { Projects } from './Projects';
import { SkillsAndTools } from './SkillsAndTools';
import type { MenuItemId } from './Header';

type PublicPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publishedAt: string | null;
};

export const HomeContent = () => {
  const [activeItem, setActiveItem] = useState<MenuItemId>('home');
  const [posts, setPosts] = useState<PublicPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(false);

  useEffect(() => {
    if (activeItem !== 'blog') return;
    let cancelled = false;
    setLoadingPosts(true);
    fetch('/api/public/posts?limit=6', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setPosts(Array.isArray(data?.posts) ? data.posts : []);
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      })
      .finally(() => {
        if (!cancelled) setLoadingPosts(false);
      });
    return () => {
      cancelled = true;
    };
  }, [activeItem]);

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
              <div className="mb-7 md:mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-primary text-sm font-semibold uppercase tracking-[0.2em] mb-2">
                    Build in Public
                  </p>
                  <h1 className="text-left text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                    Building GroHubz in public
                  </h1>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400 max-w-2xl">
                    Short updates on what I&apos;m building, learning, and fixing while growing GroHubz.
                  </p>
                </div>
                <Link
                  href="/built-in-public"
                  className="inline-flex w-fit items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:border-primary/40 hover:text-primary transition-all"
                >
                  View all updates
                </Link>
              </div>

              {loadingPosts ? (
                <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6 text-gray-400">
                  Loading updates…
                </div>
              ) : posts.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#1a1a1a] p-6">
                  <p className="text-white font-medium mb-2">No public updates yet.</p>
                  <p className="text-gray-400 text-sm mb-4">
                    New build-in-public posts will appear here once published.
                  </p>
                  <Link href="/built-in-public" className="text-primary underline underline-offset-2 text-sm">
                    Open Build in Public page
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {posts.map((post) => (
                    <Link
                      key={post.id}
                      href={`/built-in-public/${post.slug}`}
                      className="block rounded-2xl border border-white/10 bg-[#1a1a1a] p-5 transition-all hover:border-primary/40 sm:p-6"
                    >
                      <div className="mb-2 flex flex-wrap items-center gap-3 text-xs">
                        <span className="text-primary">{post.category}</span>
                        {post.publishedAt && (
                          <span className="text-gray-500">
                            {new Date(post.publishedAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                              timeZone: 'UTC',
                            })}
                          </span>
                        )}
                      </div>
                      <h2 className="mb-2 text-lg font-semibold text-white">{post.title}</h2>
                      <p className="text-sm leading-relaxed text-gray-400">{post.excerpt}</p>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
