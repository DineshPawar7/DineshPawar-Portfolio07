'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AiOutlineHome, AiOutlineMail } from 'react-icons/ai';
import { IoFolderOpenOutline } from 'react-icons/io5';
import { RiBrainLine } from 'react-icons/ri';
import { MdWorkOutline } from 'react-icons/md';
import { PiStudentBold } from 'react-icons/pi';
import { motion } from 'framer-motion';

const primaryItems = [
  { path: '/', icon: AiOutlineHome, label: 'Home' },
  { path: '/freelance-web-developer', icon: MdWorkOutline, label: 'Freelance' },
  { path: '/projects', icon: IoFolderOpenOutline, label: 'Projects' },
  { path: '/skills', icon: RiBrainLine, label: 'Skills' },
  { path: '/contact', icon: AiOutlineMail, label: 'Contact' },
];

const localAreas = [
  {
    label: 'Vaijapur',
    href: '/website-developer-vaijapur',
  },
  {
    label: 'Chhatrapati Sambhajinagar',
    href: '/website-developer-chhatrapati-sambhajinagar',
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Blog', href: '/blog' },
];

export const Header = () => {
  const pathname = usePathname();

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[95vw]">
      <nav className="bg-[#1a1a1a]/90 backdrop-blur-xl border border-white/10 rounded-full px-3 py-2 md:px-4 md:py-3 shadow-2xl flex items-center gap-1 md:gap-2">
        {primaryItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`relative p-2 md:p-3 rounded-full transition-all duration-300 shrink-0 ${
                isActive
                  ? 'text-black bg-primary'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="text-lg md:text-xl" />
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 rounded-full bg-primary -z-10"
                  transition={{ type: 'spring', duration: 0.5 }}
                />
              )}
            </Link>
          );
        })}

        <div className="relative group shrink-0">
          <button
            type="button"
            className="p-2 md:p-3 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            aria-label="Website developer by city"
          >
            <AiOutlineMail className="text-lg md:text-xl" />
          </button>
          <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl bg-[#1a1a1a] border border-white/10 p-2 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
            {localAreas.map((area) => {
              const isActive = pathname === area.href;
              return (
                <Link
                  key={area.href}
                  href={area.href}
                  className={`block rounded-xl px-4 py-2 text-sm transition-colors ${
                    isActive
                      ? 'bg-primary text-black'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {area.label}
                </Link>
              );
            })}
          </div>
        </div>

        <Link
          href="/education"
          aria-label="Education"
          className="p-2 md:p-3 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300 shrink-0"
        >
          <PiStudentBold className="text-lg md:text-xl" />
        </Link>
      </nav>
    </header>
  );
};