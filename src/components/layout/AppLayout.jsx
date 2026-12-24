import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  Zap,
  Code2,
  Brain,
  Sparkles,
  FileText,
  Compass,
  BarChart3,
  Settings,
  Menu,
  X,
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  BrainCircuit,
  Palette,
  Home,
} from 'lucide-react';

import {
  SearchInput,
  Tooltip,
  Dropdown,
} from '../ui';

export const AppLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [unreadNotifications, setUnreadNotifications] = useState(1);
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  useEffect(() => {
    scrollToTop();
  }, [location.pathname, location.search, location.key]);

  const navigationGroups = [
    {
      label: 'Workspace',
      items: [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'AI Mock Interviews', path: '/mock-interview', icon: Brain, badge: 'AI' },
        { label: 'Practice Zone', path: '/practice', icon: Zap },
        { label: 'Technical Tests', path: '/quiz', icon: Code2 },
      ],
    },
    {
      label: 'Growth & Tools',
      items: [
        { label: 'Learning Hub', path: '/learning', icon: BookOpen },
        { label: 'AI Career Coach', path: '/career-coach', icon: Sparkles },
        { label: 'Resume Builder', path: '/resume', icon: FileText },
        { label: 'Job Preparation', path: '/jobs', icon: Compass },
        { label: 'Performance', path: '/performance', icon: BarChart3 },
      ],
    },
    {
      label: 'System',
      items: [
        { label: 'Settings', path: '/settings', icon: Settings },
      ],
    },
  ];

  const allItems = navigationGroups.flatMap((group) => group.items);
  const activeItem = allItems.find(
    (item) =>
      location.pathname === item.path ||
      (item.path !== '/dashboard' && location.pathname.startsWith(item.path))
  );
  const pageTitle = activeItem ? activeItem.label : 'Candidate Portal';

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      const q = searchValue.trim().toLowerCase();
      const match = allItems.find((item) => item.label.toLowerCase().includes(q));
      if (match) {
        navigate(match.path);
        setSearchValue('');
      }
    }
  };

  return (
    <div className="min-h-screen bg-lavender-100 flex text-navy antialiased">
      {/* Desktop Collapsible Dark Navy Sidebar */}
      <aside
        className={`
          hidden md:flex flex-col justify-between sticky top-0 h-screen
          bg-gradient-dark text-white border-r border-navy-700/80
          transition-all duration-300 ease-in-out z-30 shrink-0
          ${isCollapsed ? 'w-20' : 'w-64'}
        `}
      >
        <div className="flex flex-col min-h-0 flex-1">
          {/* Sidebar Brand Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
            <Link to="/" className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center text-white shrink-0 shadow-primary-glow-sm">
                <BrainCircuit className="w-5 h-5" />
              </div>
              {!isCollapsed && (
                <div className="truncate leading-tight">
                  <span className="font-extrabold text-base tracking-tight text-white block">
                    SmartPrep<span className="text-accent-300">.ai</span>
                  </span>
                  <span className="text-[10px] text-navy-300 tracking-wide block">
                    Candidate Portal
                  </span>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              className="p-1.5 text-navy-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-none"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Navigation Groups */}
          <nav className="p-3 space-y-5 overflow-y-auto flex-1">
            {navigationGroups.map((group) => (
              <div key={group.label} className="space-y-1">
                {!isCollapsed && (
                  <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-navy-300/80">
                    {group.label}
                  </p>
                )}

                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    location.pathname === item.path ||
                    (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

                  const linkNode = (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={scrollToTop}
                      className={`
                        relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold
                        transition-all duration-150 group
                        ${
                          isActive
                            ? 'bg-gradient-brand text-white shadow-primary-glow-sm'
                            : 'text-navy-200 hover:text-white hover:bg-white/10'
                        }
                        ${isCollapsed ? 'justify-center px-2' : ''}
                      `}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isActive ? 'text-white' : 'text-navy-300 group-hover:text-accent-300'
                        }`}
                      />

                      {!isCollapsed && (
                        <span className="truncate flex-1 text-left">{item.label}</span>
                      )}

                      {!isCollapsed && item.badge && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                            isActive
                              ? 'bg-white/25 text-white'
                              : 'bg-accent-500/20 text-accent-300'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );

                  return isCollapsed ? (
                    <Tooltip key={item.path} content={item.label} position="right">
                      {linkNode}
                    </Tooltip>
                  ) : (
                    linkNode
                  );
                })}
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom Utility Links */}
        <div className="p-3 border-t border-white/10 space-y-1 shrink-0">
          <Link
            to="/design-system"
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-navy-300
              hover:text-white hover:bg-white/10 transition-colors
              ${isCollapsed ? 'justify-center px-2' : ''}
            `}
          >
            <Palette className="w-4 h-4 shrink-0 text-accent-300" />
            {!isCollapsed && <span className="truncate">Design System</span>}
          </Link>

          <Link
            to="/"
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-navy-300
              hover:text-white hover:bg-white/10 transition-colors
              ${isCollapsed ? 'justify-center px-2' : ''}
            `}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span className="truncate">Back to Home</span>}
          </Link>
        </div>
      </aside>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm"
              onClick={() => setMobileSidebarOpen(false)}
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-72 max-w-[82vw] bg-gradient-dark text-white flex flex-col justify-between p-4 z-10 shadow-modal"
            >
              <div className="overflow-y-auto flex-1">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                  <Link
                    to="/"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-white">
                      <BrainCircuit className="w-4 h-4" />
                    </div>
                    <span className="font-extrabold text-white text-base">
                      SmartPrep<span className="text-accent-300">.ai</span>
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(false)}
                    className="p-1.5 text-navy-300 hover:text-white rounded-lg"
                    aria-label="Close navigation menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-4">
                  {navigationGroups.map((group) => (
                    <div key={group.label} className="space-y-1">
                      <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-navy-300/80">
                        {group.label}
                      </p>
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                          location.pathname === item.path ||
                          (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

                        return (
                          <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                              setMobileSidebarOpen(false);
                              scrollToTop();
                            }}
                            className={`
                              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold
                              ${
                                isActive
                                  ? 'bg-gradient-brand text-white shadow-primary-glow-sm'
                                  : 'text-navy-200 hover:text-white hover:bg-white/10'
                              }
                            `}
                          >
                            <Icon className="w-4 h-4 shrink-0" />
                            <span>{item.label}</span>
                          </NavLink>
                        );
                      })}
                    </div>
                  ))}
                </nav>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 space-y-1">
                <Link
                  to="/design-system"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs text-navy-300 hover:text-white rounded-xl hover:bg-white/10"
                >
                  <Palette className="w-4 h-4 text-accent-300" />
                  <span>Design System</span>
                </Link>
                <Link
                  to="/"
                  onClick={() => setMobileSidebarOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 text-xs text-navy-300 hover:text-white rounded-xl hover:bg-white/10"
                >
                  <Home className="w-4 h-4" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-20 glass-card border-b border-grey-200/80 h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-2 text-navy hover:bg-lavender-200 rounded-xl transition-colors focus:outline-none"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-sm truncate">
              <Link
                to="/dashboard"
                className="hidden sm:inline text-grey-400 hover:text-primary-600 transition-colors"
              >
                App
              </Link>
              <span className="hidden sm:inline text-grey-300">/</span>
              <span className="font-bold text-navy truncate">{pageTitle}</span>
            </div>
          </div>

          <div className="hidden sm:block flex-1 max-w-sm lg:max-w-md">
            <SearchInput
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onClear={() => setSearchValue('')}
              onKeyDown={handleSearchKeyDown}
              placeholder="Jump to module (e.g. Resume, Quiz)..."
            />
          </div>

          <div className="flex items-center gap-2.5">
            <Dropdown
              trigger={() => (
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative p-2.5 rounded-xl text-grey-500 hover:text-primary-600 hover:bg-primary-50/70 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500/30"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent-500 ring-2 ring-white" />
                  )}
                </button>
              )}
              items={[
                {
                  label: 'Welcome to SmartPrep.ai workspace',
                  badge: 'New',
                  onClick: () => setUnreadNotifications(0),
                },
                { divider: true },
                {
                  label: 'Mark all as read',
                  onClick: () => setUnreadNotifications(0),
                },
              ]}
              align="right"
            />

            <Dropdown
              trigger={() => (
                <button
                  type="button"
                  className="flex items-center gap-2.5 p-1 sm:pr-3 rounded-xl bg-white border border-grey-200 hover:border-primary-300 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500/30 shadow-soft-xs"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-brand text-white font-bold text-xs flex items-center justify-center shadow-soft-xs">
                    DP
                  </div>
                  <div className="text-left hidden lg:block">
                    <span className="text-xs font-bold text-navy block leading-none">
                      Dhruv Patil
                    </span>
                    <span className="text-[10px] text-grey-500 block mt-0.5">
                      Candidate
                    </span>
                  </div>
                </button>
              )}
              items={[
                { label: 'Profile & Settings', icon: User, onClick: () => navigate('/settings') },
                { label: 'Design System', icon: Palette, onClick: () => navigate('/design-system') },
                { divider: true },
                { label: 'Back to Home', icon: LogOut, onClick: () => navigate('/') },
              ]}
              align="right"
            />
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
