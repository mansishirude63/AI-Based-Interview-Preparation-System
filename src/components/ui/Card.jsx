import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  className = '',
  hoverable = false,
  accent = false,
  padding = 'md',
  onClick,
  ...props
}) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const Component = hoverable || onClick ? motion.div : 'div';
  const motionProps = hoverable || onClick ? {
    whileHover: { y: -4, transition: { duration: 0.2, ease: 'easeOut' } },
  } : {};

  return (
    <Component
      onClick={onClick}
      {...motionProps}
      className={`
        relative overflow-hidden
        bg-white
        border border-grey-200/90
        rounded-2xl
        shadow-soft-sm
        transition-all duration-200
        ${hoverable || onClick ? 'hover:shadow-card-hover hover:border-primary-200 cursor-pointer' : ''}
        ${accent ? 'border-t-2 border-t-primary-500' : ''}
        ${paddingClasses[padding] || paddingClasses.md}
        ${className}
      `}
      {...props}
    >
      {children}
    </Component>
  );
};

export const CardHeader = ({ children, className = '', ...props }) => {
  return (
    <div className={`flex items-start justify-between gap-4 mb-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardTitle = ({ children, className = '', as = 'h3', ...props }) => {
  const Tag = as;
  return (
    <Tag className={`text-lg font-bold text-navy tracking-tight ${className}`} {...props}>
      {children}
    </Tag>
  );
};

export const CardDescription = ({ children, className = '', ...props }) => {
  return (
    <p className={`text-sm text-grey-500 mt-1 leading-relaxed ${className}`} {...props}>
      {children}
    </p>
  );
};

export const CardContent = ({ children, className = '', ...props }) => {
  return (
    <div className={`space-y-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

export const CardFooter = ({ children, className = '', ...props }) => {
  return (
    <div className={`mt-6 pt-4 border-t border-grey-100 flex items-center justify-between gap-3 ${className}`} {...props}>
      {children}
    </div>
  );
};
