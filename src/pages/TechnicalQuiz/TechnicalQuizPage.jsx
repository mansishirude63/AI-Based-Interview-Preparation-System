import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Clock,
  CheckCircle2,
  HelpCircle,
  Layers,
  Database,
  Globe,
  Server,
  ShieldCheck,
  Award,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Badge, Card, ProgressBar } from '../../components/ui';

const DIFFICULTIES = ['All', 'Junior', 'Mid-Level', 'Senior'];

const QUIZ_CATEGORIES = [
  {
    id: 'js-core',
    title: 'JavaScript Fundamentals',
    difficulty: 'Junior',
    badgeVariant: 'success',
    duration: '15 min',
    questions: '15 Qs',
    icon: Code2,
    gradient: 'from-primary-500 to-secondary-500',
    topics: ['Closures', 'Event Loop', 'Promises', 'Hoisting'],
  },
  {
    id: 'react',
    title: 'React Internals & Hooks',
    difficulty: 'Mid-Level',
    badgeVariant: 'secondary',
    duration: '20 min',
    questions: '20 Qs',
    icon: Globe,
    gradient: 'from-secondary-500 to-accent-500',
    topics: ['Fiber Tree', 'useEffect', 'Memoization', 'Context'],
  },
  {
    id: 'node',
    title: 'Node.js & Express APIs',
    difficulty: 'Mid-Level',
    badgeVariant: 'cyan',
    duration: '20 min',
    questions: '18 Qs',
    icon: Server,
    gradient: 'from-accent-500 to-emerald-500',
    topics: ['Middleware', 'Streams', 'JWT Auth', 'Error Flow'],
  },
  {
    id: 'dsa',
    title: 'Data Structures & Big-O',
    difficulty: 'Mid-Level',
    badgeVariant: 'primary',
    duration: '25 min',
    questions: '20 Qs',
    icon: Layers,
    gradient: 'from-violet-600 to-primary-500',
    topics: ['Trees', 'Heaps', 'Hash Maps', 'DP Basics'],
  },
  {
    id: 'db',
    title: 'Databases & Indexing',
    difficulty: 'Junior',
    badgeVariant: 'success',
    duration: '15 min',
    questions: '12 Qs',
    icon: Database,
    gradient: 'from-emerald-500 to-secondary-500',
    topics: ['SQL Joins', 'B-Trees', 'NoSQL', 'Transactions'],
  },
  {
    id: 'sys',
    title: 'System Design Scenarios',
    difficulty: 'Senior',
    badgeVariant: 'dark',
    duration: '30 min',
    questions: '15 Qs',
    icon: ShieldCheck,
    gradient: 'from-navy-800 to-primary-700',
    topics: ['Caching', 'Sharding', 'CAP', 'Queues'],
  },
];

const SAMPLE_QUESTION = {
  prompt: 'Which React hook is best suited for storing a mutable timer ID that should persist across renders without triggering a re-render when updated?',
  options: [
    { id: 'a', label: 'useState' },
    { id: 'b', label: 'useRef' },
    { id: 'c', label: 'useMemo' },
    { id: 'd', label: 'useEffect' },
  ],
  correctId: 'b',
  explanation: 'useRef returns a mutable object whose .current property persists across renders without causing re-renders when modified.',
};

export default function TechnicalQuizPage() {
  const [difficulty, setDifficulty] = useState('All');
  const [selectedOption, setSelectedOption] = useState(null);

  const visibleQuizzes =
    difficulty === 'All'
      ? QUIZ_CATEGORIES
      : QUIZ_CATEGORIES.filter((quiz) => quiz.difficulty === difficulty);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-secondary-600 via-primary-600 to-violet-600 p-6 sm:p-8 text-white shadow-soft-lg"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent-400/25 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold">
                <Code2 className="w-3.5 h-3.5" />
                Technical Tests &amp; Quizzes
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/30 border border-white/20 text-[11px] font-semibold">
                <Clock className="w-3 h-3" />
                Phase 5 Roadmap · UI Preview
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Timed Technical Assessments &amp; Instant Rationale
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Browse categorized quizzes across Junior, Mid-Level, and Senior tiers. Full timed exam runner and scoring engine connect in Phase 5.
            </p>
          </div>

          {/* Assessment Status Card */}
          <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-4 sm:p-5 min-w-[240px] space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-white/85">
              <span>Assessment Progress</span>
              <Award className="w-4 h-4 text-accent-200" />
            </div>
            <p className="text-xl font-extrabold">0 Completed</p>
            <div className="h-2 rounded-full bg-white/20 overflow-hidden">
              <div className="h-full w-0 bg-white rounded-full" />
            </div>
            <span className="text-[11px] text-white/75 block">
              Planned bank: {QUIZ_CATEGORIES.length} core categories
            </span>
          </div>
        </div>
      </motion.section>

      {/* Difficulty Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl border border-grey-200/90 px-4 py-3 shadow-soft-xs">
        <div className="flex items-center gap-2 overflow-x-auto">
          {DIFFICULTIES.map((tier) => {
            const active = difficulty === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setDifficulty(tier)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-gradient-brand text-white shadow-primary-glow-sm'
                    : 'bg-lavender-100 text-grey-600 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>
        <span className="text-xs font-medium text-grey-500">
          Showing {visibleQuizzes.length} quiz blueprints
        </span>
      </div>

      {/* Main Split: Category Cards + Interactive Sample Question */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Quiz Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {visibleQuizzes.map((quiz, idx) => {
            const Icon = quiz.icon;
            return (
              <motion.div
                key={quiz.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className="group rounded-2xl bg-white border border-grey-200/90 shadow-soft-sm hover:shadow-card-hover hover:border-primary-200 hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col justify-between"
              >
                <div className={`h-1.5 bg-gradient-to-r ${quiz.gradient}`} />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${quiz.gradient} text-white flex items-center justify-center shadow-soft-xs group-hover:scale-105 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant={quiz.badgeVariant} size="sm">{quiz.difficulty}</Badge>
                  </div>

                  <h3 className="text-base font-bold text-navy group-hover:text-primary-700 transition-colors">
                    {quiz.title}
                  </h3>

                  <div className="flex items-center gap-3 mt-2 text-xs text-grey-500 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-secondary-500" />
                      {quiz.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-primary-500" />
                      {quiz.questions}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {quiz.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-lg bg-lavender-100 text-grey-600"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-grey-100 space-y-2">
                    <ProgressBar value={0} size="sm" label="Category Readiness" />
                    <div className="flex items-center justify-between text-[11px] text-grey-500 pt-0.5">
                      <span>Timed Exam Engine</span>
                      <span className="font-semibold text-primary-600">Phase 5</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Column: Interactive Sample Question Preview */}
        <div className="lg:col-span-4 space-y-5">
          <Card className="border-t-2 border-t-secondary-500 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" size="sm" icon={Sparkles}>
                Sample Question
              </Badge>
              <span className="text-[11px] font-semibold text-grey-400">Preview UI</span>
            </div>

            <p className="text-sm font-bold text-navy leading-snug">
              {SAMPLE_QUESTION.prompt}
            </p>

            <div className="space-y-2">
              {SAMPLE_QUESTION.options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const isCorrect = opt.id === SAMPLE_QUESTION.correctId;
                const showResult = selectedOption !== null;

                let stateClasses = 'bg-lavender-100 border-grey-200 text-navy hover:bg-primary-50 hover:border-primary-200';
                if (showResult && isCorrect) {
                  stateClasses = 'bg-success-50 border-success-500 text-success-700';
                } else if (showResult && isSelected && !isCorrect) {
                  stateClasses = 'bg-red-50 border-red-400 text-red-700';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOption(opt.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${stateClasses}`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-white border border-grey-200 flex items-center justify-center uppercase text-[11px] font-bold">
                        {opt.id}
                      </span>
                      {opt.label}
                    </span>
                    {showResult && isCorrect && <CheckCircle2 className="w-4 h-4 text-success-600" />}
                    {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-500" />}
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div className="p-3.5 rounded-xl bg-lavender-100 border border-primary-200/70 text-xs text-navy space-y-1">
                <span className="font-bold block text-primary-700">
                  {selectedOption === SAMPLE_QUESTION.correctId ? 'Correct!' : 'Solution Rationale'}
                </span>
                <p className="text-grey-600 leading-relaxed">{SAMPLE_QUESTION.explanation}</p>
                <button
                  type="button"
                  onClick={() => setSelectedOption(null)}
                  className="text-[11px] font-bold text-primary-600 hover:underline pt-1"
                >
                  Reset Sample
                </button>
              </div>
            )}
          </Card>

          <Card className="p-5 bg-gradient-to-br from-lavender-100 to-white space-y-3">
            <h3 className="text-sm font-bold text-navy">Exam Engine Blueprint</h3>
            <ul className="space-y-2 text-xs text-grey-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
                <span>Timed exam simulation mirroring real screening rounds</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary-500 shrink-0 mt-0.5" />
                <span>Categorized Junior, Mid-Level, and Senior difficulty tiers</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                <span>Instant solution analysis with detailed rationale</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
