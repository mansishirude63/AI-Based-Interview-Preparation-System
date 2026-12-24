import React from 'react';
import { Sparkles } from 'lucide-react';

export const EmptyState = ({
  icon: Icon = Sparkles,
  title = 'No records yet',
  description = 'Get started by completing your first practice session or updating your filters.',
  action,
  className = '',
}) => {
  return (
    <div
      className={`
        w-full py-10 px-6
        flex flex-col items-center justify-center text-center
        bg-lavender-50 border border-dashed border-primary-200
        rounded-2xl
        ${className}
      `}
    >
      <div className="w-12 h-12 rounded-2xl bg-gradient-primary-subtle border border-primary-200/60 flex items-center justify-center text-primary-600 mb-3.5 shadow-soft-xs">
        <Icon className="w-6 h-6" />
      </div>

      <h4 className="text-sm font-bold text-navy tracking-tight mb-1">
        {title}
      </h4>

      <p className="text-xs text-grey-500 max-w-xs mb-5 leading-relaxed">
        {description}
      </p>

      {action && (
        <div className="inline-flex items-center gap-3">
          {action}
        </div>
      )}
    </div>
  );
};
