'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { AiOutlineClose } from 'react-icons/ai';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/education', label: 'Education' },
  { path: '/contact', label: 'Contact' },
  { path: '/tools', label: 'Tools' },
];

interface NavMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NavMenu = ({ isOpen, onClose }: NavMenuProps) => {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={onClose}
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            exit={{ width: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 z-50 w-full md:w-[260px] bg-card border-l border-white/10 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
              <Link
                href="/"
                className="flex items-center gap-2 font-black text-xl tracking-tight"
              >
                <span className="text-primary">DP</span>
                <span>Portfolio</span>
              </Link>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 text-white/60 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
                aria-label="Close menu"
              >
                <AiOutlineClose className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-4 overflow-y-auto">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
                          isActive
                            ? 'bg-primary text-primaryForeground shadow-glow'
                            : 'text-white/60 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="p-6 border-t border-white/10">
              <Link
                href="/contact"
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-primary text-primaryForeground font-bold shadow-glow"
              >
                Hire Me
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const DesktopNav = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.path}
            href={item.path}
            className={`px-3 py-2 rounded-xl transition-all duration-300 ${
              isActive
                ? 'text-primary bg-white/5 shadow-glow'
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};
