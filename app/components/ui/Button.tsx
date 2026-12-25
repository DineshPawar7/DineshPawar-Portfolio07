'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

const variants = {
  primary: 'bg-primary text-primaryForeground font-bold rounded-full shadow-glow hover:shadow-[0_0_60px_rgba(219,255,150,0.25)]',
  outline:
    'border border-white/10 text-white font-semibold rounded-full hover:bg-white/5 hover:border-white/20',
  ghost: 'text-white/70 font-semibold rounded-full hover:bg-white/10',
};

const sizes = {
  sm: 'text-xs px-4 py-2',
  md: 'text-sm px-6 py-3',
  lg: 'text-base px-8 py-4',
};

export const Button = (props: ButtonProps) => {
  const { className, variant = 'primary', size = 'md', href, ...rest } = props;
  const Comp = href ? motion.a : motion.button;

  return (
    <Comp
      href={href}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center justify-center gap-2 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none ${
        variants[variant as keyof typeof variants]
      } ${sizes[size as keyof typeof sizes]} ${className ?? ''}`}
      type={href ? undefined : 'button'}
      {...(rest as Record<string, unknown>)}
    />
  );
};
