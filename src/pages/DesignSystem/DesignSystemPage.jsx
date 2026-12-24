import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Copy,
  Check,
  Sun,
  Moon,
  RotateCcw,
  Palette,
  Type,
  Layers,
  Box,
  Eye,
  ArrowLeft,
  ArrowRight,
  Brain,
  Mic,
  Video,
  FileText,
  CheckCircle2,
  Sliders,
  Code2,
  MousePointerClick,
  Mail,
  User,
  Award,
} from 'lucide-react';

import {
  Badge,
  Modal,
  TextInput,
  SelectInput,
} from '../../components/ui';
import { BrandLogo } from '../../components/layout/Navbar.jsx';

import {
  STORAGE_KEY,
  DEFAULT_CONFIG,
  THEME_COLORS,
  FONT_OPTIONS,
  TYPE_SCALES,
  HEADING_WEIGHTS,
  RADIUS_OPTIONS,
  SPACING_SCALE,
  DENSITY_PADDING,
  CARD_STYLES,
  hexToRgba,
  isValidHex,
  loadSavedConfig,
  copyTextSafely,
} from './designSystemConfig.js';

export default function DesignSystemPage() {
  const [config, setConfig] = useState(() => loadSavedConfig());
  const [copiedKey, setCopiedKey] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [activeNav, setActiveNav] = useState('colors');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTokensModalOpen, setIsTokensModalOpen] = useState(false);
  const [btnClickCount, setBtnClickCount] = useState(0);
  const [btnStatePreview, setBtnStatePreview] = useState('default'); // 'default' | 'hover' | 'active' | 'disabled'
  const [previewInput, setPreviewInput] = useState('');
  const [previewEmail, setPreviewEmail] = useState('');
  const [previewProgress, setPreviewProgress] = useState(72);

  // Persist user Design System preferences safely in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota or privacy-mode errors
    }
  }, [config]);

  const showToast = (message) => {
    setToastMsg(message);
    window.clearTimeout(window.__dsToastTimer);
    window.__dsToastTimer = window.setTimeout(() => setToastMsg(''), 2200);
  };

  const handleCopy = (value, key, label) => {
    copyTextSafely(value).then(() => {
      setCopiedKey(key);
      showToast(`Copied ${label || value}`);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    });
  };

  const updateConfig = (patch) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const handleReset = () => {
    setConfig(DEFAULT_CONFIG);
    setBtnClickCount(0);
    setBtnStatePreview('default');
    setPreviewProgress(72);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Design System reset to defaults');
  };

  // Resolve active tokens
  const activePreset = useMemo(
    () => THEME_COLORS.find((c) => c.id === config.primaryId) || THEME_COLORS[0],
    [config.primaryId]
  );

  const primaryHex =
    config.useCustomPrimary && isValidHex(config.customPrimaryHex)
      ? config.customPrimaryHex
      : activePreset.hex;

  const secondaryHex = activePreset.secondary;
  const accentHex = activePreset.accent;

  const activeFont = useMemo(
    () => FONT_OPTIONS.find((f) => f.id === config.fontId) || FONT_OPTIONS[0],
    [config.fontId]
  );

  const activeScale = useMemo(
    () => TYPE_SCALES.find((s) => s.id === config.scaleId) || TYPE_SCALES[1],
    [config.scaleId]
  );

  const activeRadius = useMemo(
    () => RADIUS_OPTIONS.find((r) => r.id === config.radiusId) || RADIUS_OPTIONS[4],
    [config.radiusId]
  );

  const activeDensity = DENSITY_PADDING[config.spacingDensity] || DENSITY_PADDING.comfortable;
  const isDark = config.themeMode === 'dark';

  // Scoped CSS variables applied ONLY to this page root container
  const scopedVars = useMemo(
    () => ({
      '--ds-primary': primaryHex,
      '--ds-primary-soft': hexToRgba(primaryHex, isDark ? 0.2 : 0.1),
      '--ds-primary-ring': hexToRgba(primaryHex, 0.35),
      '--ds-primary-glow': hexToRgba(primaryHex, isDark ? 0.45 : 0.32),
      '--ds-secondary': secondaryHex,
      '--ds-accent': accentHex,
      '--ds-gradient': `linear-gradient(135deg, ${primaryHex} 0%, ${secondaryHex} 58%, ${accentHex} 100%)`,
      '--ds-bg': isDark ? '#121324' : '#F8F7FF',
      '--ds-bg-alt': isDark ? '#191B31' : '#FFFFFF',
      '--ds-surface': isDark ? '#1C1E36' : '#FFFFFF',
      '--ds-surface-muted': isDark ? '#242744' : '#F4F3FB',
      '--ds-text': isDark ? '#F4F5FF' : '#20213A',
      '--ds-text-muted': isDark ? '#A5A8C8' : '#666785',
      '--ds-border': isDark ? 'rgba(255,255,255,0.10)' : '#E5E4F2',
      '--ds-radius': `${activeRadius.px}px`,
      '--ds-radius-sm': `${Math.max(4, Math.round(activeRadius.px * 0.65))}px`,
      '--ds-font': activeFont.family,
      fontFamily: activeFont.family,
      backgroundColor: isDark ? '#121324' : '#F8F7FF',
      color: isDark ? '#F4F5FF' : '#20213A',
    }),
    [primaryHex, secondaryHex, accentHex, isDark, activeRadius.px, activeFont.family]
  );

  // Dynamic card style helper for previews
  const getPreviewCardStyle = (styleId = config.cardStyle) => {
    const base = {
      borderRadius: `${activeRadius.px}px`,
      padding: `${activeDensity.cardPad}px`,
      transition: 'transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease',
    };
    switch (styleId) {
      case 'bordered':
        return {
          ...base,
          backgroundColor: 'var(--ds-surface)',
          border: '1.5px solid var(--ds-border)',
          boxShadow: 'none',
        };
      case 'flat':
        return {
          ...base,
          backgroundColor: 'var(--ds-surface-muted)',
          border: '1px solid transparent',
          boxShadow: 'none',
        };
      case 'glass':
        return {
          ...base,
          backgroundColor: isDark ? 'rgba(28,30,54,0.68)' : 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: `1px solid ${hexToRgba(primaryHex, isDark ? 0.3 : 0.2)}`,
          boxShadow: `0 12px 32px -12px ${hexToRgba(primaryHex, 0.22)}`,
        };
      case 'gradient':
        return {
          ...base,
          backgroundColor: 'var(--ds-surface)',
          border: '1px solid var(--ds-border)',
          borderTop: `4px solid ${primaryHex}`,
          boxShadow: isDark
            ? '0 14px 32px -12px rgba(0,0,0,0.45)'
            : '0 10px 28px -12px rgba(32,33,58,0.12)',
        };
      case 'elevated':
      default:
        return {
          ...base,
          backgroundColor: 'var(--ds-surface)',
          border: '1px solid var(--ds-border)',
          boxShadow: isDark
            ? '0 18px 36px -14px rgba(0,0,0,0.55)'
            : `0 14px 34px -12px ${hexToRgba(primaryHex, 0.16)}, 0 4px 12px -4px rgba(32,33,58,0.06)`,
        };
    }
  };

  // Interactive button style builder for preview states
  const getDemoButtonClassAndStyle = (variant) => {
    const isDisabled = btnStatePreview === 'disabled';
    const isHover = btnStatePreview === 'hover';
    const isActive = btnStatePreview === 'active';

    const baseStyle = {
      borderRadius: `${Math.max(4, Math.min(20, activeRadius.px))}px`,
      transform: isDisabled
        ? 'none'
        : isActive
        ? 'scale(0.96) translateY(1px)'
        : isHover
        ? 'translateY(-2px)'
        : 'none',
      opacity: isDisabled ? 0.5 : 1,
      cursor: isDisabled ? 'not-allowed' : 'pointer',
      transition: 'all 180ms ease',
    };

    if (variant === 'primary') {
      return {
        disabled: isDisabled,
        style: {
          ...baseStyle,
          backgroundColor: primaryHex,
          color: '#FFFFFF',
          border: `1px solid ${primaryHex}`,
          boxShadow: isHover && !isDisabled ? `0 10px 24px -6px ${hexToRgba(primaryHex, 0.55)}` : `0 4px 12px -4px ${hexToRgba(primaryHex, 0.38)}`,
          filter: isHover && !isDisabled ? 'brightness(1.07)' : isActive ? 'brightness(0.92)' : 'none',
        },
      };
    }
    if (variant === 'gradient') {
      return {
        disabled: isDisabled,
        style: {
          ...baseStyle,
          backgroundImage: `linear-gradient(135deg, ${primaryHex} 0%, ${secondaryHex} 58%, ${accentHex} 100%)`,
          color: '#FFFFFF',
          border: '1px solid transparent',
          boxShadow: isHover && !isDisabled ? `0 12px 26px -6px ${hexToRgba(primaryHex, 0.55)}` : `0 6px 16px -6px ${hexToRgba(primaryHex, 0.4)}`,
          filter: isHover && !isDisabled ? 'brightness(1.05)' : isActive ? 'brightness(0.93)' : 'none',
        },
      };
    }
    if (variant === 'secondary') {
      return {
        disabled: isDisabled,
        style: {
          ...baseStyle,
          backgroundColor: isHover && !isDisabled ? hexToRgba(primaryHex, isDark ? 0.25 : 0.14) : hexToRgba(primaryHex, isDark ? 0.16 : 0.08),
          color: isDark ? '#F4F5FF' : primaryHex,
          border: `1px solid ${hexToRgba(primaryHex, 0.22)}`,
        },
      };
    }
    // outline
    return {
      disabled: isDisabled,
      style: {
        ...baseStyle,
        backgroundColor: isHover && !isDisabled ? hexToRgba(primaryHex, 0.08) : 'transparent',
        color: isDark ? '#F4F5FF' : '#20213A',
        border: `1.5px solid ${isHover && !isDisabled ? primaryHex : isDark ? 'rgba(255,255,255,0.24)' : '#D2D0E3'}`,
      },
    };
  };

  // Exportable CSS tokens snippet
  const generatedTokensCss = `:root {
  --color-primary: ${primaryHex};
  --color-secondary: ${secondaryHex};
  --color-accent: ${accentHex};
  --color-surface: ${isDark ? '#1C1E36' : '#FFFFFF'};
  --color-background: ${isDark ? '#121324' : '#F8F7FF'};
  --color-text: ${isDark ? '#F4F5FF' : '#20213A'};
  --font-family-base: ${activeFont.family};
  --font-scale: ${activeScale.multiplier};
  --heading-weight: ${config.headingWeight};
  --radius-base: ${activeRadius.px}px;
  --card-padding: ${activeDensity.cardPad}px;
  --card-style: ${config.cardStyle};
}`;

  const sectionsNav = [
    { id: 'colors', label: 'Colors', icon: Palette },
    { id: 'typography', label: 'Typography', icon: Type },
    { id: 'buttons', label: 'Buttons', icon: MousePointerClick },
    { id: 'cards', label: 'Cards', icon: Layers },
    { id: 'spacing', label: 'Spacing & Radius', icon: Box },
    { id: 'preview', label: 'Live Preview', icon: Eye },
  ];

  const scrollToSection = (id) => {
    setActiveNav(id);
    const el = document.getElementById(`ds-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      style={scopedVars}
      className="min-h-screen transition-colors duration-300 pb-24"
    >
      {/* Floating Copy / Status Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold text-white shadow-lg"
            style={{ backgroundColor: '#20213A', border: `1px solid ${hexToRgba(primaryHex, 0.5)}` }}
          >
            <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Top Configuration Header */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-300"
        style={{
          backgroundColor: isDark ? 'rgba(18,19,36,0.88)' : 'rgba(255,255,255,0.88)',
          borderColor: 'var(--ds-border)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link to="/" className="shrink-0">
              <BrandLogo size="sm" dark={isDark} />
            </Link>
            <span
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold"
              style={{
                backgroundColor: 'var(--ds-primary-soft)',
                color: primaryHex,
                border: `1px solid ${hexToRgba(primaryHex, 0.28)}`,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: primaryHex }} />
              Design System Studio
            </span>
          </div>

          {/* Quick Section Jump Pills (Desktop) */}
          <nav aria-label="Design system sections" className="hidden xl:flex items-center gap-1">
            {sectionsNav.map((item) => {
              const Icon = item.icon;
              const isAct = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                  style={{
                    backgroundColor: isAct ? 'var(--ds-primary-soft)' : 'transparent',
                    color: isAct ? primaryHex : 'var(--ds-text-muted)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Top Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Light / Dark Theme Toggle */}
            <button
              type="button"
              onClick={() => updateConfig({ themeMode: isDark ? 'light' : 'dark' })}
              aria-label={isDark ? 'Switch to Light preview' : 'Switch to Dark preview'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all hover:opacity-90"
              style={{
                backgroundColor: 'var(--ds-surface-muted)',
                borderColor: 'var(--ds-border)',
                color: 'var(--ds-text)',
              }}
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" style={{ color: primaryHex }} />}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsTokensModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
              style={{
                backgroundColor: 'var(--ds-surface-muted)',
                borderColor: 'var(--ds-border)',
                color: 'var(--ds-text)',
              }}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>CSS Tokens</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
              style={{
                backgroundColor: 'var(--ds-surface)',
                borderColor: 'var(--ds-border)',
                color: 'var(--ds-text)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white transition-all hover:opacity-95"
              style={{ backgroundImage: 'var(--ds-gradient)' }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Dashboard</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Interactive Theme Customizer Banner */}
        <section
          className="relative overflow-hidden border transition-all duration-300"
          style={{
            backgroundColor: 'var(--ds-surface)',
            borderColor: 'var(--ds-border)',
            borderRadius: 'var(--ds-radius)',
            boxShadow: isDark
              ? '0 20px 48px -18px rgba(0,0,0,0.6)'
              : `0 18px 44px -18px ${hexToRgba(primaryHex, 0.2)}`,
          }}
        >
          <div className="h-1.5 w-full" style={{ backgroundImage: 'var(--ds-gradient)' }} />

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--ds-primary-soft)',
                    color: primaryHex,
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Interactive Configuration Workspace
                </span>
                <span
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
                  style={{
                    borderColor: 'var(--ds-border)',
                    color: 'var(--ds-text-muted)',
                  }}
                >
                  Saved locally · Scoped preview only
                </span>
              </div>

              <h1
                className="tracking-tight leading-tight"
                style={{
                  fontSize: `${Math.round(38 * activeScale.multiplier)}px`,
                  fontWeight: config.headingWeight,
                }}
              >
                Design System for{' '}
                <span
                  style={{
                    backgroundImage: 'var(--ds-gradient)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  SmartPrep.ai
                </span>
              </h1>

              <p
                className="max-w-2xl leading-relaxed"
                style={{
                  color: 'var(--ds-text-muted)',
                  fontSize: `${Math.round(15 * activeScale.multiplier)}px`,
                }}
              >
                Customize the primary color, light/dark preview mode, font family, type scale,
                spacing density, card style, and border radius. Changes update every preview
                below instantly without modifying other pages.
              </p>

              {/* Active Config Summary Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border font-mono"
                  style={{ borderColor: 'var(--ds-border)', backgroundColor: 'var(--ds-surface-muted)' }}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryHex }} />
                  {primaryHex.toUpperCase()}
                </span>
                <span
                  className="px-2.5 py-1 rounded-lg border font-semibold"
                  style={{ borderColor: 'var(--ds-border)', backgroundColor: 'var(--ds-surface-muted)' }}
                >
                  {isDark ? 'Dark Mode' : 'Light Mode'}
                </span>
                <span
                  className="px-2.5 py-1 rounded-lg border font-semibold"
                  style={{ borderColor: 'var(--ds-border)', backgroundColor: 'var(--ds-surface-muted)' }}
                >
                  {activeFont.label}
                </span>
                <span
                  className="px-2.5 py-1 rounded-lg border font-mono"
                  style={{ borderColor: 'var(--ds-border)', backgroundColor: 'var(--ds-surface-muted)' }}
                >
                  radius: {activeRadius.px}px
                </span>
              </div>
            </div>

            {/* Quick Theme Controls Box */}
            <div
              className="lg:col-span-5 p-5 border space-y-4"
              style={{
                backgroundColor: 'var(--ds-surface-muted)',
                borderColor: 'var(--ds-border)',
                borderRadius: 'var(--ds-radius)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5" style={{ color: 'var(--ds-text-muted)' }}>
                  <Sliders className="w-3.5 h-3.5" style={{ color: primaryHex }} />
                  Quick Theme Controls
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-bold hover:underline"
                  style={{ color: primaryHex }}
                >
                  Reset to Default
                </button>
              </div>

              {/* Mode Switch */}
              <div className="grid grid-cols-2 gap-2">
                {['light', 'dark'].map((mode) => {
                  const selected = config.themeMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => updateConfig({ themeMode: mode })}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold border transition-all"
                      style={{
                        backgroundColor: selected ? primaryHex : 'var(--ds-surface)',
                        color: selected ? '#FFFFFF' : 'var(--ds-text)',
                        borderColor: selected ? primaryHex : 'var(--ds-border)',
                      }}
                    >
                      {mode === 'light' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                      {mode === 'light' ? 'Light Preview' : 'Dark Preview'}
                    </button>
                  );
                })}
              </div>

              {/* Custom Primary Color Picker */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <label htmlFor="ds-custom-primary" className="text-xs font-semibold">
                  Custom Primary Color
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="ds-custom-primary"
                    type="color"
                    value={isValidHex(primaryHex) ? primaryHex : '#6C4CE4'}
                    onChange={(e) =>
                      updateConfig({ customPrimaryHex: e.target.value.toUpperCase(), useCustomPrimary: true })
                    }
                    className="w-9 h-8 rounded-lg cursor-pointer border bg-transparent"
                    style={{ borderColor: 'var(--ds-border)' }}
                  />
                  <input
                    type="text"
                    value={config.useCustomPrimary ? config.customPrimaryHex : primaryHex.toUpperCase()}
                    onChange={(e) => {
                      const val = e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`;
                      updateConfig({ customPrimaryHex: val.toUpperCase(), useCustomPrimary: true });
                    }}
                    aria-label="Custom primary HEX code"
                    maxLength={7}
                    className="w-24 px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border focus:outline-none"
                    style={{
                      backgroundColor: 'var(--ds-surface)',
                      borderColor: 'var(--ds-border)',
                      color: 'var(--ds-text)',
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleCopy(generatedTokensCss, 'css-all', 'CSS tokens')}
                  className="flex-1 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center justify-center gap-1.5 transition-opacity hover:opacity-95"
                  style={{ backgroundImage: 'var(--ds-gradient)' }}
                >
                  {copiedKey === 'css-all' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'css-all' ? 'Copied CSS Tokens' : 'Copy CSS Tokens'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border transition-all"
                  style={{
                    backgroundColor: 'var(--ds-surface)',
                    borderColor: 'var(--ds-border)',
                    color: 'var(--ds-text)',
                  }}
                >
                  Test Modal
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 1. COLOR PALETTE */}
        <section id="ds-colors" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
                style={{ color: primaryHex }}
              >
                01 · Color Palette
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                Interactive Theme Colors
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--ds-text-muted)' }}>
                Click any primary swatch to apply it live across this workspace, or copy any HEX code.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {THEME_COLORS.map((color) => {
              const isSelected = color.isPrimaryPreset && !config.useCustomPrimary && config.primaryId === color.id;
              const isCopied = copiedKey === color.id;
              const darkText = color.lightText === false;

              return (
                <div
                  key={color.id}
                  style={{
                    backgroundColor: 'var(--ds-surface)',
                    borderColor: isSelected ? color.hex : 'var(--ds-border)',
                    borderRadius: 'var(--ds-radius)',
                    boxShadow: isSelected ? `0 0 0 2px ${hexToRgba(color.hex, 0.35)}` : 'none',
                  }}
                  className="border p-3 space-y-3 transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between"
                >
                  {/* Selectable Swatch Box */}
                  <button
                    type="button"
                    onClick={() => {
                      if (color.isPrimaryPreset) {
                        updateConfig({ primaryId: color.id, useCustomPrimary: false });
                        showToast(`Applied ${color.name} as primary theme`);
                      } else {
                        handleCopy(color.hex, color.id, color.name);
                      }
                    }}
                    className="w-full h-24 rounded-xl p-3 flex flex-col justify-between text-left border transition-transform active:scale-[0.98]"
                    style={{
                      backgroundColor: color.hex,
                      borderColor: darkText ? '#E5E4F2' : 'transparent',
                      color: darkText ? '#20213A' : '#FFFFFF',
                    }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                        {color.isPrimaryPreset ? (isSelected ? 'Active' : 'Set Primary') : 'Neutral'}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                    <span className="text-xs font-extrabold font-mono">{color.hex}</span>
                  </button>

                  <div>
                    <h3 className="text-sm font-bold">{color.name}</h3>
                    <p className="text-[11px] mt-0.5 leading-snug" style={{ color: 'var(--ds-text-muted)' }}>
                      {color.role}
                    </p>
                  </div>

                  {/* Working Copy HEX Button */}
                  <button
                    type="button"
                    onClick={() => handleCopy(color.hex, color.id, `${color.name} (${color.hex})`)}
                    className="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-bold font-mono inline-flex items-center justify-center gap-1.5 border transition-all"
                    style={{
                      backgroundColor: isCopied ? hexToRgba('#22C55E', 0.14) : 'var(--ds-surface-muted)',
                      borderColor: isCopied ? '#22C55E' : 'var(--ds-border)',
                      color: isCopied ? '#16A34A' : 'var(--ds-text)',
                    }}
                  >
                    {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {isCopied ? 'Copied!' : `Copy ${color.hex}`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. TYPOGRAPHY */}
        <section id="ds-typography" className="scroll-mt-24 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: primaryHex }}>
              02 · Typography
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Font Families &amp; Type Scale
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--ds-text-muted)' }}>
              Switch font families, heading weight, and scale to preview hierarchy live.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Controls Panel */}
            <div
              className="lg:col-span-4 border p-5 space-y-5"
              style={{
                backgroundColor: 'var(--ds-surface)',
                borderColor: 'var(--ds-border)',
                borderRadius: 'var(--ds-radius)',
              }}
            >
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider block" style={{ color: 'var(--ds-text-muted)' }}>
                  Font Family
                </span>
                <div className="space-y-2">
                  {FONT_OPTIONS.map((font) => {
                    const active = config.fontId === font.id;
                    return (
                      <button
                        key={font.id}
                        type="button"
                        onClick={() => updateConfig({ fontId: font.id })}
                        className="w-full text-left p-3 rounded-xl border transition-all"
                        style={{
                          fontFamily: font.family,
                          backgroundColor: active ? 'var(--ds-primary-soft)' : 'var(--ds-surface-muted)',
                          borderColor: active ? primaryHex : 'var(--ds-border)',
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold">{font.label}</span>
                          {active && <CheckCircle2 className="w-4 h-4" style={{ color: primaryHex }} />}
                        </div>
                        <span className="text-[11px] block mt-0.5" style={{ color: 'var(--ds-text-muted)' }}>
                          {font.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider block" style={{ color: 'var(--ds-text-muted)' }}>
                  Type Scale ({activeScale.basePx})
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {TYPE_SCALES.map((sc) => {
                    const active = config.scaleId === sc.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => updateConfig({ scaleId: sc.id })}
                        className="py-2 rounded-lg text-[11px] font-bold border transition-all"
                        style={{
                          backgroundColor: active ? primaryHex : 'var(--ds-surface-muted)',
                          color: active ? '#FFFFFF' : 'var(--ds-text)',
                          borderColor: active ? primaryHex : 'var(--ds-border)',
                        }}
                      >
                        {sc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider block" style={{ color: 'var(--ds-text-muted)' }}>
                  Heading Weight
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {HEADING_WEIGHTS.map((w) => {
                    const active = config.headingWeight === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => updateConfig({ headingWeight: w.id })}
                        className="py-2 rounded-lg text-[11px] font-bold border transition-all"
                        style={{
                          backgroundColor: active ? primaryHex : 'var(--ds-surface-muted)',
                          color: active ? '#FFFFFF' : 'var(--ds-text)',
                          borderColor: active ? primaryHex : 'var(--ds-border)',
                        }}
                      >
                        {w.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Typography Specimens */}
            <div
              className="lg:col-span-8 border p-6 sm:p-8 space-y-6"
              style={{
                backgroundColor: 'var(--ds-surface)',
                borderColor: 'var(--ds-border)',
                borderRadius: 'var(--ds-radius)',
              }}
            >
              <div className="pb-5 border-b" style={{ borderColor: 'var(--ds-border)' }}>
                <span className="text-[11px] font-mono" style={{ color: 'var(--ds-text-muted)' }}>
                  Heading / {Math.round(36 * activeScale.multiplier)}px · weight {config.headingWeight}
                </span>
                <h1
                  className="mt-1 tracking-tight leading-tight"
                  style={{ fontSize: `${Math.round(36 * activeScale.multiplier)}px`, fontWeight: config.headingWeight }}
                >
                  Prepare Smarter With SmartPrep.ai
                </h1>
              </div>

              <div className="pb-5 border-b" style={{ borderColor: 'var(--ds-border)' }}>
                <span className="text-[11px] font-mono" style={{ color: 'var(--ds-text-muted)' }}>
                  Subheading / {Math.round(24 * activeScale.multiplier)}px · weight {Math.max(600, Number(config.headingWeight) - 100)}
                </span>
                <h2
                  className="mt-1 tracking-tight"
                  style={{
                    fontSize: `${Math.round(24 * activeScale.multiplier)}px`,
                    fontWeight: Math.max(600, Number(config.headingWeight) - 100),
                  }}
                >
                  Structured Feedback &amp; Interview Readiness
                </h2>
              </div>

              <div className="pb-5 border-b" style={{ borderColor: 'var(--ds-border)' }}>
                <span className="text-[11px] font-mono" style={{ color: 'var(--ds-text-muted)' }}>
                  Card Title / {Math.round(18 * activeScale.multiplier)}px · weight 700
                </span>
                <h3
                  className="mt-1 font-bold"
                  style={{ fontSize: `${Math.round(18 * activeScale.multiplier)}px` }}
                >
                  Technical Assessment Rubric
                </h3>
              </div>

              <div>
                <span className="text-[11px] font-mono" style={{ color: 'var(--ds-text-muted)' }}>
                  Paragraph / {Math.round(15 * activeScale.multiplier)}px · line-height 1.65
                </span>
                <p
                  className="mt-1.5 leading-relaxed max-w-2xl"
                  style={{
                    fontSize: `${Math.round(15 * activeScale.multiplier)}px`,
                    color: 'var(--ds-text-muted)',
                  }}
                >
                  Clear typography keeps interview prompts, rubric explanations, and performance
                  summaries effortless to scan across desktop, tablet, and mobile devices.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BUTTON COMPONENTS */}
        <section id="ds-buttons" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: primaryHex }}>
                03 · Button Components
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                Interactive Variants &amp; States
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--ds-text-muted)' }}>
                Toggle button states to inspect hover, active, and disabled appearances live.
              </p>
            </div>

            {/* State Switcher */}
            <div
              className="inline-flex items-center p-1 border rounded-xl gap-1 self-start"
              style={{ backgroundColor: 'var(--ds-surface)', borderColor: 'var(--ds-border)' }}
            >
              {['default', 'hover', 'active', 'disabled'].map((st) => {
                const act = btnStatePreview === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setBtnStatePreview(st)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all"
                    style={{
                      backgroundColor: act ? primaryHex : 'transparent',
                      color: act ? '#FFFFFF' : 'var(--ds-text-muted)',
                    }}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="border p-6 sm:p-8 space-y-6"
            style={{
              backgroundColor: 'var(--ds-surface)',
              borderColor: 'var(--ds-border)',
              borderRadius: 'var(--ds-radius)',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { key: 'primary', label: 'Primary', desc: 'Solid primary brand color' },
                { key: 'gradient', label: 'Gradient', desc: 'Multi-hue brand gradient' },
                { key: 'secondary', label: 'Secondary', desc: 'Soft tinted action button' },
                { key: 'outline', label: 'Outline', desc: 'Hairline bordered neutral' },
              ].map((btn) => {
                const btnProps = getDemoButtonClassAndStyle(btn.key);
                return (
                  <div
                    key={btn.key}
                    className="p-4 border space-y-3 flex flex-col justify-between"
                    style={{
                      backgroundColor: 'var(--ds-surface-muted)',
                      borderColor: 'var(--ds-border)',
                      borderRadius: 'var(--ds-radius-sm)',
                    }}
                  >
                    <div>
                      <span className="text-xs font-bold block">{btn.label}</span>
                      <span className="text-[11px]" style={{ color: 'var(--ds-text-muted)' }}>
                        {btn.desc}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={btnProps.disabled}
                      style={btnProps.style}
                      onClick={() => {
                        setBtnClickCount((c) => c + 1);
                        showToast(`Clicked ${btn.label} button`);
                      }}
                      className="w-full py-2.5 px-4 text-sm font-bold inline-flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{btn.label}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div
              className="pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
              style={{ borderColor: 'var(--ds-border)', color: 'var(--ds-text-muted)' }}
            >
              <span>
                Simulated State: <strong style={{ color: 'var(--ds-text)' }} className="capitalize">{btnStatePreview}</strong>
              </span>
              <div className="flex items-center gap-3">
                <span>
                  Button interactions tested: <strong style={{ color: primaryHex }}>{btnClickCount}</strong>
                </span>
                {btnClickCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setBtnClickCount(0)}
                    className="font-bold underline"
                    style={{ color: primaryHex }}
                  >
                    Clear count
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 4. CARD COMPONENTS */}
        <section id="ds-cards" className="scroll-mt-24 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: primaryHex }}>
              04 · Card Components
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Card Surface Variations
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--ds-text-muted)' }}>
              Select a card style below to apply it immediately inside the Live Component Preview.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CARD_STYLES.map((styleOpt) => {
              const selected = config.cardStyle === styleOpt.id;
              return (
                <button
                  key={styleOpt.id}
                  type="button"
                  onClick={() => {
                    updateConfig({ cardStyle: styleOpt.id });
                    showToast(`Applied ${styleOpt.label} card style`);
                  }}
                  style={{
                    ...getPreviewCardStyle(styleOpt.id),
                    outline: selected ? `2px solid ${primaryHex}` : 'none',
                    outlineOffset: '2px',
                  }}
                  className="text-left hover:-translate-y-1 flex flex-col justify-between min-h-[150px]"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white shrink-0"
                      style={{ backgroundImage: 'var(--ds-gradient)' }}
                    >
                      <Layers className="w-4 h-4" />
                    </span>
                    {selected && (
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                        style={{ backgroundColor: primaryHex }}
                      >
                        Active
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold">{styleOpt.label}</h3>
                    <p className="text-[11px] mt-1 leading-snug" style={{ color: 'var(--ds-text-muted)' }}>
                      {styleOpt.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. SPACING & BORDER RADIUS */}
        <section id="ds-spacing" className="scroll-mt-24 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: primaryHex }}>
              05 · Spacing &amp; Border Radius
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              Layout Rhythm &amp; Corner Presets
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--ds-text-muted)' }}>
              Adjust padding density and corner radius to see boxes and cards adapt in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Spacing Scale */}
            <div
              className="lg:col-span-6 border p-6 space-y-4"
              style={{
                backgroundColor: 'var(--ds-surface)',
                borderColor: 'var(--ds-border)',
                borderRadius: 'var(--ds-radius)',
              }}
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h3 className="text-base font-bold">Spacing Scale</h3>
                <div className="inline-flex gap-1 p-1 rounded-lg border" style={{ borderColor: 'var(--ds-border)' }}>
                  {Object.entries(DENSITY_PADDING).map(([key, val]) => {
                    const act = config.spacingDensity === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => updateConfig({ spacingDensity: key })}
                        className="px-2.5 py-1 rounded-md text-[11px] font-bold transition-all"
                        style={{
                          backgroundColor: act ? primaryHex : 'transparent',
                          color: act ? '#FFFFFF' : 'var(--ds-text-muted)',
                        }}
                      >
                        {val.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                {SPACING_SCALE.map((sp) => (
                  <div key={sp.token} className="flex items-center gap-3 text-xs">
                    <span className="w-16 font-mono font-bold shrink-0">{sp.token}</span>
                    <div className="flex-1 h-4 rounded-md overflow-hidden" style={{ backgroundColor: 'var(--ds-surface-muted)' }}>
                      <div
                        className="h-full rounded-md transition-all"
                        style={{ width: `${Math.min(100, sp.px * 2)}%`, backgroundImage: 'var(--ds-gradient)' }}
                      />
                    </div>
                    <span className="w-10 text-right font-mono shrink-0" style={{ color: 'var(--ds-text-muted)' }}>
                      {sp.px}px
                    </span>
                    <span className="hidden sm:inline w-36 truncate" style={{ color: 'var(--ds-text-muted)' }}>
                      {sp.use}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Border Radius Selector */}
            <div
              className="lg:col-span-6 border p-6 space-y-5"
              style={{
                backgroundColor: 'var(--ds-surface)',
                borderColor: 'var(--ds-border)',
                borderRadius: 'var(--ds-radius)',
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold">Border Radius</h3>
                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg" style={{ backgroundColor: 'var(--ds-primary-soft)', color: primaryHex }}>
                  {activeRadius.label} · {activeRadius.px}px
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {RADIUS_OPTIONS.map((rad) => {
                  const act = config.radiusId === rad.id;
                  return (
                    <button
                      key={rad.id}
                      type="button"
                      onClick={() => updateConfig({ radiusId: rad.id })}
                      className="flex flex-col items-center gap-2 p-2.5 border transition-all hover:-translate-y-0.5"
                      style={{
                        borderRadius: '12px',
                        backgroundColor: act ? 'var(--ds-primary-soft)' : 'var(--ds-surface-muted)',
                        borderColor: act ? primaryHex : 'var(--ds-border)',
                      }}
                    >
                      <span
                        className="w-10 h-10 border-2"
                        style={{
                          borderRadius: `${rad.px}px`,
                          borderColor: primaryHex,
                          backgroundColor: act ? hexToRgba(primaryHex, 0.2) : 'var(--ds-surface)',
                        }}
                      />
                      <span className="text-[11px] font-bold">{rad.px}px</span>
                    </button>
                  );
                })}
              </div>

              {/* Visual corner comparison preview */}
              <div
                className="p-5 border-2 border-dashed flex flex-col sm:flex-row items-center justify-between gap-4 transition-all"
                style={{
                  borderRadius: `${activeRadius.px}px`,
                  borderColor: hexToRgba(primaryHex, 0.45),
                  backgroundColor: 'var(--ds-surface-muted)',
                }}
              >
                <div>
                  <p className="text-sm font-bold">Live Radius Specimen</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--ds-text-muted)' }}>
                    Token: <span className="font-mono">{activeRadius.token}</span> · Card density: <span className="font-semibold">{activeDensity.label}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(`border-radius: ${activeRadius.px}px;`, 'radius-copy', 'border-radius CSS')}
                  className="px-4 py-2 text-xs font-bold text-white inline-flex items-center gap-1.5 shrink-0 transition-all"
                  style={{ borderRadius: `${activeRadius.px}px`, backgroundColor: primaryHex }}
                >
                  {copiedKey === 'radius-copy' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKey === 'radius-copy' ? 'Copied' : 'Copy CSS'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. LIVE COMPONENT PREVIEW */}
        <section id="ds-preview" className="scroll-mt-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: primaryHex }}>
                06 · Live Component Preview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
                Real-Time SmartPrep.ai Preview Sandbox
              </h2>
              <p className="text-sm mt-1" style={{ color: 'var(--ds-text-muted)' }}>
                Every color, font, theme mode, card style, spacing density, and radius choice updates this sandbox instantaneously.
              </p>
            </div>
            <Badge variant={isDark ? 'dark' : 'primary'} size="sm" dot>
              {isDark ? 'Dark Theme' : 'Light Theme'} · {config.cardStyle}
            </Badge>
          </div>

          <div
            className="border p-5 sm:p-8 transition-all duration-300"
            style={{
              backgroundColor: isDark ? '#15172B' : '#F2F0FC',
              borderColor: 'var(--ds-border)',
              borderRadius: 'var(--ds-radius)',
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12" style={{ gap: `${activeDensity.sectionGap}px` }}>
              {/* Mock Interview Preview Card */}
              <div style={getPreviewCardStyle()} className="lg:col-span-7 flex flex-col justify-between space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 flex items-center justify-center text-white shrink-0"
                      style={{
                        backgroundImage: 'var(--ds-gradient)',
                        borderRadius: `${Math.max(6, Math.round(activeRadius.px * 0.8))}px`,
                      }}
                    >
                      <Brain className="w-6 h-6" />
                    </div>
                    <div>
                      <h3
                        className="font-bold tracking-tight"
                        style={{
                          fontSize: `${Math.round(18 * activeScale.multiplier)}px`,
                          fontWeight: config.headingWeight,
                        }}
                      >
                        AI Mock Interview Preview
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--ds-text-muted)' }}>
                        Role-based technical &amp; behavioral session
                      </p>
                    </div>
                  </div>
                  <span
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0"
                    style={{
                      backgroundColor: 'var(--ds-primary-soft)',
                      color: primaryHex,
                    }}
                  >
                    Live Sandbox
                  </span>
                </div>

                {/* Progress Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Readiness Indicator</span>
                    <span className="font-mono" style={{ color: primaryHex }}>{previewProgress}%</span>
                  </div>
                  <div
                    className="w-full h-2.5 rounded-full overflow-hidden"
                    style={{ backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : '#E5E4F2' }}
                  >
                    <motion.div
                      animate={{ width: `${previewProgress}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-full rounded-full"
                      style={{ backgroundImage: 'var(--ds-gradient)' }}
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    {[25, 50, 72, 95].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setPreviewProgress(pct)}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border transition-all"
                        style={{
                          backgroundColor: previewProgress === pct ? primaryHex : 'var(--ds-surface-muted)',
                          color: previewProgress === pct ? '#FFFFFF' : 'var(--ds-text)',
                          borderColor: previewProgress === pct ? primaryHex : 'var(--ds-border)',
                        }}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => showToast('Primary preview action triggered')}
                    className="px-4 py-2.5 text-xs font-bold text-white inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 active:scale-95"
                    style={{
                      backgroundImage: 'var(--ds-gradient)',
                      borderRadius: `${Math.max(4, activeRadius.px - 2)}px`,
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Start Practice
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2.5 text-xs font-bold border inline-flex items-center gap-2 transition-transform hover:-translate-y-0.5 active:scale-95"
                    style={{
                      backgroundColor: 'var(--ds-surface-muted)',
                      borderColor: 'var(--ds-border)',
                      color: 'var(--ds-text)',
                      borderRadius: `${Math.max(4, activeRadius.px - 2)}px`,
                    }}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    View Rubric
                  </button>
                  <div className="ml-auto flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => showToast('Audio preview icon active')}
                      aria-label="Microphone preview"
                      className="p-2 border transition-colors"
                      style={{
                        borderColor: 'var(--ds-border)',
                        backgroundColor: 'var(--ds-surface-muted)',
                        borderRadius: `${Math.max(4, Math.round(activeRadius.px * 0.7))}px`,
                      }}
                    >
                      <Mic className="w-4 h-4" style={{ color: primaryHex }} />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Video preview icon active')}
                      aria-label="Video preview"
                      className="p-2 border transition-colors"
                      style={{
                        borderColor: 'var(--ds-border)',
                        backgroundColor: 'var(--ds-surface-muted)',
                        borderRadius: `${Math.max(4, Math.round(activeRadius.px * 0.7))}px`,
                      }}
                    >
                      <Video className="w-4 h-4" style={{ color: secondaryHex }} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Form Preview Card */}
              <div style={getPreviewCardStyle()} className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" style={{ color: primaryHex }} />
                    <h3 className="text-sm font-bold">Profile Form Preview</h3>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: hexToRgba('#22C55E', 0.15), color: '#16A34A' }}>
                    Interactive
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ds-text-muted)' }}>
                      Candidate Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--ds-text-muted)' }} />
                      <input
                        type="text"
                        value={previewInput}
                        onChange={(e) => setPreviewInput(e.target.value)}
                        placeholder="Type a name to preview..."
                        className="w-full pl-9 pr-3 py-2 text-xs border focus:outline-none"
                        style={{
                          backgroundColor: 'var(--ds-surface-muted)',
                          borderColor: 'var(--ds-border)',
                          color: 'var(--ds-text)',
                          borderRadius: `${Math.max(4, Math.round(activeRadius.px * 0.7))}px`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--ds-text-muted)' }}>
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--ds-text-muted)' }} />
                      <input
                        type="email"
                        value={previewEmail}
                        onChange={(e) => setPreviewEmail(e.target.value)}
                        placeholder="candidate@smartprep.ai"
                        className="w-full pl-9 pr-3 py-2 text-xs border focus:outline-none"
                        style={{
                          backgroundColor: 'var(--ds-surface-muted)',
                          borderColor: 'var(--ds-border)',
                          color: 'var(--ds-text)',
                          borderRadius: `${Math.max(4, Math.round(activeRadius.px * 0.7))}px`,
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        previewInput.trim()
                          ? `Preview greeting: Hello, ${previewInput.trim()}!`
                          : 'Enter a name to test preview feedback'
                      )
                    }
                    className="w-full py-2 text-xs font-bold text-white inline-flex items-center justify-center gap-1.5 transition-opacity hover:opacity-95"
                    style={{
                      backgroundColor: primaryHex,
                      borderRadius: `${Math.max(4, Math.round(activeRadius.px * 0.7))}px`,
                    }}
                  >
                    <span>Test Preview Form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Rubric Test Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Configure Practice Session"
        description="Interactive modal preview reflecting SmartPrep.ai styling."
        footer={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-grey-200 text-navy hover:bg-lavender-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                setIsModalOpen(false);
                showToast('Modal preview confirmed');
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5"
              style={{ backgroundImage: 'var(--ds-gradient)' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Confirm
            </button>
          </div>
        }
      >
        <div className="space-y-4">
          <SelectInput
            label="Focus Area"
            options={[
              { value: 'technical', label: 'Technical Interview' },
              { value: 'hr', label: 'HR & Behavioral (STAR)' },
              { value: 'resume', label: 'Resume Review' },
            ]}
          />
          <TextInput label="Active Primary Color" value={primaryHex.toUpperCase()} readOnly />
        </div>
      </Modal>

      {/* Generated CSS Variables Modal */}
      <Modal
        isOpen={isTokensModalOpen}
        onClose={() => setIsTokensModalOpen(false)}
        title="Generated CSS Variables"
        description="Copy these scoped tokens representing your current Design System configuration."
        maxWidth="lg"
        footer={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsTokensModalOpen(false)}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-grey-200 text-navy hover:bg-lavender-100"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => handleCopy(generatedTokensCss, 'modal-css', 'CSS variables')}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white inline-flex items-center gap-1.5"
              style={{ backgroundImage: 'var(--ds-gradient)' }}
            >
              {copiedKey === 'modal-css' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === 'modal-css' ? 'Copied!' : 'Copy CSS'}
            </button>
          </div>
        }
      >
        <pre className="p-4 rounded-xl bg-navy text-accent-200 text-xs font-mono overflow-x-auto leading-relaxed">
          {generatedTokensCss}
        </pre>
      </Modal>
    </div>
  );
}
