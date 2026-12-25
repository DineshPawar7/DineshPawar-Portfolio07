'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export const Card = (props: CardProps) => {
  const { className, hover = true, padding = 'md', children, ...rest } = props;

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-card transition-all duration-500 hover:border-primary/30 hover:shadow-card ${paddings[padding]} ${className ?? ''}`}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.div>
  );
};

export const CardHeader = (props: React.HTMLAttributes<HTMLDivElement>) => {
  const { className, children, ...rest } = props;
  return (
    <div className={`flex flex-col space-y-1.5 ${className ?? ''}`} {...rest}>
      {children}
    </div>
  );
};

export const CardTitle = (props: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { className, children, ...rest } = props;
  return (
    <h3 className={`text-xl font-semibold text-white tracking-tight ${className ?? ''}`} {...rest}>
      {children}
    </h3>
  );
};

export const CardDescription = (props: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { className, children, ...rest } = props;
  return (
    <p className={`text-muted-foreground text-sm leading-relaxed ${className ?? ''}`} {...rest}>
      {children}
    </p>
  );
};

export const CardContent = (props: React.HTMLAttributes<HTMLDivElement>) => {
  const { className, children, ...rest } = props;
  return (
    <div className={`mt-2 ${className ?? ''}`} {...rest}>
      {children}
    </div>
  );
};

export const CardFooter = (props: React.HTMLAttributes<HTMLDivElement>) => {
  const { className, children, ...rest } = props;
  return (
    <div className={`mt-6 flex items-center gap-2 ${className ?? ''}`} {...rest}>
      {children}
    </div>
  );
};
