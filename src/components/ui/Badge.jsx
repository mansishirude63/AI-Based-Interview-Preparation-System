import React from 'react';

const variantClasses = {
  primary: 'bg-primary-50 text-primary-700 border border-primary-200/80',
  secondary: 'bg-secondary-50 text-secondary-700 border border-secondary-200/80',
  aqua: 'bg-accent-50 text-accent-700 border border-accent-200/80',
  cyan: 'bg-accent-50 text-accent-700 border border-accent-200/80',
  dark: 'bg-navy text-white border border-navy',
  neutral: 'bg-lavender-200/80 text-grey-600 border border-grey-200',
  outline: 'bg-white text-navy border border-grey-200',
  success: 'bg-success-50 text-success-700 border border-success-200',
  warning: 'bg-amber-50 text-amber-700 border border-amber-200',
  error: 'bg-red-50 text-red-700 border border-red-200',
};

const dotColors = {
  primary: 'bg-primary-500',
  secondary: 'bg-secondary-500',
  aqua: 'bg-accent-500',
  cyan: 'bg-accent-500',
  dark: 'bg-accent-300',
  neutral: 'bg-grey-400',
  outline: 'bg-primary-500',
  success: 'bg-success-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
};

export const Badge = ({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  icon: Icon,
  className = '',
  ...props
}) => {
  const sizeClasses = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1.5 rounded-full font-semibold',
    md: 'text-xs px-3 py-1 gap-1.5 rounded-full font-semibold',
    lg: 'text-sm px-3.5 py-1.5 gap-2 rounded-full font-semibold',
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center tracking-tight whitespace-nowrap
        ${variantClasses[variant] || variantClasses.neutral}
        ${sizeClasses[size] || sizeClasses.md}
        ${className}
      `}
      {...props}
    >
      {dot && (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[variant] || 'bg-current'}`}
        />
      )}
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
};
