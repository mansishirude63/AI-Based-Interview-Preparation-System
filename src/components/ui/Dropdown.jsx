import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const Dropdown = ({
  trigger,
  label = 'Options',
  items = [],
  align = 'left',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`}>
      <div onClick={() => setIsOpen((prev) => !prev)}>
        {trigger ? (
          trigger(isOpen)
        ) : (
          <button
            type="button"
            className="
              inline-flex items-center gap-2
              bg-white text-navy text-sm font-semibold
              px-4 py-2 rounded-xl
              border border-grey-200 hover:border-primary-300 hover:text-primary-700
              shadow-soft-xs transition-all duration-150
              focus:outline-none focus:ring-2 focus:ring-primary-500/30
            "
          >
            <span>{label}</span>
            <ChevronDown
              className={`w-4 h-4 text-grey-500 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className={`
              absolute z-40 mt-2 w-60
              bg-white
              border border-grey-200
              rounded-2xl
              shadow-soft-lg
              p-1.5
              focus:outline-none
              ${align === 'right' ? 'right-0' : 'left-0'}
            `}
          >
            {items.map((item, idx) => {
              if (item.divider) {
                return <div key={`div-${idx}`} className="h-px bg-grey-100 my-1" />;
              }

              const Icon = item.icon;
              return (
                <button
                  key={item.key || item.label || idx}
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick?.();
                      setIsOpen(false);
                    }
                  }}
                  className={`
                    w-full flex items-center justify-between gap-2
                    px-3 py-2 text-xs font-semibold rounded-xl
                    text-left transition-colors duration-150
                    ${
                      item.disabled
                        ? 'text-grey-400 cursor-not-allowed'
                        : item.danger
                        ? 'text-red-600 hover:bg-red-50'
                        : 'text-navy hover:bg-lavender-100 hover:text-primary-700'
                    }
                  `}
                >
                  <span className="flex items-center gap-2">
                    {Icon && <Icon className={`w-4 h-4 shrink-0 ${item.danger ? 'text-red-500' : 'text-grey-400'}`} />}
                    <span>{item.label}</span>
                  </span>
                  {item.badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-50 text-primary-700">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
