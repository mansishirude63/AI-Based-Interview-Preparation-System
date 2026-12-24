import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Brain,
  FileText,
  Code2,
  Zap,
  BookOpen,
  Compass,
  BarChart3,
  Mic,
  Video,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  Clock,
  Target,
  User,
  Settings,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  CartesianGrid,
} from 'recharts';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  Badge,
  ProgressBar,
  PrimaryButton,
  SecondaryButton,
  EmptyState,
} from '../../components/ui';

const readinessData = [
  { skill: 'Technical', score: 0 },
  { skill: 'HR / STAR', score: 0 },
  { skill: 'Clarity', score: 0 },
  { skill: 'Resume', score: 0 },
  { skill: 'DSA', score: 0 },
];

export default function DashboardPage() {
  const quickActions = [
    {
      title: 'AI Mock Interview',
      subtitle: 'Start a guided session',
      to: '/mock-interview',
      icon: Brain,
      cardBg: 'from-primary-500 to-secondary-500',
      iconBg: 'bg-white/20 text-white',
    },
    {
      title: 'Resume Analyzer',
      subtitle: 'Check ATS readiness',
      to: '/resume',
      icon: FileText,
      cardBg: 'from-secondary-500 to-accent-500',
      iconBg: 'bg-white/20 text-white',
    },
    {
      title: 'Technical Quiz',
      subtitle: 'Timed skill check',
      to: '/quiz',
      icon: Code2,
      cardBg: 'from-navy-800 to-primary-700',
      iconBg: 'bg-white/15 text-accent-300',
    },
    {
      title: 'Practice Zone',
      subtitle: 'STAR & rapid drills',
      to: '/practice',
      icon: Zap,
      cardBg: 'from-accent-600 to-success-500',
      iconBg: 'bg-white/20 text-white',
    },
  ];

  const practiceTracks = [
    {
      title: 'Text Interview',
      description: 'Answer structured technical & HR prompts at your own pace.',
      to: '/interview/text',
      icon: MessageSquare,
      iconClass: 'bg-primary-50 text-primary-600',
      badge: 'Mode 1',
      badgeVariant: 'primary',
    },
    {
      title: 'Voice Interview',
      description: 'Practice verbal delivery, pacing, and clear explanations.',
      to: '/interview/voice',
      icon: Mic,
      iconClass: 'bg-secondary-50 text-secondary-600',
      badge: 'Mode 2',
      badgeVariant: 'secondary',
    },
    {
      title: 'Video Interview',
      description: 'Prepare for real-world camera presence and live rounds.',
      to: '/interview/video',
      icon: Video,
      iconClass: 'bg-accent-50 text-accent-600',
      badge: 'Mode 3',
      badgeVariant: 'cyan',
    },
  ];

  const recommendations = [
    {
      title: 'Explore Core DSA & System Design',
      tag: 'Learning Hub',
      to: '/learning',
      icon: BookOpen,
      iconClass: 'bg-primary-50 text-primary-600',
    },
    {
      title: 'Pick a Target Role Roadmap',
      tag: 'Job Prep',
      to: '/jobs',
      icon: Compass,
      iconClass: 'bg-secondary-50 text-secondary-600',
    },
    {
      title: 'Refine Answers With Career Coach',
      tag: 'AI Coach',
      to: '/career-coach',
      icon: Sparkles,
      iconClass: 'bg-accent-50 text-accent-600',
    },
    {
      title: 'Test Audio & Webcam Setup',
      tag: 'Settings',
      to: '/settings',
      icon: Settings,
      iconClass: 'bg-success-50 text-success-600',
    },
  ];

  const progressAreas = [
    { label: 'Profile & Preferences', value: 0, variant: 'primary' },
    { label: 'Technical Quizzes', value: 0, variant: 'secondary' },
    { label: 'AI Mock Interviews', value: 0, variant: 'accent' },
    { label: 'Resume ATS Check', value: 0, variant: 'success' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-7">
      {/* 1. Welcome Hero + Profile Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-8 relative overflow-hidden rounded-3xl bg-gradient-cta text-white p-6 sm:p-8 shadow-soft-lg"
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 left-1/3 w-64 h-64 rounded-full bg-accent-300/20 blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between h-full gap-6">
            <div className="space-y-2.5 max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                SmartPrep.ai Workspace
              </span>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                Welcome back, Dhruv!
              </h1>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                Choose a practice mode below to start building interview confidence and
                tracking your readiness.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/mock-interview">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary-700 text-sm font-bold shadow-soft-md hover:shadow-soft-lg hover:-translate-y-0.5 transition-all"
                >
                  <Brain className="w-4 h-4" />
                  <span>Start Mock Interview</span>
                </button>
              </Link>
              <Link to="/resume">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 text-white border border-white/30 text-sm font-semibold hover:bg-white/25 transition-all"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Resume Builder</span>
                </button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* User Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4"
        >
          <Card className="h-full flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-brand text-white font-extrabold text-lg flex items-center justify-center shadow-primary-glow-sm shrink-0">
                  DP
                </div>
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-navy truncate">
                    Dhruv Patil
                  </h2>
                  <p className="text-xs text-grey-500">Candidate · Final Year</p>
                  <Badge variant="success" size="sm" dot className="mt-1.5">
                    Ready to Practice
                  </Badge>
                </div>
              </div>

              <div className="space-y-2.5 text-xs bg-lavender-100 rounded-2xl p-3.5 border border-grey-200/70">
                <div className="flex items-center justify-between">
                  <span className="text-grey-500 inline-flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5 text-primary-500" />
                    Workspace Status
                  </span>
                  <span className="font-bold text-navy">New Session</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-grey-500 inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-success-500" />
                    Backend Sync
                  </span>
                  <span className="font-semibold text-grey-600">Preview Mode</span>
                </div>
              </div>
            </div>

            <Link to="/settings" className="mt-4 block">
              <SecondaryButton size="sm" icon={User} className="w-full">
                Manage Profile & Devices
              </SecondaryButton>
            </Link>
          </Card>
        </motion.div>
      </div>

      {/* 2. Quick Action Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy tracking-tight">
            Quick Actions
          </h2>
          <span className="text-xs text-grey-500">Jump right into prep</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                to={action.to}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${action.cardBg} p-5 text-white shadow-soft-md hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200`}
              >
                <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 opacity-75 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
                <h3 className="text-sm font-bold">{action.title}</h3>
                <p className="text-xs text-white/80 mt-0.5">{action.subtitle}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Progress Overview & Performance Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Progress Overview */}
        <Card className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <CardHeader>
              <div>
                <CardTitle>Progress Overview</CardTitle>
                <CardDescription>Updates as you complete sessions</CardDescription>
              </div>
              <Badge variant="primary" size="sm">Live Tracker</Badge>
            </CardHeader>

            <div className="space-y-4 mt-2">
              {progressAreas.map((area) => (
                <ProgressBar
                  key={area.label}
                  label={area.label}
                  value={area.value}
                  variant={area.variant}
                  size="md"
                />
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-grey-100 flex items-center justify-between text-xs">
            <span className="text-grey-500">No recorded progress yet</span>
            <Link
              to="/performance"
              className="font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
            >
              Analytics <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Card>

        {/* Performance Summary Chart */}
        <Card className="lg:col-span-7 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Performance Summary</CardTitle>
              <CardDescription>Skill breakdown appears once sessions are completed</CardDescription>
            </div>
            <Badge variant="neutral" size="sm" icon={BarChart3}>
              Awaiting Data
            </Badge>
          </CardHeader>

          <div className="flex-1 min-h-[220px] w-full relative">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={readinessData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E4F2" vertical={false} />
                <XAxis
                  dataKey="skill"
                  tick={{ fill: '#666785', fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: '#E5E4F2' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#9899B3', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <RechartsTooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E5E4F2',
                    boxShadow: '0 8px 24px rgba(32,33,58,0.08)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="score" fill="#6C4CE4" radius={[8, 8, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>

            {/* Transparent overlay prompting first session */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="pointer-events-auto bg-white/95 backdrop-blur-sm border border-grey-200 rounded-2xl px-5 py-3.5 shadow-soft-md text-center max-w-xs">
                <p className="text-xs font-bold text-navy">No session scores yet</p>
                <p className="text-[11px] text-grey-500 mt-0.5">
                  Complete a quiz or mock interview to populate this chart.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* 4. Interview Practice Cards */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy tracking-tight">
            Interview Practice Modes
          </h2>
          <Link
            to="/mock-interview"
            className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
          >
            View all <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {practiceTracks.map((track) => {
            const Icon = track.icon;
            return (
              <Link key={track.title} to={track.to} className="block h-full">
                <Card hoverable className="h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${track.iconClass}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant={track.badgeVariant} size="sm">
                        {track.badge}
                      </Badge>
                    </div>
                    <h3 className="text-base font-bold text-navy">{track.title}</h3>
                    <p className="text-sm text-grey-500 mt-1 leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-grey-100 flex items-center justify-between text-xs font-semibold text-primary-600">
                    <span>Open Simulator</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Recent Activity & Recommended Practice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-4">
        {/* Recent Activity */}
        <Card className="lg:col-span-5 flex flex-col">
          <CardHeader>
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest practice timeline</CardDescription>
            </div>
            <Activity className="w-5 h-5 text-primary-500" />
          </CardHeader>

          <div className="flex-1 flex items-center">
            <EmptyState
              icon={Clock}
              title="No activity recorded yet"
              description="Once you begin mock interviews or quizzes, your recent sessions will appear here."
              action={
                <Link to="/mock-interview">
                  <PrimaryButton size="sm" icon={Sparkles}>
                    Start First Session
                  </PrimaryButton>
                </Link>
              }
            />
          </div>
        </Card>

        {/* Recommended Practice */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <div>
              <CardTitle>Recommended Practice</CardTitle>
              <CardDescription>Suggested modules to kickstart your preparation</CardDescription>
            </div>
            <Badge variant="cyan" size="sm">Next Steps</Badge>
          </CardHeader>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recommendations.map((rec) => {
              const Icon = rec.icon;
              return (
                <Link
                  key={rec.title}
                  to={rec.to}
                  className="group flex items-center gap-3.5 p-4 rounded-2xl bg-lavender-100 border border-grey-200/80 hover:bg-white hover:border-primary-200 hover:shadow-soft-md transition-all duration-200"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${rec.iconClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-grey-400 block">
                      {rec.tag}
                    </span>
                    <span className="text-sm font-bold text-navy group-hover:text-primary-700 transition-colors block truncate">
                      {rec.title}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-grey-400 group-hover:text-primary-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
