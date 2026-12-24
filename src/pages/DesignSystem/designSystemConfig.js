// Scoped configuration & defaults for the interactive Design System workspace.
// Isolated from global theme tokens so other pages remain unaffected.

export const STORAGE_KEY = 'smartprep_design_system_prefs_v1';

export const DEFAULT_CONFIG = {
  themeMode: 'light', // 'light' | 'dark'
  primaryId: 'purple',
  customPrimaryHex: '#6C4CE4',
  useCustomPrimary: false,
  fontId: 'jakarta',
  scaleId: 'md',
  headingWeight: '800',
  radiusId: 'xl',
  spacingDensity: 'comfortable', // 'compact' | 'comfortable' | 'spacious'
  cardStyle: 'elevated', // 'elevated' | 'bordered' | 'flat' | 'glass' | 'gradient'
};

export const THEME_COLORS = [
  {
    id: 'purple',
    name: 'Primary Purple',
    hex: '#6C4CE4',
    secondary: '#4385F5',
    accent: '#20C4D8',
    role: 'Primary brand actions, active states & focus rings',
    isPrimaryPreset: true,
  },
  {
    id: 'blue',
    name: 'Secondary Blue',
    hex: '#4385F5',
    secondary: '#20C4D8',
    accent: '#6C4CE4',
    role: 'Secondary accents, charts & links',
    isPrimaryPreset: true,
  },
  {
    id: 'cyan',
    name: 'Accent Cyan',
    hex: '#20C4D8',
    secondary: '#4385F5',
    accent: '#22C55E',
    role: 'Highlights, badges & subtle glows',
    isPrimaryPreset: true,
  },
  {
    id: 'violet',
    name: 'Electric Violet',
    hex: '#8B5CF6',
    secondary: '#EC4899',
    accent: '#20C4D8',
    role: 'AI highlights & gradient pairings',
    isPrimaryPreset: true,
  },
  {
    id: 'pink',
    name: 'Rose Magenta',
    hex: '#EC4899',
    secondary: '#8B5CF6',
    accent: '#4385F5',
    role: 'Feature accents & emphasis badges',
    isPrimaryPreset: true,
  },
  {
    id: 'emerald',
    name: 'Success Green',
    hex: '#22C55E',
    secondary: '#14B8A6',
    accent: '#4385F5',
    role: 'Completed states, readiness & confirmations',
    isPrimaryPreset: true,
  },
  {
    id: 'lavender',
    name: 'Light Lavender',
    hex: '#F8F7FF',
    secondary: '#E5E4F2',
    accent: '#6C4CE4',
    role: 'Page canvas & soft card surfaces',
    isPrimaryPreset: false,
    lightText: false,
  },
  {
    id: 'white',
    name: 'Pure White',
    hex: '#FFFFFF',
    secondary: '#F1F0F9',
    accent: '#6C4CE4',
    role: 'Elevated cards, panels & modals',
    isPrimaryPreset: false,
    lightText: false,
  },
  {
    id: 'navy',
    name: 'Dark Navy',
    hex: '#20213A',
    secondary: '#2E2F4C',
    accent: '#20C4D8',
    role: 'Primary headings, sidebar & body ink',
    isPrimaryPreset: false,
    lightText: true,
  },
  {
    id: 'slate',
    name: 'Muted Slate',
    hex: '#666785',
    secondary: '#9899B3',
    accent: '#4385F5',
    role: 'Supporting labels, metadata & captions',
    isPrimaryPreset: false,
    lightText: true,
  },
];

export const FONT_OPTIONS = [
  {
    id: 'jakarta',
    label: 'Plus Jakarta Sans',
    family: '"Plus Jakarta Sans", "Inter", system-ui, -apple-system, sans-serif',
    note: 'Default geometric SaaS font',
  },
  {
    id: 'inter',
    label: 'Inter',
    family: '"Inter", system-ui, -apple-system, sans-serif',
    note: 'Neutral UI & analytics readability',
  },
  {
    id: 'system',
    label: 'System UI',
    family: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    note: 'Native OS interface stack',
  },
  {
    id: 'mono',
    label: 'JetBrains / Monospace',
    family: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    note: 'Code, tokens & numeric tables',
  },
];

export const TYPE_SCALES = [
  { id: 'sm', label: 'Compact', multiplier: 0.9, basePx: '14.4px' },
  { id: 'md', label: 'Default', multiplier: 1.0, basePx: '16px' },
  { id: 'lg', label: 'Comfort', multiplier: 1.1, basePx: '17.6px' },
  { id: 'xl', label: 'Display', multiplier: 1.2, basePx: '19.2px' },
];

export const HEADING_WEIGHTS = [
  { id: '600', label: 'Semibold' },
  { id: '700', label: 'Bold' },
  { id: '800', label: 'Extrabold' },
];

export const RADIUS_OPTIONS = [
  { id: 'none', label: 'Sharp', px: 0, token: '0px' },
  { id: 'sm', label: 'Subtle', px: 6, token: '0.375rem' },
  { id: 'md', label: 'Soft', px: 10, token: '0.625rem' },
  { id: 'lg', label: 'Rounded', px: 14, token: '0.875rem' },
  { id: 'xl', label: 'Modern', px: 18, token: '1.125rem' },
  { id: '2xl', label: 'Pillowy', px: 24, token: '1.5rem' },
];

export const SPACING_SCALE = [
  { token: 'space-1', px: 4, rem: '0.25rem', use: 'Tight icon/label gap' },
  { token: 'space-2', px: 8, rem: '0.5rem', use: 'Badge & chip padding' },
  { token: 'space-3', px: 12, rem: '0.75rem', use: 'Compact list items' },
  { token: 'space-4', px: 16, rem: '1rem', use: 'Standard control gap' },
  { token: 'space-6', px: 24, rem: '1.5rem', use: 'Card inner padding' },
  { token: 'space-8', px: 32, rem: '2rem', use: 'Panel & modal padding' },
  { token: 'space-12', px: 48, rem: '3rem', use: 'Major section rhythm' },
];

export const DENSITY_PADDING = {
  compact: { cardPad: 16, sectionGap: 12, label: 'Compact' },
  comfortable: { cardPad: 24, sectionGap: 18, label: 'Comfortable' },
  spacious: { cardPad: 32, sectionGap: 24, label: 'Spacious' },
};

export const CARD_STYLES = [
  { id: 'elevated', label: 'Elevated', desc: 'Crisp surface with layered soft shadow' },
  { id: 'bordered', label: 'Bordered', desc: 'Defined hairline border, minimal shadow' },
  { id: 'flat', label: 'Flat Tint', desc: 'Soft muted surface without border' },
  { id: 'glass', label: 'Glass', desc: 'Translucent blur with subtle sheen' },
  { id: 'gradient', label: 'Gradient Bar', desc: 'Top brand gradient highlight strip' },
];

export function hexToRgba(hex, alpha = 1) {
  const clean = (hex || '#6C4CE4').replace('#', '');
  const full = clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function isValidHex(value) {
  return /^#([0-9A-Fa-f]{6})$/.test(value);
}

export function loadSavedConfig() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_CONFIG, ...parsed };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function copyTextSafely(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  }
  return Promise.resolve(fallbackCopy(text));
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
  } finally {
    document.body.removeChild(textarea);
  }
}
