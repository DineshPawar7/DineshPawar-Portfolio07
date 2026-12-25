'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  business: string;
  project: string;
  text: string;
}

// Text entered by Dinesh after each client confirms the quote. Replace or remove
// an entry if the client asks to be removed.
const testimonials: Testimonial[] = [];

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.2, duration: 0.6 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const Testimonials = () => {
  return (
    <section className="w-full py-12 px-2">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[clamp(2.2rem,8vw,60px)] font-bold mb-6 md:mb-16 text-white leading-tight text-center md:text-left uppercase"
      >
        Client <span className="text-primary">Testimonials</span>
      </motion.h2>

      {testimonials.length === 0 ? (
        <p className="text-gray-400 max-w-2xl leading-relaxed">
          Written testimonials are collected only with each client&#39;s permission. When a
          client agrees to a review, it is published here with the client&#39;s name, the
          business and the project it relates to. In the meantime, see the{' '}
          <a href="/projects" className="text-primary underline">
            project list
          </a>{' '}
          for live work.
        </p>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map(({ id, name, business, project, text }) => (
            <motion.figure
              key={id}
              variants={itemVariants}
              className="bg-[#1a1a1a] border border-white/10 p-6 rounded-2xl flex flex-col"
            >
              <blockquote className="text-gray-300 leading-relaxed flex-grow">
                &ldquo;{text}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="text-white font-semibold">{name}</span>
                <span className="text-gray-500"> · {business}</span>
                <span className="block text-gray-500">{project}</span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      )}
    </section>
  );
};

export default Testimonials;