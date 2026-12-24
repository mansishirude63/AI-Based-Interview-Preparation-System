import React from 'react';
import { Badge } from './Badge.jsx';

export const SectionHeading = ({
  badge,
  title,
  description,
  actions,
  align = 'center',
  className = '',
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`
        w-full mb-10
        flex flex-col ${isCentered ? 'items-center text-center' : 'sm:flex-row sm:items-end justify-between'}
        gap-4
        ${className}
      `}
    >
      <div className={isCentered ? 'max-w-2xl' : 'max-w-xl'}>
        {badge && (
          <div className="mb-3">
            {typeof badge === 'string' ? (
              <Badge variant="primary" size="sm" dot>
                {badge}
              </Badge>
            ) : (
              badge
            )}
          </div>
        )}

        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight leading-tight">
          {title}
        </h2>

        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-grey-500 leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className={`flex items-center gap-3 shrink-0 ${isCentered ? 'mt-2' : ''}`}>
          {actions}
        </div>
      )}
    </div>
  );
};
