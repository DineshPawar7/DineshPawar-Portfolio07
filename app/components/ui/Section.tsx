'use client';

import * as React from 'react';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  container?: boolean;
}

export const Section = (props: SectionProps) => {
  const { className, container = true, children, ...rest } = props;
  return (
    <section className={`relative ${container ? 'section' : ''} ${className ?? ''}`} {...rest}>
      {container ? <div className="section-inner">{children}</div> : children}
    </section>
  );
};

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  size?: 'display-sm' | 'display-md' | 'display-lg' | 'h1' | 'h2' | 'h3' | 'h4';
  center?: boolean;
}

export const Heading = (props: HeadingProps) => {
  const { className, as: As = 'h2', size = 'h2', center = false, children, ...rest } = props;
  const Comp: React.ElementType = As;
  return (
    <Comp
      className={`mb-6 tracking-tight text-white ${center ? 'text-center' : ''} ${size} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </Comp>
  );
};

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'outline';
}

export const Badge = (props: BadgeProps) => {
  const { className, variant = 'default', children, ...rest } = props;
  const base =
    'inline-flex items-center gap-1.5 rounded-full border font-medium uppercase tracking-wider transition-all duration-300';
  const styles = {
    default:
      'h-8 px-2.5 text-xs text-white/70 border-white/10 bg-white/5 hover:border-primary/40 hover:text-primary',
    primary: 'h-8 px-3 text-xs text-primaryForeground bg-primary border-transparent',
    outline: 'h-8 px-2.5 text-xs text-white/60 border-white/10 hover:border-white/30 hover:text-white',
  };
  return (
    <span className={`${base} ${styles[variant as keyof typeof styles]} ${className ?? ''}`} {...rest}>
      {children}
    </span>
  );
};
