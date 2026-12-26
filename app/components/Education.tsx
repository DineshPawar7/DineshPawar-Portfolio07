'use client';

import { motion } from 'framer-motion';
import { FaArrowRightLong } from 'react-icons/fa6';

const educationData = [
  {
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Hi-Tech Institute of Technology, Aurangabad',
    description:
      'B.Tech in Computer Science with a basic foundation in programming and web development.',
    period: '2021 - Present',
  },
  {
    title: 'Full Stack Web Development',
    institution: 'Internshala Trainings',
    description:
      'Completed comprehensive training covering front-end and back-end technologies, including real-world projects and hands-on development with React, Node.js, Express.js, JavaScript, and MongoDB.',
    period: '2023 - 2024',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
};

export const Education = () => {
  return (
    <div className="mx-auto w-full">
       <motion.h2
     initial={{ opacity: 0, y: 20 }}
     whileInView={{ opacity: 1, y: 0 }}
     viewport={{ once: true }}
     className="mb-7 text-left text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:mb-9 lg:text-4xl"
   >
        Educational <span className="text-primary">Background</span>
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {educationData.map((edu, index) => (
          <EducationCard key={index} {...edu} />
        ))}
      </motion.div>
    </div>
  );
};

const EducationCard = ({
  title,
  institution,
  description,
  period,
}: {
  title: string;
  institution: string;
  description: string;
  period: string;
}) => {
  return (
    <motion.div
      variants={itemVariants}
      className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#1a1a1a] p-5 transition-all duration-500 hover:bg-primary sm:p-6 md:p-8"
    >
      {/* Arrow */}
      <div className="absolute top-6 right-6 w-10 h-10 bg-primary group-hover:bg-black rounded-full flex items-center justify-center transition-all duration-500">
        <FaArrowRightLong className="text-white group-hover:text-primary text-lg -rotate-45 group-hover:rotate-0 transition-all duration-500" />
      </div>

      {/* Content */}
      <div>
        <h3 className="pr-10 text-lg font-semibold text-white transition-colors duration-500 group-hover:text-black sm:text-xl">
          {title}
        </h3>

        <h4 className="mt-2 text-base font-medium text-primary transition-colors duration-500 group-hover:text-black/80">
          {institution}
        </h4>

        <p className="text-[#b0b0b0] mt-4 leading-relaxed group-hover:text-black/90 transition-colors duration-500 text-sm md:text-base">
          {description}
        </p>
      </div>

      {/* Period Badge */}
      <div className="mt-6 self-start px-4 py-1 rounded-full border border-white/20 text-white group-hover:border-black/20 group-hover:text-black font-semibold text-xs md:text-sm transition-all duration-500">
        {period}
      </div>

      {/* Glow Effect */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-black/5 transition-all duration-500" />
    </motion.div>
  );
};