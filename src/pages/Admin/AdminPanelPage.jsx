import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Database,
  Users,
  Activity,
  Clock,
  CheckCircle2,
  Server,
  Layers,
  FileCheck2,
} from 'lucide-react';
import { Badge, Card, EmptyState, SearchInput } from '../../components/ui';

const ADMIN_TABS = [
  { id: 'questions', label: 'Question Bank', icon: Database },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'health', label: 'System Health', icon: Activity },
];

const METRIC_CARDS = [
  { label: 'Question Bank', value: '0', sub: 'Pending DB sync', icon: Database, bg: 'from-navy-800 to-primary-700' },
  { label: 'Registered Users', value: '0', sub: 'Auth module pending', icon: Users, bg: 'from-primary-600 to-secondary-500' },
  { label: 'Evaluation Rubrics', value: '0', sub: 'Schema ready', icon: FileCheck2, bg: 'from-secondary-500 to-accent-500' },
  { label: 'API Latency', value: '—', sub: 'Backend Phase 12', icon: Server, bg: 'from-accent-600 to-emerald-500' },
];

export default function AdminPanelPage() {
  const [activeTab, setActiveTab] = useState('questions');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Admin Dark Navy Header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-dark p-6 sm:p-8 text-white shadow-soft-lg border border-navy-700"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary-500/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-64 h-64 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-accent-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Console
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-navy-200">
                <Clock className="w-3 h-3" />
                Phase 12 Roadmap · UI Preview
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Administrator Management Console
            </h1>
            <p className="text-sm text-navy-200 max-w-2xl">
              Manage question bank curation, candidate audit logs, rubric templates, and API health monitoring once connected.
            </p>
          </div>
          <Badge variant="dark" size="md" dot className="border-white/20 bg-white/10 self-start sm:self-center">
            Read-Only Preview
          </Badge>
        </div>
      </motion.section>

      {/* Statistics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {METRIC_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.bg} p-5 text-white shadow-soft-md`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-white/80">{card.label}</span>
                <span className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl font-extrabold font-mono">{card.value}</p>
              <span className="text-[11px] text-white/75 mt-1 block">{card.sub}</span>
            </div>
          );
        })}
      </div>

      {/* Tabbed Management Console */}
      <Card padding="none" className="overflow-hidden">
        <div className="p-4 border-b border-grey-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-lavender-50/70">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {ADMIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-navy text-white shadow-soft-sm'
                      : 'text-grey-600 hover:bg-white hover:text-navy'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="w-full sm:w-64">
            <SearchInput
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClear={() => setSearchQuery('')}
              placeholder="Filter records..."
            />
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'questions' && (
            <EmptyState
              icon={Database}
              title="Question Bank CRUD ready for Phase 12"
              description="Create, update, and categorize interview questions by difficulty and domain once backend endpoints are connected."
            />
          )}

          {activeTab === 'users' && (
            <EmptyState
              icon={Users}
              title="No user records connected yet"
              description="Candidate management, role permissions, and audit logs will populate after authentication APIs are wired."
            />
          )}

          {activeTab === 'health' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-lavender-100 border border-grey-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy">Frontend UI</span>
                  <Badge variant="success" size="sm" dot>Online</Badge>
                </div>
                <p className="text-xs text-grey-500">React 18 + Vite client workspace is active.</p>
              </div>
              <div className="p-4 rounded-2xl bg-lavender-100 border border-grey-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy">Express API</span>
                  <Badge variant="warning" size="sm" dot>Health Route Only</Badge>
                </div>
                <p className="text-xs text-grey-500">Module endpoints scheduled for integration phases.</p>
              </div>
              <div className="p-4 rounded-2xl bg-lavender-100 border border-grey-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-navy">AI Services</span>
                  <Badge variant="neutral" size="sm" dot>Planned</Badge>
                </div>
                <p className="text-xs text-grey-500">OpenAI evaluation &amp; quota monitoring pending.</p>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Architecture Notes */}
      <Card className="p-5 bg-gradient-to-br from-lavender-100 to-white">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="w-4 h-4 text-primary-600" />
          <h2 className="text-sm font-bold text-navy">Planned Administrative Capabilities</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-grey-600">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
            <span>Question Bank CRUD across difficulty tiers and domains</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-secondary-500 shrink-0 mt-0.5" />
            <span>Candidate audit logs and rubric template governance</span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
            <span>System health monitoring, API latency, and usage quotas</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
