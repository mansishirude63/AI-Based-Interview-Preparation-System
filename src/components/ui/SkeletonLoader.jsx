import React from 'react';

export const SkeletonLoader = ({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1,
}) => {
  const variantStyles = {
    text: 'h-4 w-full rounded-lg',
    circular: 'rounded-full shrink-0',
    rectangular: 'w-full rounded-xl',
    card: 'w-full h-48 rounded-2xl',
  };

  const items = Array.from({ length: count });

  return (
    <>
      {items.map((_, i) => (
        <div
          key={i}
          style={{
            width: width ? (typeof width === 'number' ? `${width}px` : width) : undefined,
            height: height ? (typeof height === 'number' ? `${height}px` : height) : undefined,
          }}
          className={`
            animate-pulse
            bg-lavender-200
            ${variantStyles[variant] || variantStyles.text}
            ${i > 0 ? 'mt-2.5' : ''}
            ${className}
          `}
        />
      ))}
    </>
  );
};

export const CardSkeleton = ({ className = '' }) => {
  return (
    <div className={`p-6 bg-white border border-grey-200 rounded-2xl shadow-soft-xs space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <SkeletonLoader variant="circular" width={40} height={40} />
        <SkeletonLoader width={72} height={22} className="rounded-full" />
      </div>
      <SkeletonLoader width="70%" height={20} />
      <SkeletonLoader variant="text" count={2} />
      <div className="pt-3 border-t border-grey-100 flex items-center justify-between">
        <SkeletonLoader width={84} height={16} />
        <SkeletonLoader width={96} height={32} className="rounded-xl" />
      </div>
    </div>
  );
};
