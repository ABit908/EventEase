import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
  className?: string;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  variant = 'light',
  className 
}) => {
  return (
    <section className={cn(
      'section-padding',
      variant === 'dark' ? 'section-dark' : 'section-light',
      className
    )}>
      <div className="section-container">
        {children}
      </div>
    </section>
  );
};

export const SectionHeading: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <h2 className={cn('text-section mb-6', className)}>
      {children}
    </h2>
  );
};

export const SectionSubheading: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  return (
    <p className={cn('text-body-lg text-secondary max-w-3xl', className)}>
      {children}
    </p>
  );
};