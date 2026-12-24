import React from 'react';
import { motion } from 'framer-motion';

export const ProgressBar = ({
  value = 0,
  max = 100,
  label,
  showValue = true,
  size = 'md',
  variant = 'primary',
  className = '',
  ...props
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-3.5',
  };

  const fillVariants = {
    primary: 'bg-gradient-primary',
    brand: 'bg-gradient-brand',
    secondary: 'bg-secondary-500',
    accent: 'bg-accent-500',
    dark: 'bg-gradient-dark',
    success: 'bg-success-500',
  };

  return (
    <div className={`w-full ${className}`} {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
          {label && <span className="text-navy">{label}</span>}
          {showValue && <span className="text-grey-500 font-mono">{percentage}%</span>}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
        className={`
          w-full bg-lavender-200 rounded-full overflow-hidden
          ${sizeClasses[size] || sizeClasses.md}
        `}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={`h-full rounded-full ${fillVariants[variant] || fillVariants.primary}`}
        />
      </div>
    </div>
  );
};
