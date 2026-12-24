import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Menu, X, ArrowRight, BrainCircuit } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from '../ui';

export const BrandLogo = ({ size = 'md', dark = false, showSubtext = false }) => {
  const iconBox = size === 'sm' ? 'w-8 h-8 rounded-lg' : 'w-10 h-10 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  const textSize = size === 'sm' ? 'text-base' : 'text-lg';

  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`${iconBox} bg-gradient-primary flex items-center justify-center text-white shadow-primary-glow-sm shrink-0`}
      >
        <BrainCircuit className={iconSize} />
      </div>
      <div className="leading-tight">
        <span
          className={`font-extrabold ${textSize} tracking-tight block ${
            dark ? 'text-white' : 'text-navy'
          }`}
        >
          SmartPrep<span className="text-gradient-primary">.ai</span>
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] font-medium tracking-wide block ${
              dark ? 'text-navy-300' : 'text-grey-500'
            }`}
          >
            AI Interview Coach
          </span>
        )}
      </div>
    </div>
  );
};

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState('');
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveHash(location.hash);
    if (location.pathname === '/' && !location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.hash, location.pathname]);

  const handleHomeClick = (closeMenu = false) => {
    setActiveHash('');
    if (closeMenu) {
      setMobileMenuOpen(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '/', isRoute: true },
    { label: 'Features', href: '/#features', hash: '#features', isRoute: false },
    { label: 'About', href: '/#about', hash: '#about', isRoute: false },
    { label: 'Dashboard', href: '/dashboard', isRoute: true },
  ];

  const isLinkActive = (link) => {
    if (link.isRoute) {
      if (link.href === '/') {
        return location.pathname === '/' && !activeHash;
      }
      return location.pathname.startsWith(link.href);
    }
    return location.pathname === '/' && activeHash === link.hash;
  };

  const handleHashClick = (link) => {
    setActiveHash(link.hash || '');
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'glass-card border-b border-grey-200/90 shadow-soft-sm'
          : 'bg-lavender-100/80 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setActiveHash('')}
          className="group focus:outline-none rounded-xl"
        >
          <div className="transition-transform duration-200 group-hover:scale-[1.02]">
            <BrandLogo />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 bg-white/80 border border-grey-200/80 rounded-full p-1 shadow-soft-xs"
        >
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            const commonClasses = `relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
              active ? 'text-primary-700' : 'text-grey-600 hover:text-navy'
            }`;

            const inner = (
              <>
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-primary-50 border border-primary-200/70 rounded-full -z-10"
                  />
                )}
                <span>{link.label}</span>
              </>
            );

            return link.isRoute ? (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => (link.href === '/' ? handleHomeClick() : setActiveHash(''))}
                className={commonClasses}
              >
                {inner}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={() => handleHashClick(link)}
                className={commonClasses}
              >
                {inner}
              </a>
            );
          })}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link to="/login">
            <SecondaryButton size="sm">Log In</SecondaryButton>
          </Link>
          <Link to="/register">
            <PrimaryButton size="sm" icon={ArrowRight} iconPosition="right">
              Get Started
            </PrimaryButton>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <Link to="/dashboard">
            <PrimaryButton size="sm">Start</PrimaryButton>
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="p-2 text-navy hover:bg-white rounded-xl border border-grey-200/80 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/40"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-hidden border-t border-grey-200/80 bg-white shadow-soft-md"
          >
            <div className="px-4 pt-3 pb-5 space-y-3">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const active = isLinkActive(link);
                  const classes = `px-4 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                    active
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-navy hover:bg-lavender-100'
                  }`;

                  return link.isRoute ? (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => {
                        if (link.href === '/') {
                          handleHomeClick(true);
                        } else {
                          setActiveHash('');
                          setMobileMenuOpen(false);
                        }
                      }}
                      className={classes}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => handleHashClick(link)}
                      className={classes}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-grey-100 grid grid-cols-2 gap-2.5">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <SecondaryButton size="md" className="w-full">
                    Log In
                  </SecondaryButton>
                </Link>
                <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                  <PrimaryButton size="md" className="w-full" icon={Sparkles}>
                    Sign Up
                  </PrimaryButton>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
