import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Globe,
  Server,
  Layers,
  Cloud,
  CheckCircle2,
  Building2,
  Clock,
  Target,
  Sparkles,
} from 'lucide-react';
import { Badge, Card, ProgressBar } from '../../components/ui';

const ROLES = [
  {
    id: 'frontend',
    title: 'Frontend Engineer',
    subtitle: 'UI, React & Performance',
    icon: Globe,
    gradient: 'from-primary-500 to-secondary-500',
    mustHave: ['HTML/CSS & Accessibility', 'JavaScript (ES6+)', 'React Hooks & State', 'Responsive Layouts'],
    niceToHave: ['TypeScript', 'Testing Library', 'Web Vitals', 'Design Systems'],
    themes: ['Component architecture & re-renders', 'State management trade-offs', 'Browser rendering & performance'],
  },
  {
    id: 'backend',
    title: 'Backend Engineer',
    subtitle: 'APIs, Data & Security',
    icon: Server,
    gradient: 'from-secondary-500 to-accent-500',
    mustHave: ['Node.js & Express', 'REST API Design', 'Database Modeling', 'Auth & Security (JWT)'],
    niceToHave: ['Caching (Redis)', 'Message Queues', 'Rate Limiting', 'Observability'],
    themes: ['Schema indexing & query tuning', 'Idempotency & error handling', 'Scaling APIs under traffic'],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Developer',
    subtitle: 'End-to-End Web Systems',
    icon: Layers,
    gradient: 'from-violet-600 to-primary-500',
    mustHave: ['React Frontend', 'Node.js & REST APIs', 'MongoDB / SQL', 'Git & Deployment'],
    niceToHave: ['CI/CD Basics', 'Cloud Hosting', 'Docker', 'System Design Basics'],
    themes: ['Client-server contract design', 'End-to-end debugging stories', 'Project architecture trade-offs'],
  },
  {
    id: 'devops',
    title: 'DevOps & Cloud',
    subtitle: 'CI/CD & Infrastructure',
    icon: Cloud,
    gradient: 'from-accent-500 to-emerald-500',
    mustHave: ['Linux & Networking', 'Git & CI/CD Pipelines', 'Containers (Docker)', 'Cloud Fundamentals'],
    niceToHave: ['Kubernetes', 'Terraform / IaC', 'Monitoring & Alerts', 'Security Hardening'],
    themes: ['Zero-downtime deployment patterns', 'Incident response walkthroughs', 'Reliability & monitoring strategy'],
  },
];

const CHECKLIST_STEPS = [
  { id: 'c1', label: 'Finalize target role & align resume keywords', stage: 'Prep' },
  { id: 'c2', label: 'Review core concepts in Learning Hub', stage: 'Foundations' },
  { id: 'c3', label: 'Complete timed technical quizzes', stage: 'Screening' },
  { id: 'c4', label: 'Practice STAR behavioral narratives', stage: 'HR Round' },
  { id: 'c5', label: 'Run AI mock interview sessions (text/voice/video)', stage: 'Final Round' },
];

export default function JobPreparationPage() {
  const [selectedRoleId, setSelectedRoleId] = useState('fullstack');
  const [checkedSteps, setCheckedSteps] = useState([]);

  const activeRole = ROLES.find((r) => r.id === selectedRoleId) || ROLES[0];
  const toggleStep = (id) => {
    setCheckedSteps((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };
  const checklistPct = Math.round((checkedSteps.length / CHECKLIST_STEPS.length) * 100);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 via-primary-700 to-secondary-600 p-6 sm:p-8 text-white shadow-soft-lg"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent-400/20 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold">
                <Compass className="w-3.5 h-3.5" />
                Job Preparation
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold">
                <Clock className="w-3 h-3" />
                Phase 11 Roadmap · UI Preview
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Role-Specific Roadmaps &amp; Interview Checklists
            </h1>
            <p className="text-sm sm:text-base text-white/85">
              Choose an engineering role below to explore competency matrices, interview themes, and your checklist to offer.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 min-w-[210px]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-accent-200 block">
              Checklist Progress
            </span>
            <p className="text-2xl font-extrabold mt-0.5 font-mono">{checklistPct}%</p>
            <span className="text-xs text-white/75">{checkedSteps.length} of {CHECKLIST_STEPS.length} ticked locally</span>
          </div>
        </div>
      </motion.section>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {ROLES.map((role) => {
          const Icon = role.icon;
          const active = selectedRoleId === role.id;
          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRoleId(role.id)}
              className={`group text-left rounded-2xl overflow-hidden border transition-all duration-200 ${
                active
                  ? 'bg-white border-primary-300 shadow-card-hover ring-2 ring-primary-500/20 -translate-y-0.5'
                  : 'bg-white border-grey-200/90 shadow-soft-xs hover:border-primary-200 hover:shadow-soft-md'
              }`}
            >
              <div className={`h-1.5 bg-gradient-to-r ${role.gradient}`} />
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={`w-11 h-11 rounded-xl bg-gradient-to-br ${role.gradient} text-white flex items-center justify-center group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  {active && <Badge variant="primary" size="sm">Active</Badge>}
                </div>
                <h3 className="text-base font-bold text-navy">{role.title}</h3>
                <p className="text-xs text-grey-500 mt-0.5">{role.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Role Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Competency Matrix & Company Themes */}
        <div className="lg:col-span-7 space-y-5">
          <Card className="p-6 space-y-5">
            <div className="flex items-center justify-between gap-3 border-b border-grey-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-navy">{activeRole.title} Competency Matrix</h2>
                <p className="text-xs text-grey-500">Must-have vs nice-to-have skill areas</p>
              </div>
              <Target className="w-5 h-5 text-primary-500" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-primary-50/70 border border-primary-200/70 space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary-700 block">
                  Must-Have Skills
                </span>
                <ul className="space-y-2 text-xs font-semibold text-navy">
                  {activeRole.mustHave.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-accent-50/70 border border-accent-200/70 space-y-2.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-accent-700 block">
                  Nice-to-Have Skills
                </span>
                <ul className="space-y-2 text-xs font-semibold text-navy">
                  {activeRole.niceToHave.map((skill) => (
                    <li key={skill} className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-accent-600 shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-xl bg-secondary-50 text-secondary-600 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-base font-bold text-navy">Common Interview Themes</h3>
                <p className="text-xs text-grey-500">Focus areas frequently explored for {activeRole.title}</p>
              </div>
            </div>
            <div className="space-y-2 pt-1">
              {activeRole.themes.map((theme, idx) => (
                <div
                  key={theme}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-lavender-100 border border-grey-200/80 text-sm font-medium text-navy"
                >
                  <span className="w-6 h-6 rounded-lg bg-white border border-grey-200 text-[11px] font-bold text-primary-600 flex items-center justify-center shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{theme}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Checklist to Offer */}
        <Card className="lg:col-span-5 p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-navy">Checklist to Offer</h2>
                <p className="text-xs text-grey-500">Track your preparation steps locally</p>
              </div>
              <Badge variant={checklistPct === 100 ? 'success' : 'secondary'} size="sm">
                {checkedSteps.length}/{CHECKLIST_STEPS.length}
              </Badge>
            </div>

            <ProgressBar
              value={checklistPct}
              showValue={false}
              size="sm"
              variant={checklistPct === 100 ? 'success' : 'primary'}
            />

            <div className="space-y-2.5 pt-1">
              {CHECKLIST_STEPS.map((step) => {
                const done = checkedSteps.includes(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => toggleStep(step.id)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-2xl border transition-all ${
                      done
                        ? 'bg-success-50 border-success-200 text-success-700'
                        : 'bg-lavender-100 border-grey-200/80 text-navy hover:bg-white hover:border-primary-200'
                    }`}
                  >
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${done ? 'text-success-600' : 'text-grey-300'}`} />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-grey-400 block">
                        {step.stage}
                      </span>
                      <span className={`text-xs font-semibold block ${done ? 'line-through opacity-80' : ''}`}>
                        {step.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-[11px] text-grey-400 pt-3 border-t border-grey-100">
            Role data and checklist ticks are local UI preview state until backend sync (Phase 11).
          </p>
        </Card>
      </div>
    </div>
  );
}
