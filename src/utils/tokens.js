/**
 * ==============================================================================
 * DESIGN TOKENS — SmartPrep.ai
 * AI-Based Interview Preparation System
 * ==============================================================================
 */

export const colors = {
  white: '#FFFFFF',
  background: '#F8F7FF',
  navy: {
    DEFAULT: '#20213A',
    50: '#F4F4F9',
    100: '#E7E7F1',
    200: '#CECEE0',
    300: '#A4A4C4',
    400: '#76779E',
    500: '#535478',
    600: '#3D3E5E',
    700: '#2E2F4C',
    800: '#20213A',
    900: '#16172B',
  },
  primary: {
    50: '#F4F1FE',
    100: '#E8E2FD',
    200: '#D3C7FB',
    500: '#6C4CE4', // Deep Purple
    600: '#5938D1',
    700: '#492BB2',
  },
  secondary: {
    50: '#EFF5FF',
    100: '#DCE9FE',
    500: '#4385F5', // Blue
    600: '#2D6CE6',
  },
  accent: {
    50: '#ECFCFE',
    100: '#CFF7FC',
    500: '#20C4D8', // Cyan
    600: '#14A3B8',
  },
  state: {
    success: '#22C55E', // Green
    warning: '#F59E0B',
    error: '#EF4444',
    info: '#4385F5',
  },
};

export const gradients = {
  primary: 'linear-gradient(135deg, #6C4CE4 0%, #4385F5 60%, #20C4D8 100%)',
  brand: 'linear-gradient(135deg, #6C4CE4 0%, #4385F5 100%)',
  accent: 'linear-gradient(135deg, #4385F5 0%, #20C4D8 100%)',
  dark: 'linear-gradient(180deg, #16172B 0%, #20213A 100%)',
  mainBg: 'linear-gradient(180deg, #F8F7FF 0%, #FFFFFF 55%, #F8F7FF 100%)',
  subtle: 'linear-gradient(135deg, rgba(108, 76, 228, 0.09) 0%, rgba(67, 133, 245, 0.06) 60%, rgba(32, 196, 216, 0.08) 100%)',
};

export const typography = {
  fontFamily: {
    sans: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
    display: '"Plus Jakarta Sans", "Inter", sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
};

export const spacing = {
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
};

export const borderRadius = {
  xs: '0.25rem',
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.25rem',
  '3xl': '1.5rem',
  pill: '9999px',
};

export const shadows = {
  softXs: '0 1px 2px rgba(32, 33, 58, 0.04)',
  softSm: '0 2px 6px rgba(32, 33, 58, 0.04), 0 1px 2px rgba(32, 33, 58, 0.02)',
  softMd: '0 6px 20px -4px rgba(32, 33, 58, 0.07), 0 2px 6px -1px rgba(108, 76, 228, 0.04)',
  softLg: '0 14px 34px -6px rgba(32, 33, 58, 0.10), 0 4px 10px -2px rgba(108, 76, 228, 0.06)',
  cardHover: '0 16px 36px -8px rgba(108, 76, 228, 0.14), 0 4px 12px -2px rgba(32, 33, 58, 0.05)',
  primaryGlow: '0 8px 28px -4px rgba(108, 76, 228, 0.38)',
  modal: '0 28px 64px -14px rgba(22, 23, 43, 0.28)',
};

export const transitions = {
  fast: '150ms cubic-bezier(0.16, 1, 0.3, 1)',
  base: '200ms cubic-bezier(0.16, 1, 0.3, 1)',
  slow: '300ms cubic-bezier(0.16, 1, 0.3, 1)',
};

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const focusRings = {
  primary: 'focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-white',
  dark: 'focus:outline-none focus:ring-2 focus:ring-navy/50 focus:ring-offset-2 focus:ring-offset-white',
};

export default {
  colors,
  gradients,
  typography,
  spacing,
  borderRadius,
  shadows,
  transitions,
  breakpoints,
  focusRings,
};
