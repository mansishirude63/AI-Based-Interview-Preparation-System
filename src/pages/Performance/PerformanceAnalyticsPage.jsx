import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Award,
  Clock,
  Brain,
  FileText,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
} from 'recharts';
import { Badge, Card, EmptyState, ProgressBar } from '../../components/ui';

const COMPETENCY_DATA = [
  { skill: 'Algorithms', score: 0 },
  { skill: 'System Design', score: 0 },
  { skill: 'Communication', score: 0 },
  { skill: 'Frontend', score: 0 },
  { skill: 'Backend', score: 0 },
  { skill: 'Behavioral', score: 0 },
];

const PROGRESSION_DATA = [
  { session: 'S1', score: 0 },
  { session: 'S2', score: 0 },
  { session: 'S3', score: 0 },
  { session: 'S4', score: 0 },
  { session: 'S5', score: 0 },
];

const STAT_CARDS = [
  { label: 'Mock Sessions', value: '0', note: 'No sessions yet', icon: Brain, bg: 'from-primary-500 to-violet-600' },
  { label: 'Avg Rubric Score', value: '—', note: 'Awaiting data', icon: Award, bg: 'from-secondary-500 to-accent-500' },
  { label: 'Improvement Trend', value: '—', note: 'Unlocks after 2+', icon: TrendingUp, bg: 'from-accent-500 to-emerald-500' },
  { label: 'PDF Summary', value: 'Planned', note: 'Phase 11 export', icon: FileText, bg: 'from-navy-800 to-primary-700' },
];

export default function PerformanceAnalyticsPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-white border border-grey-200/90 shadow-soft-md"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500" />
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm" icon={BarChart3}>Performance Analytics</Badge>
              <Badge variant="neutral" size="sm" icon={Clock}>Phase 11 Roadmap · UI Preview</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Competency Charts &amp; Progression Insights
            </h1>
            <p className="text-sm text-grey-500">
              Visualizations populate automatically once interview and quiz records are stored via the backend API.
            </p>
          </div>
          <Badge variant="cyan" size="md" icon={Sparkles}>
            Baseline Ready
          </Badge>
        </div>
      </motion.section>

      {/* Top Gradient KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.bg} p-5 text-white shadow-soft-md`}
            >
              <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-white/80">{card.label}</span>
                <span className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl font-extrabold tracking-tight">{card.value}</p>
              <span className="text-[11px] text-white/75 mt-1 block">{card.note}</span>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Radar Chart */}
        <Card className="lg:col-span-5 p-6 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h2 className="text-base font-bold text-navy">Competency Radar</h2>
              <p className="text-xs text-grey-500">Algorithms, communication &amp; design</p>
            </div>
            <Badge variant="neutral" size="sm">0 Data</Badge>
          </div>
          <div className="relative h-[260px] w-full flex-1">
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={COMPETENCY_DATA}>
                <PolarGrid stroke="#E5E4F2" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: '#666785', fontSize: 11, fontWeight: 600 }} />
                <Radar dataKey="score" stroke="#6C4CE4" fill="#6C4CE4" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/95 border border-grey-200 rounded-2xl px-4 py-2.5 shadow-soft-sm text-center">
                <p className="text-xs font-bold text-navy">No competency data yet</p>
                <p className="text-[10px] text-grey-500">Appears after scored sessions</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Progression Area Chart */}
        <Card className="lg:col-span-7 p-6 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h2 className="text-base font-bold text-navy">Historical Progression Curve</h2>
              <p className="text-xs text-grey-500">Score trajectory across successive practice sessions</p>
            </div>
            <Badge variant="primary" size="sm">Timeline</Badge>
          </div>
          <div className="relative h-[260px] w-full flex-1">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={PROGRESSION_DATA} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="analyticsArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4385F5" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#20C4D8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E4F2" vertical={false} />
                <XAxis dataKey="session" tick={{ fill: '#666785', fontSize: 12 }} axisLine={{ stroke: '#E5E4F2' }} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#9899B3', fontSize: 11 }} axisLine={false} tickLine={false} />
                <RechartsTooltip />
                <Area type="monotone" dataKey="score" stroke="#4385F5" strokeWidth={2} fill="url(#analyticsArea)" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-white/95 border border-grey-200 rounded-2xl px-4 py-2.5 shadow-soft-sm text-center">
                <p className="text-xs font-bold text-navy">No trend history yet</p>
                <p className="text-[10px] text-grey-500">Session curves unlock in Phase 11</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom: Skill Bars + History Empty State */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-5 p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-navy">Skill Breakdown</h2>
            <p className="text-xs text-grey-500">Category readiness bars</p>
          </div>
          <div className="space-y-3.5">
            <ProgressBar label="Technical Accuracy" value={0} variant="primary" size="sm" />
            <ProgressBar label="Communication & Pace" value={0} variant="secondary" size="sm" />
            <ProgressBar label="System Design Depth" value={0} variant="accent" size="sm" />
            <ProgressBar label="Resume ATS Alignment" value={0} variant="success" size="sm" />
          </div>
        </Card>

        <Card className="lg:col-span-7 p-6 flex flex-col justify-between">
          <div className="mb-3">
            <h2 className="text-base font-bold text-navy">Interview History</h2>
            <p className="text-xs text-grey-500">Completed transcripts &amp; sharable PDF summaries</p>
          </div>
          <EmptyState
            icon={Calendar}
            title="No completed interviews recorded"
            description="Once backend evaluation history is enabled, past interviews and downloadable reports will appear in this timeline."
          />
        </Card>
      </div>
    </div>
  );
}
