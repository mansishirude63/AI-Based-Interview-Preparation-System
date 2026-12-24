import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  MessageSquare,
  Mic,
  Video,
  Bot,
  Sparkles,
  CheckCircle2,
  Clock,
  SlidersHorizontal,
  ShieldCheck,
  Activity,
  Volume2,
} from 'lucide-react';
import { Badge, Card, SelectInput } from '../../components/ui';

const MODES = [
  {
    id: 'text',
    title: 'Text Interview',
    subtitle: 'Adaptive chat-based prompts',
    description: 'Type structured answers and receive probing follow-up questions tailored to your depth.',
    icon: MessageSquare,
    gradient: 'from-primary-500 to-violet-600',
    softBg: 'bg-primary-50 border-primary-200 text-primary-700',
    features: ['Adaptive Dialogue Tree', 'Technical Depth Checks', 'Self-Paced Typing'],
  },
  {
    id: 'voice',
    title: 'Voice Interview',
    subtitle: 'Speech & cadence practice',
    description: 'Practice verbal delivery, words-per-minute pacing, pause balance, and filler words.',
    icon: Mic,
    gradient: 'from-secondary-500 to-accent-500',
    softBg: 'bg-secondary-50 border-secondary-200 text-secondary-700',
    features: ['Speech & Cadence Tracking', 'Filler-Word Detection', 'Tone Clarity Metrics'],
  },
  {
    id: 'video',
    title: 'Video Interview',
    subtitle: 'Full camera presence studio',
    description: 'Simulate realistic video rounds with optional eye-contact and expression analysis.',
    icon: Video,
    gradient: 'from-accent-500 to-emerald-500',
    softBg: 'bg-accent-50 border-accent-200 text-accent-700',
    features: ['Optional Facial Analysis', 'Eye-Contact Indicators', 'Confidence Rubrics'],
  },
];

export default function MockInterviewPage() {
  const [activeMode, setActiveMode] = useState('voice');
  const [role, setRole] = useState('fullstack');
  const [difficulty, setDifficulty] = useState('mid');

  const currentMode = MODES.find((m) => m.id === activeMode) || MODES[0];
  const ModeIcon = currentMode.icon;

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Studio Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" size="sm" icon={Brain}>AI Mock Interview Studio</Badge>
            <Badge variant="neutral" size="sm" icon={Clock}>Phases 6–8 Roadmap · UI Preview</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
            Adaptive Multi-Modal Interview Simulator
          </h1>
          <p className="text-sm text-grey-500">
            Select a mode below to inspect the studio layout. Live AI interviewing and recording pipelines connect in Phases 6–8.
          </p>
        </div>

        <span className="self-start sm:self-center inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-grey-200 shadow-soft-xs text-xs font-semibold text-navy">
          <span className="w-2 h-2 rounded-full bg-accent-500" />
          Session Status: Preview Ready
        </span>
      </div>

      {/* Mode Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MODES.map((mode) => {
          const Icon = mode.icon;
          const isSelected = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => setActiveMode(mode.id)}
              className={`group text-left rounded-2xl p-5 border transition-all duration-200 relative overflow-hidden ${
                isSelected
                  ? 'bg-white border-primary-300 shadow-card-hover ring-2 ring-primary-500/20 -translate-y-0.5'
                  : 'bg-white border-grey-200/90 shadow-soft-xs hover:border-primary-200 hover:shadow-soft-md'
              }`}
            >
              {isSelected && (
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${mode.gradient}`} />
              )}
              <div className="flex items-start justify-between gap-3 mb-3.5">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${mode.gradient} text-white flex items-center justify-center shadow-soft-sm group-hover:scale-105 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                  isSelected ? mode.softBg : 'bg-lavender-100 border-grey-200 text-grey-500'
                }`}>
                  {isSelected ? 'Selected' : 'Select'}
                </span>
              </div>
              <h3 className="text-base font-bold text-navy">{mode.title}</h3>
              <p className="text-xs font-semibold text-primary-600 mt-0.5">{mode.subtitle}</p>
              <p className="text-xs text-grey-500 mt-2 leading-relaxed">{mode.description}</p>
            </button>
          );
        })}
      </div>

      {/* Main Studio Stage + Session Config */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Dark AI Interview Stage */}
        <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-[#16172B] via-[#1C1E38] to-[#20213A] p-6 sm:p-7 text-white shadow-soft-xl border border-white/10 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary-500/25 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px] opacity-40 pointer-events-none" />

          {/* Stage Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className={`w-8 h-8 rounded-xl bg-gradient-to-br ${currentMode.gradient} flex items-center justify-center`}>
                <ModeIcon className="w-4 h-4 text-white" />
              </span>
              <div>
                <p className="text-xs font-bold text-white">{currentMode.title} Stage</p>
                <p className="text-[11px] text-navy-300">SmartPrep AI Interviewer · Preview Layout</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-accent-300">
              <Activity className="w-3.5 h-3.5" />
              Engine Pending
            </span>
          </div>

          {/* Center AI Interviewer Display */}
          <div className="relative z-10 py-8 flex flex-col items-center text-center gap-4">
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.1, 0.4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -inset-2 rounded-3xl bg-gradient-primary blur-md pointer-events-none"
              />
              <div className="relative w-20 h-20 rounded-3xl bg-gradient-primary flex items-center justify-center shadow-primary-glow">
                <Bot className="w-10 h-10 text-white" />
              </div>
            </div>

            <div className="max-w-lg space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-accent-300">
                Sample Interview Prompt
              </p>
              <p className="text-lg sm:text-xl font-semibold text-white leading-snug">
                &ldquo;Walk me through a technical decision where you balanced performance against maintainability.&rdquo;
              </p>
            </div>

            {/* Waveform Visualizer */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.07] border border-white/10 backdrop-blur-md">
              <Volume2 className="w-4 h-4 text-accent-300" />
              <div className="flex items-center gap-1 h-6">
                {[0.3, 0.65, 0.45, 0.9, 0.6, 1, 0.4, 0.8, 0.55, 0.92, 0.42, 0.72, 0.5, 0.85, 0.35].map((b, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [Math.max(0.2, b * 0.4), b, Math.max(0.2, b * 0.4)] }}
                    transition={{ duration: 1.4 + (i % 4) * 0.2, delay: i * 0.05, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-1 h-full rounded-full bg-gradient-to-t from-primary-400 via-secondary-400 to-accent-300"
                  />
                ))}
              </div>
              <span className="text-[11px] font-mono text-navy-200">Standby</span>
            </div>
          </div>

          {/* Stage Footer Feature Pills */}
          <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-2">
            {currentMode.features.map((feat) => (
              <span
                key={feat}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] font-medium text-navy-100"
              >
                <CheckCircle2 className="w-3 h-3 text-accent-300" />
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* Right Session Setup & Checklist */}
        <div className="lg:col-span-4 space-y-5">
          <Card className="p-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <SlidersHorizontal className="w-4 h-4" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-navy">Session Configuration</h2>
                <p className="text-[11px] text-grey-500">Preview your interview setup</p>
              </div>
            </div>

            <SelectInput
              label="Target Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              options={[
                { value: 'frontend', label: 'Frontend Engineer (React)' },
                { value: 'backend', label: 'Backend Engineer (Node.js)' },
                { value: 'fullstack', label: 'Full-Stack Developer' },
                { value: 'devops', label: 'DevOps & Cloud Engineer' },
              ]}
            />

            <SelectInput
              label="Difficulty Tier"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              options={[
                { value: 'junior', label: 'Entry / Junior' },
                { value: 'mid', label: 'Mid-Level' },
                { value: 'senior', label: 'Senior / System Focus' },
              ]}
            />

            <div className="p-3.5 rounded-xl bg-primary-50/70 border border-primary-200/70 text-xs text-navy flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
              <p className="text-grey-600 leading-relaxed">
                Live session launching will be activated once the AI backend pipeline (Phases 6–8) is connected.
              </p>
            </div>
          </Card>

          <Card className="p-5 space-y-3 bg-gradient-to-br from-lavender-100 to-white">
            <h3 className="text-sm font-bold text-navy flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success-600" />
              Before You Practice
            </h3>
            <ul className="space-y-2 text-xs text-grey-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                <span>Pick a quiet environment for voice and video rounds</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                <span>Review your target role checklist in Job Preparation</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                <span>Keep STAR examples ready for behavioral follow-ups</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
