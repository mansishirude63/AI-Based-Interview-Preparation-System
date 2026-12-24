import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Mail, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './Navbar.jsx';

export const Footer = () => {
  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'About', href: '/#about' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Design System', to: '/design-system' },
  ];

  const featureLinks = [
    { label: 'AI Mock Interviews', to: '/mock-interview' },
    { label: 'Resume Builder & ATS', to: '/resume' },
    { label: 'Technical Quizzes', to: '/quiz' },
    { label: 'Practice Zone', to: '/practice' },
    { label: 'Performance Analytics', to: '/performance' },
  ];

  return (
    <footer className="bg-white border-t border-grey-200/80 text-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-grey-100">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo showSubtext />
            </Link>

            <p className="text-sm text-grey-500 max-w-xs leading-relaxed">
              Modern AI-based interview preparation platform built to help candidates
              practice smarter and improve with structured feedback.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lavender-100 border border-grey-200/80 text-xs font-medium text-grey-600">
              <ShieldCheck className="w-3.5 h-3.5 text-success-500" />
              <span>Focused on practical interview readiness</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-grey-500">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link
                      to={link.to}
                      className="hover:text-primary-600 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="hover:text-primary-600 transition-colors"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              Features
            </h4>
            <ul className="space-y-2.5 text-sm text-grey-500">
              {featureLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="hover:text-primary-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              Contact
            </h4>
            <div className="space-y-2.5 text-sm text-grey-500">
              <a
                href="https://github.com/dhruvpatil838/AI-Based-Interview-Preparation-System"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary-600 transition-colors group"
              >
                <Github className="w-4 h-4 text-grey-400 group-hover:text-primary-600" />
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-grey-400" />
                <span>support@smartprep.ai</span>
              </div>
              <p className="text-xs text-grey-400 pt-1 leading-relaxed">
                Computer Engineering Capstone Project · SmartPrep.ai
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-grey-500">
          <p>© {new Date().getFullYear()} SmartPrep.ai. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/dashboard" className="hover:text-primary-600 font-medium transition-colors">
              Candidate Portal
            </Link>
            <Link to="/settings" className="hover:text-primary-600 font-medium transition-colors">
              Preferences
            </Link>
            <Link to="/design-system" className="hover:text-primary-600 font-medium transition-colors">
              Design System
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
