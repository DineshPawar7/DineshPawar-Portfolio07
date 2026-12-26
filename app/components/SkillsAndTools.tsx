'use client';

import { motion } from 'framer-motion';
import {
  FaReact,
  FaNodeJs,
  FaFigma,
  FaGitAlt,
  FaDocker,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaFire,
} from 'react-icons/fa';
import {
  SiJavascript,
  SiMongodb,
  SiTypescript,
  SiPostman,
  SiExpress,
  SiNextdotjs,
  SiRedis,
  SiTailwindcss,
  SiRedux,
  SiPrisma,
  SiPostgresql,
  SiSocketdotio,
  SiAmazonaws,
  SiShopify,
} from 'react-icons/si';
import { VscCode } from "react-icons/vsc";

const skillData = {
  'Languages & Core': [
    { name: 'JavaScript', icon: <SiJavascript /> },
    { name: 'TypeScript', icon: <SiTypescript /> },
    { name: 'HTML5', icon: <FaHtml5 /> },
    { name: 'CSS3', icon: <FaCss3Alt /> },
  ],
  'Frontend & State': [
    { name: 'React', icon: <FaReact /> },
    { name: 'Next.js', icon: <SiNextdotjs /> },
    { name: 'Redux', icon: <SiRedux /> },
    { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
  ],
  'Backend & Realtime': [
    { name: 'Node.js', icon: <FaNodeJs /> },
    { name: 'Express.js', icon: <SiExpress /> },
    { name: 'Socket.io', icon: <SiSocketdotio /> },
  ],
  'Databases & Cloud': [
    { name: 'MongoDB', icon: <SiMongodb /> },
    { name: 'PostgreSQL', icon: <SiPostgresql /> },
    { name: 'Prisma', icon: <SiPrisma /> },
    { name: 'Firebase', icon: <FaFire /> },
    { name: 'Redis', icon: <SiRedis /> },
  ],
  'Cloud & Platforms': [
    { name: 'AWS', icon: <SiAmazonaws /> },
    { name: 'Shopify App Development', icon: <SiShopify /> },
  ],
  'Tools & DevOps': [
    { name: 'Git', icon: <FaGitAlt /> },
    { name: 'GitHub', icon: <FaGithub /> },
    { name: 'Docker', icon: <FaDocker /> },
    { name: 'Postman', icon: <SiPostman /> },
    { name: 'VS Code', icon: <VscCode /> },
    { name: 'Figma', icon: <FaFigma /> },
  ],
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export const SkillsAndTools = () => {
  return (
    <section id="skills" className="mx-auto w-full text-white">
    <motion.h2
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="mb-7 text-left text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:mb-9 lg:text-4xl"
>
        Tools & <span className="text-primary">Technologies</span>
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8"
      >
        {Object.entries(skillData).map(([category, items]) => (
          <motion.div
            key={category}
            variants={itemVariants}
            className="rounded-3xl border border-white/5 bg-[#1a1a1a] p-5 transition-all duration-500 hover:border-primary/30 sm:p-6 md:p-8"
          >
            {/* Category Title */}
            <div className="mb-6 flex items-center gap-3 sm:mb-8 sm:gap-4">
              <div className="h-[2px] w-8 bg-primary" />
              <h3 className="text-lg font-semibold tracking-wide text-white/90 sm:text-xl md:text-2xl">
                {category}
              </h3>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {items.map((item) => (
                <div
                  key={item.name}
                  className="group flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-white/5 p-3 transition-all duration-500 hover:border-transparent hover:bg-primary sm:p-4"
                >
                  <div className="mb-3 text-2xl text-primary transition-colors duration-500 group-hover:text-black sm:text-3xl">
                    {item.icon}
                  </div>
                  <p className="text-center text-xs font-medium text-white/70 transition-colors duration-500 group-hover:text-black sm:text-sm">
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};
