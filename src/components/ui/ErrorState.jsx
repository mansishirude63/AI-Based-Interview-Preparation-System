import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { SecondaryButton } from './Button.jsx';

export const ErrorState = ({
  title = 'Unable to load this section',
  description = 'Something interrupted the request. Please try again in a moment.',
  onRetry,
  retryLabel = 'Try Again',
  className = '',
}) => {
  return (
    <div
      role="alert"
      className={`
        w-full p-6 sm:p-8
        flex flex-col items-center justify-center text-center
        bg-white border border-red-200/80
        rounded-2xl shadow-soft-xs
        ${className}
      `}
    >
      <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-red-500 mb-4">
        <AlertTriangle className="w-6 h-6" />
      </div>

      <h4 className="text-base font-bold text-navy tracking-tight mb-1">
        {title}
      </h4>

      <p className="text-sm text-grey-500 max-w-sm mb-5 leading-relaxed">
        {description}
      </p>

      {onRetry && (
        <SecondaryButton
          size="sm"
          icon={RefreshCw}
          onClick={onRetry}
        >
          {retryLabel}
        </SecondaryButton>
      )}
    </div>
  );
};
