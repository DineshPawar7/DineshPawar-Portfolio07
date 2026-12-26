'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaGithub,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { AiOutlineYoutube } from 'react-icons/ai';
import { IoChevronDown } from 'react-icons/io5';

const socials = [
  {
    icon: <FaInstagram />,
    link: 'https://www.instagram.com/dineshpawarr07/',
    label: 'Instagram',
  },
  {
    icon: <FaLinkedin />,
    link: 'https://www.linkedin.com/in/dineshpawar07/',
    label: 'LinkedIn',
  },
  {
    icon: <AiOutlineYoutube />,
    link: 'https://www.youtube.com/@DineshPawarr07',
    label: 'YouTube',
  },
  {
    icon: <FaEnvelope />,
    link: 'mailto:dineshpawarr07@gmail.com',
    label: 'Email',
  },
  {
    icon: <FaGithub />,
    link: 'https://github.com/DineshPawar7',
    label: 'GitHub',
  },
];

export const Card = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="group relative bg-[#1a1a1a] border border-white/10 w-full max-w-[350px] min-h-[580px] p-6 text-center rounded-[2.5rem] transition-all duration-500 hover:border-primary/40 overflow-hidden shadow-2xl"
      >
        {/* Subtle Background Glow on Hover */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700" />

        {/* Profile Image Container */}
        <div className="relative w-[250px] h-[240px] mx-auto mb-6">
          <Image
            src={"https://avatars.githubusercontent.com/u/175672643?v=4"}
            alt="Dinesh Pawar - Full Stack Developer"
            className="w-full h-full rounded-3xl object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 shadow-xl border border-white/5 group-hover:border-primary/20"
            width={250}
            height={240}
            priority
          />
        </div>

        {/* Name Section */}
        <h2 className="text-3xl font-black text-white tracking-tight group-hover:text-primary transition-colors duration-500">
          Dinesh Pawar
        </h2>

        {/* Description */}
        <p className="text-sm md:text-base text-[#b0b0b0] mt-3 leading-relaxed font-medium">
          Full Stack Web Developer with <span className="text-white">1+ year</span> of professional experience building scalable web applications.
        </p>

        {/* CTA Button */}
        <div className="mt-8 mb-8">
          <Link href="/contact" className="inline-block w-full">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary text-black py-3.5 rounded-2xl text-sm font-bold uppercase tracking-widest transition-all duration-500 hover:bg-white hover:text-black shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
            >
              Let&#39;s Connect
            </motion.button>
          </Link>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          {socials.map((item, index) => (
            <motion.a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              whileHover={{ y: -3, scale: 1.1 }}
              className="text-gray-500 text-2xl transition-all duration-500 hover:text-primary"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>

        {/* Footer subtle decoration */}
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
      </motion.article>
    </div>
  );
};

export const MobileProfileCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1a] p-3 shadow-xl">
      <div className="flex items-center gap-3">
        <Image
          src="https://avatars.githubusercontent.com/u/175672643?v=4"
          alt="Dinesh Pawar"
          width={64}
          height={64}
          priority
          className="h-16 w-16 rounded-2xl border border-white/5 object-cover"
        />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-bold text-white">Dinesh Pawar</h2>
          <p className="mt-1 inline-flex rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/70">
            Full Stack Web Developer
          </p>
        </div>
        <button
          type="button"
          aria-label={isExpanded ? 'Collapse profile details' : 'Expand profile details'}
          aria-expanded={isExpanded}
          aria-controls={isExpanded ? 'mobile-profile-details' : undefined}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          className="flex h-9 w-9 shrink-0 items-center justify-center self-start rounded-xl border border-white/10 bg-white/5 text-primary transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <IoChevronDown
            className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id="mobile-profile-details"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-4 border-t border-white/10 pt-4">
              <a
                href="mailto:dinesh.pawarr77@gmail.com"
                className="flex items-center gap-3 text-sm text-white/85"
              >
                <FaEnvelope className="shrink-0 text-primary" />
                <span className="break-all">dinesh.pawarr77@gmail.com</span>
              </a>
              <a
                href="tel:+918446862383"
                className="flex items-center gap-3 text-sm text-white/85"
              >
                <FaPhoneAlt className="shrink-0 text-primary" />
                <span>+91 8446862383</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-white/85">
                <FaMapMarkerAlt className="shrink-0 text-primary" />
                <span>Vaijapur, Maharashtra, India</span>
              </div>

              <div className="flex items-center gap-5 border-t border-white/10 pt-4">
                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="text-lg text-white/50 transition-colors hover:text-primary"
                  >
                    {item.icon}
                  </a>
                ))}
                <Link
                  href="/contact"
                  className="ml-auto rounded-full bg-primary px-4 py-2 text-xs font-bold text-black transition-colors hover:bg-white"
                >
                  Let&apos;s Connect
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};

export default Card;