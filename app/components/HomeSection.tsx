'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { TbArrowRightCircle, TbDownload } from 'react-icons/tb';
import { Header } from './Header';
import type { MenuItemId } from './Header';

const stats = [
  { value: '01+', label: 'Years of', highlight: 'Experience' },
  { value: '03+', label: 'Projects', highlight: 'Completed' },
  { value: '01+', label: 'Open Source', highlight: 'Contribution' },
];

interface HomeSectionProps {
  showIntro: boolean;
  activeItem: MenuItemId;
  onItemSelect: (item: MenuItemId) => void;
}

export const HomeSection = ({
  showIntro,
  activeItem,
  onItemSelect,
}: HomeSectionProps) => {
  const handleFiverrClick = () => {
    window.open('https://www.fiverr.com/s/kXxm2xg', '_blank');
  };

  const handleResumeClick = () => {
    window.open('/Dinesh_Pawar_Resume.pdf', '_blank');
  };

  return (
    <section
      className={`relative flex flex-col justify-center ${
        showIntro ? 'min-h-[80vh]' : 'h-0'
      }`}
    >
      <Header activeItem={activeItem} onItemSelect={onItemSelect} />

      {showIntro && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl pt-20"
          >
            <h1 className="mb-4 text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight">
              FULL STACK <br />
              <span className="text-primary">WEB DEVELOPER</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[clamp(1rem,2vw,1.25rem)] font-light leading-relaxed text-gray-400">
              Full-Stack Web Developer &amp;
              <span className="font-medium text-white"> SaaS Builder </span> focused on
              building scalable digital products. I turn complex ideas into simple,
              efficient, and impactful solutions that drive real growth.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleResumeClick}
                className="group relative flex items-center gap-2 overflow-hidden rounded-full bg-primary px-8 py-4 font-bold text-black transition-all hover:pr-12"
              >
                <span>View Resume</span>
                <TbDownload className="absolute right-4 opacity-0 transition-all group-hover:opacity-100" />
              </motion.button>

              <motion.button
                whileHover={{ x: 5 }}
                onClick={handleFiverrClick}
                className="group flex items-center gap-2 px-6 py-4 font-semibold text-white transition-colors hover:text-primary"
              >
                Hire as Freelancer
                <TbArrowRightCircle className="text-2xl transition-transform group-hover:translate-x-1 group-hover:-rotate-45" />
              </motion.button>

              <Link
                href="/built-in-public"
                className="group flex items-center gap-2 px-2 py-4 font-semibold text-gray-300 transition-colors hover:text-primary"
              >
                Build in Public
                <TbArrowRightCircle className="text-2xl transition-transform group-hover:translate-x-1 group-hover:-rotate-45" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 md:mt-16"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <h2 className="text-4xl sm:text-5xl font-bold text-white leading-none">
                  {stat.value}
                </h2>
                <p className="text-xs sm:text-sm mt-2 uppercase tracking-wider font-medium text-gray-500">
                  {stat.label}{' '}
                  <span className="text-gray-300 block">{stat.highlight}</span>
                </p>
              </div>
            ))}
          </motion.div>
        </>
      )}
    </section>
  );
};