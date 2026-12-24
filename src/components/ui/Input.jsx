import React, { forwardRef } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';

export const TextInput = forwardRef(({
  label,
  error,
  helperText,
  icon: Icon,
  iconPosition = 'left',
  id,
  className = '',
  inputClassName = '',
  disabled = false,
  required = false,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`w-full text-left ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5"
        >
          {label}
          {required && <span className="text-primary-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && iconPosition === 'left' && (
          <div className="absolute left-3.5 pointer-events-none text-grey-400">
            <Icon className="w-4 h-4" />
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          className={`
            w-full
            bg-white text-navy text-sm
            border border-grey-200
            rounded-xl
            py-2.5
            transition-all duration-200
            placeholder:text-grey-400
            hover:border-primary-200
            focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15
            disabled:bg-lavender-100 disabled:text-grey-400 disabled:cursor-not-allowed
            ${Icon && iconPosition === 'left' ? 'pl-10 pr-3.5' : 'px-3.5'}
            ${Icon && iconPosition === 'right' ? 'pr-10' : ''}
            ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}
            ${inputClassName}
          `}
          {...props}
        />

        {Icon && iconPosition === 'right' && (
          <div className="absolute right-3.5 pointer-events-none text-grey-400">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-red-600 font-medium">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-grey-500">{helperText}</p>
      ) : null}
    </div>
  );
});

TextInput.displayName = 'TextInput';

export const SearchInput = forwardRef(({
  value,
  onChange,
  onClear,
  placeholder = 'Search topics, questions, roles...',
  className = '',
  ...props
}, ref) => {
  return (
    <div className={`relative w-full ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-grey-400">
        <Search className="w-4 h-4" />
      </div>

      <input
        ref={ref}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          bg-lavender-100 text-navy text-sm
          border border-grey-200
          rounded-xl
          pl-10 pr-9 py-2.5
          transition-all duration-200
          placeholder:text-grey-400
          hover:border-primary-200
          focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15
        "
        {...props}
      />

      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-grey-400 hover:text-navy transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
});

SearchInput.displayName = 'SearchInput';

export const SelectInput = forwardRef(({
  label,
  error,
  helperText,
  options = [],
  id,
  className = '',
  disabled = false,
  required = false,
  ...props
}, ref) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className={`w-full text-left ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-navy uppercase tracking-wider mb-1.5"
        >
          {label}
          {required && <span className="text-primary-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          className={`
            w-full appearance-none
            bg-white text-navy text-sm
            border border-grey-200
            rounded-xl
            px-3.5 py-2.5 pr-10
            transition-all duration-200
            hover:border-primary-200
            focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15
            disabled:bg-lavender-100 disabled:text-grey-400 disabled:cursor-not-allowed
            ${error ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15' : ''}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-grey-400">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>

      {error ? (
        <p className="mt-1.5 text-xs text-red-600 font-medium">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-grey-500">{helperText}</p>
      ) : null}
    </div>
  );
});

SelectInput.displayName = 'SelectInput';
