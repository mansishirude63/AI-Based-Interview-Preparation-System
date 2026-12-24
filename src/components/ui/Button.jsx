import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const sizeClasses = {
  sm: 'px-3.5 py-2 text-xs font-semibold gap-1.5 rounded-xl',
  md: 'px-5 py-2.5 text-sm font-semibold gap-2 rounded-xl',
  lg: 'px-6 py-3.5 text-base font-semibold gap-2.5 rounded-2xl',
};

export const PrimaryButton = ({
  children,
  className = '',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <motion.button
      type={type}
      whileHover={disabled || isLoading ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        bg-gradient-brand text-white font-semibold
        shadow-primary-glow-sm hover:shadow-primary-glow
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-white
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:shadow-none
        ${sizeClasses[size] || sizeClasses.md}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-white" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
        </>
      )}
    </motion.button>
  );
};

export const SecondaryButton = ({
  children,
  className = '',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <motion.button
      type={type}
      whileHover={disabled || isLoading ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        bg-white text-navy font-semibold
        border border-grey-200 hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-700
        shadow-soft-xs hover:shadow-soft-sm
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:ring-offset-2 focus:ring-offset-white
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${sizeClasses[size] || sizeClasses.md}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-primary-600" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" />}
        </>
      )}
    </motion.button>
  );
};

export const DarkButton = ({
  children,
  className = '',
  size = 'md',
  isLoading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) => {
  return (
    <motion.button
      type={type}
      whileHover={disabled || isLoading ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        bg-gradient-dark text-white font-semibold
        border border-navy-700
        shadow-soft-md hover:shadow-soft-lg
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 focus:ring-offset-white
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        ${sizeClasses[size] || sizeClasses.md}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-white" />
          <span>Loading...</span>
        </>
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 text-accent-300" />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 text-accent-300" />}
        </>
      )}
    </motion.button>
  );
};

export const IconButton = ({
  icon: Icon,
  variant = 'secondary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  onClick,
  ariaLabel = 'Button',
  ...props
}) => {
  const iconSizeClasses = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
  };

  const variantClasses = {
    primary: 'bg-gradient-brand text-white shadow-primary-glow-sm hover:shadow-primary-glow',
    secondary: 'bg-white text-navy border border-grey-200 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/40 shadow-soft-xs',
    dark: 'bg-gradient-dark text-white border border-navy-700 shadow-soft-sm',
    ghost: 'bg-transparent text-grey-500 hover:text-navy hover:bg-lavender-200/70',
  };

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      whileHover={disabled || isLoading ? {} : { scale: 1.05 }}
      whileTap={disabled || isLoading ? {} : { scale: 0.95 }}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        transition-all duration-150
        focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:ring-offset-2 focus:ring-offset-white
        disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100
        ${iconSizeClasses[size] || iconSizeClasses.md}
        ${variantClasses[variant] || variantClasses.secondary}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        Icon && <Icon className="w-4 h-4" />
      )}
    </motion.button>
  );
};
