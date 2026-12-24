import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Brain,
  FileText,
  Code2,
  MessageSquare,
  BarChart3,
  BookOpen,
  Compass,
  Zap,
  Target,
  Clock,
  TrendingUp,
  UserPlus,
  SlidersHorizontal,
  Bot,
  Award,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Mic,
  ChevronRight,
} from 'lucide-react';

import {
  PrimaryButton,
  SecondaryButton,
  Badge,
  ProgressBar,
  SectionHeading,
} from '../../components/ui';

import { Navbar } from '../../components/layout/Navbar.jsx';
import { Footer } from '../../components/layout/Footer.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function LandingPage() {
  const highlights = [
    {
      title: 'AI-Powered Preparation',
      subtitle: 'Adaptive interview workflows',
      tag: 'Smart Engine',
      icon: Sparkles,
      iconBg: 'bg-primary-50 text-primary-600 border-primary-200/70',
      accentBar: 'from-primary-500 to-secondary-500',
    },
    {
      title: 'Interview Practice',
      subtitle: 'Text, voice & video modules',
      tag: 'Multi-Modal',
      icon: Mic,
      iconBg: 'bg-secondary-50 text-secondary-600 border-secondary-200/70',
      accentBar: 'from-secondary-500 to-accent-500',
    },
    {
      title: 'Instant Feedback',
      subtitle: 'Rubric-based response review',
      tag: 'Actionable',
      icon: Zap,
      iconBg: 'bg-accent-50 text-accent-600 border-accent-200/70',
      accentBar: 'from-accent-500 to-primary-400',
    },
    {
      title: 'Skill Improvement',
      subtitle: 'Structured growth tracking',
      tag: 'Goal-Driven',
      icon: TrendingUp,
      iconBg: 'bg-success-50 text-success-600 border-success-200/70',
      accentBar: 'from-success-500 to-accent-500',
    },
  ];

  const features = [
    {
      title: 'AI Mock Interview',
      description: 'Interactive text, voice, and video practice sessions tailored to your role.',
      icon: Brain,
      to: '/mock-interview',
      badge: 'Core',
      surface: 'from-[#F4F0FF] via-white to-[#ECE7FF]',
      border: 'border-violet-200/80 hover:border-violet-400/70',
      bar: 'from-violet-600 via-primary-500 to-fuchsia-500',
      iconBg: 'from-violet-600 to-primary-500 shadow-[0_8px_20px_-6px_rgba(108,76,228,0.55)]',
      badgeCls: 'bg-violet-100 text-violet-700 border-violet-200/80',
      orb: 'bg-violet-300/35',
      linkCls: 'text-violet-700',
      pillBg: 'group-hover:bg-violet-600 group-hover:text-white',
    },
    {
      title: 'Resume Analysis',
      description: 'Build clean resumes and check keyword alignment against job descriptions.',
      icon: FileText,
      to: '/resume',
      badge: 'ATS',
      surface: 'from-[#EDF4FF] via-white to-[#E6F1FF]',
      border: 'border-blue-200/80 hover:border-blue-400/70',
      bar: 'from-blue-600 via-secondary-500 to-cyan-400',
      iconBg: 'from-blue-600 to-secondary-500 shadow-[0_8px_20px_-6px_rgba(67,133,245,0.55)]',
      badgeCls: 'bg-blue-100 text-blue-700 border-blue-200/80',
      orb: 'bg-blue-300/35',
      linkCls: 'text-blue-700',
      pillBg: 'group-hover:bg-blue-600 group-hover:text-white',
    },
    {
      title: 'Technical Prep',
      description: 'Timed quizzes and conceptual tests covering core engineering skills.',
      icon: Code2,
      to: '/quiz',
      badge: 'Quizzes',
      surface: 'from-[#E9FCFE] via-white to-[#E2F8FB]',
      border: 'border-cyan-200/80 hover:border-cyan-400/70',
      bar: 'from-cyan-500 via-accent-500 to-teal-400',
      iconBg: 'from-cyan-500 to-teal-500 shadow-[0_8px_20px_-6px_rgba(32,196,216,0.5)]',
      badgeCls: 'bg-cyan-100 text-cyan-800 border-cyan-200/80',
      orb: 'bg-cyan-300/35',
      linkCls: 'text-cyan-700',
      pillBg: 'group-hover:bg-cyan-600 group-hover:text-white',
    },
    {
      title: 'HR & Behavioral Drills',
      description: 'Practice STAR answers, rapid recall prompts, and communication clarity.',
      icon: MessageSquare,
      to: '/practice',
      badge: 'STAR',
      surface: 'from-[#FFF1F7] via-white to-[#FCE8F3]',
      border: 'border-pink-200/80 hover:border-pink-400/70',
      bar: 'from-pink-500 via-fuchsia-500 to-violet-500',
      iconBg: 'from-pink-500 to-fuchsia-600 shadow-[0_8px_20px_-6px_rgba(236,72,153,0.48)]',
      badgeCls: 'bg-pink-100 text-pink-700 border-pink-200/80',
      orb: 'bg-pink-300/35',
      linkCls: 'text-pink-700',
      pillBg: 'group-hover:bg-pink-600 group-hover:text-white',
    },
    {
      title: 'Learning Hub',
      description: 'Structured guides across DSA, system design, and modern web frameworks.',
      icon: BookOpen,
      to: '/learning',
      badge: 'Guides',
      surface: 'from-[#EEF2FF] via-white to-[#E6ECFF]',
      border: 'border-indigo-200/80 hover:border-indigo-400/70',
      bar: 'from-indigo-600 via-primary-500 to-blue-500',
      iconBg: 'from-indigo-600 to-blue-500 shadow-[0_8px_20px_-6px_rgba(79,70,229,0.5)]',
      badgeCls: 'bg-indigo-100 text-indigo-700 border-indigo-200/80',
      orb: 'bg-indigo-300/35',
      linkCls: 'text-indigo-700',
      pillBg: 'group-hover:bg-indigo-600 group-hover:text-white',
    },
    {
      title: 'Performance Analysis',
      description: 'Track progress trends, strengths, and focus areas across your sessions.',
      icon: BarChart3,
      to: '/performance',
      badge: 'Insights',
      surface: 'from-[#ECFDF5] via-white to-[#E6FBF3]',
      border: 'border-teal-200/80 hover:border-teal-400/70',
      bar: 'from-teal-500 via-emerald-500 to-cyan-500',
      iconBg: 'from-teal-500 to-emerald-500 shadow-[0_8px_20px_-6px_rgba(20,184,166,0.5)]',
      badgeCls: 'bg-teal-100 text-teal-800 border-teal-200/80',
      orb: 'bg-teal-300/35',
      linkCls: 'text-teal-700',
      pillBg: 'group-hover:bg-teal-600 group-hover:text-white',
    },
    {
      title: 'Personalized Feedback',
      description: 'Refine rough answers and get role-focused guidance from the AI Career Coach.',
      icon: Sparkles,
      to: '/career-coach',
      badge: 'Coach',
      surface: 'from-[#FAF0FF] via-white to-[#F3E6FF]',
      border: 'border-purple-200/80 hover:border-purple-400/70',
      bar: 'from-purple-600 via-pink-500 to-blue-500',
      iconBg: 'from-purple-600 to-pink-500 shadow-[0_8px_20px_-6px_rgba(147,51,234,0.5)]',
      badgeCls: 'bg-purple-100 text-purple-700 border-purple-200/80',
      orb: 'bg-purple-300/35',
      linkCls: 'text-purple-700',
      pillBg: 'group-hover:bg-purple-600 group-hover:text-white',
    },
    {
      title: 'Job Role Preparation',
      description: 'Follow focused preparation checklists for Frontend, Backend, and Full-Stack.',
      icon: Compass,
      to: '/jobs',
      badge: 'Roadmaps',
      surface: 'from-[#F0F7FF] via-white to-[#EAFBF9]',
      border: 'border-sky-200/80 hover:border-sky-400/70',
      bar: 'from-sky-500 via-cyan-500 to-indigo-500',
      iconBg: 'from-sky-500 to-indigo-500 shadow-[0_8px_20px_-6px_rgba(14,165,233,0.48)]',
      badgeCls: 'bg-sky-100 text-sky-800 border-sky-200/80',
      orb: 'bg-sky-300/35',
      linkCls: 'text-sky-700',
      pillBg: 'group-hover:bg-sky-600 group-hover:text-white',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Create Your Profile',
      description: 'Set your target role, experience level, and preparation goals.',
      icon: UserPlus,
      circleClass: 'bg-primary-500 text-white shadow-primary-glow-sm',
    },
    {
      num: '02',
      title: 'Choose Your Interview',
      description: 'Pick technical quizzes, HR practice, or a mock interview mode.',
      icon: SlidersHorizontal,
      circleClass: 'bg-secondary-500 text-white shadow-soft-md',
    },
    {
      num: '03',
      title: 'Practice With AI',
      description: 'Answer role-specific questions in a focused, distraction-free workspace.',
      icon: Bot,
      circleClass: 'bg-accent-500 text-white shadow-cyan-glow',
    },
    {
      num: '04',
      title: 'Get Feedback & Improve',
      description: 'Review clear rubrics and focus on areas that boost your confidence.',
      icon: Award,
      circleClass: 'bg-success-500 text-white shadow-soft-md',
    },
  ];

  const benefits = [
    {
      title: 'All-in-One Workspace',
      description: 'Mock interviews, quizzes, resume tools, and study tracks in one clean platform.',
      icon: Layers,
      iconClass: 'bg-primary-50 text-primary-600',
    },
    {
      title: 'Clear, Visual Feedback',
      description: 'Easy-to-read rubrics and progress views instead of overwhelming walls of text.',
      icon: Target,
      iconClass: 'bg-secondary-50 text-secondary-600',
    },
    {
      title: 'Practice Anytime',
      description: 'Run quick 5-minute drills or full prep sessions at your own schedule.',
      icon: Clock,
      iconClass: 'bg-accent-50 text-accent-600',
    },
    {
      title: 'Built for Growth',
      description: 'Ethical, education-first design focused on building real interview readiness.',
      icon: ShieldCheck,
      iconClass: 'bg-success-50 text-success-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-main text-navy selection:bg-primary-100 selection:text-primary-800 overflow-x-clip">
      <Navbar />

      <main>
        {/* A. HERO SECTION */}
        <section className="relative overflow-hidden bg-lavender-100 hero-grid-pattern pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
          {/* Soft ambient gradient orbs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-300/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-12 -right-24 w-[28rem] h-[28rem] bg-accent-300/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-secondary-300/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0}
                  variants={fadeUp}
                  className="inline-flex items-center gap-2"
                >
                  <Badge variant="primary" size="md" dot icon={Sparkles}>
                    AI-Powered Interview Platform
                  </Badge>
                </motion.div>

                <motion.h1
                  initial="hidden"
                  animate="visible"
                  custom={0.08}
                  variants={fadeUp}
                  className="text-4xl sm:text-5xl xl:text-[3.5rem] font-extrabold tracking-tight text-navy leading-[1.12]"
                >
                  Your Dream Job Starts With{' '}
                  <span className="text-gradient-primary">Smart Preparation.</span>
                </motion.h1>

                <motion.p
                  initial="hidden"
                  animate="visible"
                  custom={0.16}
                  variants={fadeUp}
                  className="text-base sm:text-lg text-grey-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
                >
                  Practice mock interviews, sharpen technical answers, and optimize your
                  resume inside one modern AI workspace built for confidence.
                </motion.p>

                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0.24}
                  variants={fadeUp}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2"
                >
                  <Link to="/dashboard" className="w-full sm:w-auto">
                    <PrimaryButton
                      size="lg"
                      icon={Sparkles}
                      className="w-full sm:w-auto"
                    >
                      Start Practicing
                    </PrimaryButton>
                  </Link>
                  <a href="#features" className="w-full sm:w-auto">
                    <SecondaryButton
                      size="lg"
                      icon={ArrowRight}
                      iconPosition="right"
                      className="w-full sm:w-auto"
                    >
                      Explore Features
                    </SecondaryButton>
                  </a>
                </motion.div>

                {/* Quick Trust Chips */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  custom={0.32}
                  variants={fadeUp}
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 pt-3 text-xs font-medium text-grey-500"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-success-500" />
                    Technical & HR Tracks
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-success-500" />
                    Resume ATS Workspace
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-success-500" />
                    Structured Rubrics
                  </span>
                </motion.div>
              </div>

              {/* Right AI Interview Studio Preview Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 relative flex items-center justify-center py-4 lg:py-6"
              >
                <div className="relative w-full max-w-[540px] group/studio">
                  {/* Ambient multi-hue gradient aura */}
                  <div className="absolute -inset-3 bg-gradient-to-tr from-primary-500/20 via-secondary-500/15 to-accent-500/25 rounded-[2.25rem] blur-2xl opacity-80 group-hover/studio:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  {/* Gradient hairline outer border frame */}
                  <div className="relative rounded-[1.85rem] p-[1px] bg-gradient-to-br from-primary-200/90 via-white/95 to-accent-200/90 shadow-[0_24px_60px_-14px_rgba(108,76,228,0.22),0_10px_28px_-10px_rgba(32,33,58,0.10)]">
                    {/* Glassmorphic Main Studio Shell */}
                    <div className="relative overflow-hidden rounded-[calc(1.85rem-1px)] bg-white/90 backdrop-blur-xl p-4 sm:p-5 space-y-4">
                      {/* Soft top-right corner shimmer inside card */}
                      <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-primary-100/70 to-accent-100/60 blur-2xl pointer-events-none" />

                      {/* 1. Studio Window Header */}
                      <div className="relative z-10 flex items-center justify-between gap-3 pb-3.5 border-b border-grey-200/70">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="w-2.5 h-2.5 rounded-full bg-primary-400/90" />
                            <span className="w-2.5 h-2.5 rounded-full bg-secondary-400/90" />
                            <span className="w-2.5 h-2.5 rounded-full bg-accent-400/90" />
                          </div>
                          <span className="h-3.5 w-px bg-grey-200 hidden sm:block" />
                          <span className="text-xs sm:text-[13px] font-bold text-navy tracking-tight truncate">
                            AI Interview Studio
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-lavender-100 border border-grey-200/80 text-[11px] font-semibold text-grey-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                            Preview
                          </span>
                        </div>
                      </div>

                      {/* 2. Dark AI Interviewer Stage */}
                      <div className="relative z-10 rounded-2xl bg-gradient-to-br from-[#16172B] via-[#1C1E38] to-[#20213A] p-4 sm:p-5 text-white overflow-hidden border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                        {/* Subtle radial mesh glows inside stage */}
                        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-primary-500/25 blur-3xl pointer-events-none" />
                        <div className="absolute -bottom-14 -left-10 w-36 h-36 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />
                        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:18px_18px] opacity-40 pointer-events-none" />

                        {/* Interviewer Profile + Question Prompt */}
                        <div className="relative z-10 flex items-start gap-3.5 sm:gap-4">
                          <div className="relative shrink-0 mt-0.5">
                            {/* Subtle animated ring */}
                            <motion.div
                              animate={{ scale: [1, 1.14, 1], opacity: [0.45, 0.12, 0.45] }}
                              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                              className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary-400 to-accent-400 blur-sm pointer-events-none"
                            />
                            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-primary-glow">
                              <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                            </div>
                            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-success-500 border-2 border-[#1C1E38] shadow-sm" />
                          </div>

                          <div className="flex-1 min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-accent-300">
                                SmartPrep AI Interviewer
                              </p>
                            </div>
                            <p className="text-sm sm:text-[15px] font-medium text-white/95 leading-snug">
                              &ldquo;Walk me through a project challenge and how you solved it.&rdquo;
                            </p>
                          </div>
                        </div>

                        {/* Divider */}
                        <div className="relative z-10 my-4 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                        {/* Realistic Animated Voice Waveform Console */}
                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-white/[0.06] border border-white/10 backdrop-blur-md px-3.5 py-2.5">
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <span className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500/35 via-secondary-500/35 to-accent-500/35 border border-white/15 flex items-center justify-center shrink-0">
                              <Mic className="w-4 h-4 text-accent-300" />
                            </span>

                            {/* Animated Equalizer Bars */}
                            <div
                              aria-hidden="true"
                              className="flex items-center gap-[3px] h-6 flex-1 max-w-[220px]"
                            >
                              {[
                                0.35, 0.72, 0.5, 0.92, 0.64, 1, 0.44, 0.82, 0.56, 0.95,
                                0.4, 0.78, 0.62, 0.9, 0.48, 0.74, 0.38, 0.68, 0.52, 0.3,
                              ].map((base, idx) => (
                                <motion.span
                                  key={idx}
                                  animate={{
                                    scaleY: [
                                      Math.max(0.22, base * 0.45),
                                      base,
                                      Math.max(0.28, base * 0.6),
                                      Math.min(1, base * 0.92),
                                      Math.max(0.22, base * 0.45),
                                    ],
                                  }}
                                  transition={{
                                    duration: 1.5 + (idx % 5) * 0.22,
                                    delay: idx * 0.06,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }}
                                  className="w-[3px] h-full origin-center rounded-full bg-gradient-to-t from-primary-400 via-secondary-400 to-accent-300"
                                />
                              ))}
                            </div>
                          </div>

                          {/* Voice Ready Status Pill */}
                          <span className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-500/15 border border-success-500/30 text-[11px] font-semibold text-success-200 whitespace-nowrap">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success-500 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-success-500" />
                            </span>
                            Voice Ready
                          </span>
                        </div>
                      </div>

                      {/* 3. Integrated Live Insights Grid (Score + AI Feedback) */}
                      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Interview Score / Rubric Rating */}
                        <div className="group/tile flex items-center gap-3 p-3.5 rounded-2xl bg-lavender-50/90 border border-grey-200/80 shadow-soft-xs hover:bg-white hover:border-success-200 hover:shadow-soft-md hover:-translate-y-0.5 transition-all duration-200">
                          <div className="w-10 h-10 rounded-xl bg-success-50 border border-success-200/70 text-success-600 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/tile:scale-105">
                            <Award className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-grey-400 block">
                              Interview Score
                            </span>
                            <span className="text-sm font-extrabold text-navy block truncate">
                              Rubric Rating
                            </span>
                          </div>
                        </div>

                        {/* AI Feedback */}
                        <div className="group/tile flex items-center gap-3 p-3.5 rounded-2xl bg-lavender-50/90 border border-grey-200/80 shadow-soft-xs hover:bg-white hover:border-primary-200 hover:shadow-soft-md hover:-translate-y-0.5 transition-all duration-200">
                          <div className="w-10 h-10 rounded-xl bg-gradient-brand text-white flex items-center justify-center shrink-0 shadow-primary-glow-sm transition-transform duration-200 group-hover/tile:scale-105">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-primary-600 block">
                              AI Feedback
                            </span>
                            <span className="text-xs sm:text-[13px] font-bold text-navy block truncate">
                              Clear STAR structure
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 4. Practice Progress Bar Panel */}
                      <div className="relative z-10 p-3.5 rounded-2xl bg-white border border-grey-200/80 shadow-soft-xs hover:border-primary-200 transition-colors duration-200">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-bold text-navy inline-flex items-center gap-1.5">
                            <span className="w-5 h-5 rounded-md bg-accent-50 text-accent-600 flex items-center justify-center">
                              <TrendingUp className="w-3.5 h-3.5" />
                            </span>
                            Practice Progress
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-50 text-primary-600">
                            Preview
                          </span>
                        </div>
                        <ProgressBar value={72} showValue={false} size="sm" variant="primary" />
                      </div>

                      {/* 5. Practice Mode Selector Strip */}
                      <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-2.5">
                        <div className="group/mode flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-primary-50/75 border border-primary-200/75 hover:bg-primary-50 hover:border-primary-300 hover:-translate-y-0.5 hover:shadow-soft-xs transition-all duration-200 cursor-default">
                          <Code2 className="w-4 h-4 text-primary-600 mb-1 transition-transform duration-200 group-hover/mode:scale-110" />
                          <span className="text-[11px] font-semibold text-navy">Technical</span>
                        </div>
                        <div className="group/mode flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-secondary-50/75 border border-secondary-200/75 hover:bg-secondary-50 hover:border-secondary-300 hover:-translate-y-0.5 hover:shadow-soft-xs transition-all duration-200 cursor-default">
                          <MessageSquare className="w-4 h-4 text-secondary-600 mb-1 transition-transform duration-200 group-hover/mode:scale-110" />
                          <span className="text-[11px] font-semibold text-navy">Behavioral</span>
                        </div>
                        <div className="group/mode flex flex-col items-center justify-center py-2.5 px-2 rounded-xl bg-accent-50/75 border border-accent-200/75 hover:bg-accent-50 hover:border-accent-300 hover:-translate-y-0.5 hover:shadow-soft-xs transition-all duration-200 cursor-default">
                          <FileText className="w-4 h-4 text-accent-600 mb-1 transition-transform duration-200 group-hover/mode:scale-110" />
                          <span className="text-[11px] font-semibold text-navy">Resume</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* B. HIGHLIGHTS / STATISTICS STRIP (No invented numbers) */}
        <section className="relative z-10 -mt-8 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  custom={idx * 0.06}
                  variants={fadeUp}
                  className="group relative overflow-hidden bg-white rounded-2xl border border-grey-200/90 p-5 shadow-soft-md hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200"
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accentBar} opacity-80`}
                  />
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${item.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-lavender-100 text-grey-600">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-navy mt-4 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-grey-500 mt-1">{item.subtitle}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* C. FEATURES SECTION */}
        <section
          id="features"
          className="relative py-20 sm:py-24 overflow-hidden scroll-mt-20"
        >
          {/* Subtle ambient tint behind feature cards */}
          <div className="absolute top-12 -left-28 w-80 h-80 rounded-full bg-primary-200/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-8 -right-28 w-80 h-80 rounded-full bg-accent-200/25 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="Platform Features"
              title="Everything You Need to Prepare Smart"
              description="Focused modules designed to guide you from daily practice to interview readiness."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }}
                    custom={idx * 0.04}
                    variants={fadeUp}
                    className="h-full"
                  >
                    <Link
                      to={feature.to}
                      className={`group relative h-full overflow-hidden flex flex-col justify-between rounded-3xl bg-gradient-to-br ${feature.surface} border ${feature.border} shadow-[0_10px_28px_-14px_rgba(32,33,58,0.16)] hover:shadow-[0_22px_40px_-14px_rgba(108,76,228,0.22)] hover:-translate-y-1.5 transition-all duration-300`}
                    >
                      {/* Top gradient bar */}
                      <div className={`h-1.5 w-full bg-gradient-to-r ${feature.bar}`} />

                      {/* Soft decorative corner orb */}
                      <div
                        className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-55 group-hover:opacity-90 group-hover:scale-110 transition-all duration-300 pointer-events-none ${feature.orb}`}
                      />
                      {/* Subtle dotted pattern accent */}
                      <div
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 w-16 h-16 bg-[radial-gradient(rgba(32,33,58,0.08)_1.2px,transparent_1.2px)] [background-size:8px_8px] opacity-60 pointer-events-none"
                      />

                      <div className="relative z-10 p-5 sm:p-6 flex flex-col flex-1 justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-5">
                            <div
                              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.iconBg} text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                            >
                              <Icon className="w-6 h-6" />
                            </div>
                            <span
                              className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${feature.badgeCls}`}
                            >
                              {feature.badge}
                            </span>
                          </div>

                          <h3 className="text-[17px] font-extrabold text-navy tracking-tight leading-snug">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-grey-600 mt-2 leading-relaxed">
                            {feature.description}
                          </p>
                        </div>

                        <div className="mt-6 pt-3.5 border-t border-navy/5 flex items-center justify-between gap-2">
                          <span className={`text-xs font-bold ${feature.linkCls}`}>
                            Open Module
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full bg-white/90 border border-grey-200/80 flex items-center justify-center text-navy shadow-soft-xs transition-all duration-200 ${feature.pillBg}`}
                          >
                            <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* D. HOW IT WORKS (4-Step Horizontal Timeline) */}
        <section
          id="how-it-works"
          className="py-20 sm:py-24 bg-white border-y border-grey-200/70 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="How It Works"
              title="Four Simple Steps to Interview Confidence"
              description="A straightforward workflow that turns scattered prep into clear progress."
            />

            <div className="relative">
              {/* Connecting line on desktop */}
              <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary-300 via-secondary-300 to-success-200" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 relative z-10">
                {steps.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.num}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: '-40px' }}
                      custom={idx * 0.08}
                      variants={fadeUp}
                      className="flex flex-col items-center text-center group"
                    >
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 ${step.circleClass}`}
                      >
                        <Icon className="w-7 h-7" />
                      </div>

                      <div className="bg-lavender-100 rounded-2xl border border-grey-200/80 p-5 w-full flex-1 hover:bg-white hover:shadow-soft-md hover:border-primary-200 transition-all duration-200">
                        <span className="text-[11px] font-bold tracking-widest uppercase text-primary-600 font-mono">
                          Step {step.num}
                        </span>
                        <h3 className="text-base font-bold text-navy mt-1.5">
                          {step.title}
                        </h3>
                        <p className="text-sm text-grey-500 mt-1.5 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* E. ABOUT SMARTPREP.AI (#about) — Modern Startup Split Layout */}
        <section
          id="about"
          className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-br from-[#F4F1FE] via-[#F8FAFF] to-[#ECFCFE] border-y border-primary-100/70 scroll-mt-20"
        >
          {/* Decorative ambient gradients */}
          <div className="absolute -top-24 left-1/4 w-96 h-96 rounded-full bg-primary-300/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 right-1/5 w-[26rem] h-[26rem] rounded-full bg-accent-300/25 blur-3xl pointer-events-none" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(rgba(108,76,228,0.06)_1px,transparent_1px)] [background-size:28px_28px] opacity-60 pointer-events-none"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column: Startup Narrative & Editorial Benefit Rows */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                custom={0}
                variants={fadeUp}
                className="lg:col-span-6 space-y-7"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-primary-200/80 shadow-soft-xs text-xs font-bold text-primary-700">
                    <Sparkles className="w-3.5 h-3.5 text-primary-500" />
                    <span>About SmartPrep.ai</span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-navy tracking-tight leading-[1.15]">
                    Built to Turn Preparation Into{' '}
                    <span className="text-gradient-primary">Interview Confidence.</span>
                  </h2>

                  <p className="text-base text-grey-600 leading-relaxed max-w-xl">
                    SmartPrep.ai is an AI-based interview preparation platform designed for students
                    and aspiring engineers who want structured practice instead of scattered notes.
                    From technical quizzes to mock interviews and resume checks, every workflow is
                    built to make improvement simple, clear, and measurable.
                  </p>
                </div>

                {/* Editorial Benefit Rows (Distinct from Features card grid) */}
                <div className="divide-y divide-primary-200/50 border-y border-primary-200/50">
                  {benefits.map((benefit, idx) => {
                    const Icon = benefit.icon;
                    const rowGradients = [
                      'from-violet-600 to-primary-500',
                      'from-blue-600 to-secondary-500',
                      'from-cyan-500 to-teal-500',
                      'from-emerald-500 to-success-500',
                    ];
                    return (
                      <motion.div
                        key={benefit.title}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-40px' }}
                        custom={0.08 + idx * 0.06}
                        variants={fadeUp}
                        className="group flex items-start gap-4 py-4"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rowGradients[idx % rowGradients.length]} text-white flex items-center justify-center shrink-0 shadow-soft-sm transition-transform duration-200 group-hover:scale-110`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-bold text-navy">
                            {benefit.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-grey-600 mt-0.5 leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Qualitative Platform Highlights (No invented numbers) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-primary-200/70 shadow-soft-xs text-xs font-bold text-navy">
                    <span className="w-2 h-2 rounded-full bg-violet-500" />
                    Multi-Modal Practice
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-blue-200/70 shadow-soft-xs text-xs font-bold text-navy">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    Structured Rubrics
                  </span>
                  <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-cyan-200/70 shadow-soft-xs text-xs font-bold text-navy">
                    <span className="w-2 h-2 rounded-full bg-cyan-500" />
                    Role-Focused Tracks
                  </span>
                </div>
              </motion.div>

              {/* Right Column: Startup-Style Visual AI Prep Journey Illustration */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 relative"
              >
                <div className="relative max-w-lg mx-auto">
                  {/* Outer glowing halo */}
                  <div className="absolute -inset-4 bg-gradient-to-tr from-primary-500/20 via-secondary-500/15 to-accent-400/25 rounded-[2.5rem] blur-2xl pointer-events-none" />

                  {/* Main Visual Canvas */}
                  <div className="relative rounded-[2rem] p-[1px] bg-gradient-to-br from-primary-300/80 via-white to-accent-300/80 shadow-[0_24px_60px_-16px_rgba(108,76,228,0.22)]">
                    <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-white/95 backdrop-blur-xl p-6 sm:p-8 space-y-6">
                      {/* Soft corner glow inside visual */}
                      <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-gradient-to-br from-violet-200/60 to-cyan-200/50 blur-2xl pointer-events-none" />

                      {/* Canvas Header */}
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-primary text-white flex items-center justify-center shadow-primary-glow-sm">
                            <Bot className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-primary-600">
                              How SmartPrep Helps
                            </p>
                            <h3 className="text-base font-extrabold text-navy">
                              From Learning to Offer-Ready
                            </h3>
                          </div>
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-50 border border-success-200 text-[11px] font-bold text-success-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-success-500" />
                          Guided
                        </span>
                      </div>

                      {/* Vertical Animated Journey Pipeline */}
                      <div className="relative z-10 space-y-4 pl-2">
                        {/* Vertical gradient connector line */}
                        <div
                          aria-hidden="true"
                          className="absolute left-[26px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-violet-400 via-blue-400 to-teal-400"
                        />

                        {[
                          {
                            title: 'Build Strong Foundations',
                            detail: 'Review DSA, React, APIs & system design concepts cleanly.',
                            icon: BookOpen,
                            dot: 'from-violet-600 to-primary-500',
                            chip: 'bg-violet-50 text-violet-700',
                            tag: 'Learn',
                          },
                          {
                            title: 'Practice Under Real Structure',
                            detail: 'Run timed quizzes, flashcards & STAR behavioral drills.',
                            icon: Zap,
                            dot: 'from-blue-600 to-secondary-500',
                            chip: 'bg-blue-50 text-blue-700',
                            tag: 'Practice',
                          },
                          {
                            title: 'Simulate With AI Guidance',
                            detail: 'Rehearse text, voice & video interviews at your own pace.',
                            icon: Mic,
                            dot: 'from-cyan-500 to-teal-500',
                            chip: 'bg-cyan-50 text-cyan-800',
                            tag: 'Simulate',
                          },
                          {
                            title: 'Grow With Clear Rubrics',
                            detail: 'Spot focus areas and refine answers & resume alignment.',
                            icon: Award,
                            dot: 'from-teal-500 to-emerald-500',
                            chip: 'bg-emerald-50 text-emerald-700',
                            tag: 'Improve',
                          },
                        ].map((stage, sIdx) => {
                          const StageIcon = stage.icon;
                          return (
                            <motion.div
                              key={stage.title}
                              initial={{ opacity: 0, y: 12 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: '-30px' }}
                              transition={{ duration: 0.35, delay: 0.1 + sIdx * 0.08 }}
                              className="relative flex items-start gap-4 group"
                            >
                              <div
                                className={`relative z-10 w-10 h-10 rounded-xl bg-gradient-to-br ${stage.dot} text-white flex items-center justify-center shrink-0 shadow-soft-sm group-hover:scale-110 transition-transform duration-200`}
                              >
                                <StageIcon className="w-[18px] h-[18px]" />
                              </div>

                              <div className="flex-1 min-w-0 rounded-2xl bg-lavender-100/80 border border-grey-200/80 px-4 py-3 group-hover:bg-white group-hover:border-primary-200 group-hover:shadow-soft-sm transition-all duration-200">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-sm font-bold text-navy">
                                    {stage.title}
                                  </span>
                                  <span
                                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${stage.chip}`}
                                  >
                                    {stage.tag}
                                  </span>
                                </div>
                                <p className="text-xs text-grey-600 mt-0.5 leading-relaxed">
                                  {stage.detail}
                                </p>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* Integrated Bottom Startup Banner */}
                      <div className="relative z-10 rounded-2xl bg-gradient-to-r from-[#16172B] via-[#20213A] to-[#2E2661] p-4 text-white flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-accent-300 shrink-0">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white">Student-First &amp; Ethical AI</p>
                            <p className="text-[11px] text-navy-200">Built for learning, clarity &amp; confidence</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/10 border border-white/15 text-accent-300 shrink-0">
                          SmartPrep.ai
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* F. CALL-TO-ACTION SECTION */}
        <section className="pb-20 sm:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={fadeUp}
            className="relative overflow-hidden bg-gradient-cta rounded-[2rem] px-6 py-14 sm:px-14 sm:py-20 text-center text-white shadow-soft-xl"
          >
            {/* Ambient decorative rings */}
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent-300/20 blur-2xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start Free in Your Workspace</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Ready to Crack Your Next Interview?
              </h2>

              <p className="text-sm sm:text-base text-white/85 max-w-lg mx-auto leading-relaxed">
                Explore the SmartPrep.ai dashboard and build a focused preparation
                routine today.
              </p>

              <div className="pt-2">
                <Link to="/dashboard">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white text-primary-700 font-bold text-base shadow-soft-lg hover:shadow-soft-xl transition-all"
                  >
                    <span>Start Your Preparation</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
