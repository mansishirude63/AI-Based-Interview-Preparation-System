import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Flame,
  Sparkles,
  Timer,
  MessageSquare,
  Layers,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { Badge, Card, ProgressBar, PrimaryButton, SecondaryButton } from '../../components/ui';

const FLASHCARDS = [
  {
    id: 'fc1',
    topic: 'Behavioral · STAR',
    question: 'Tell me about a time you resolved a disagreement inside your team.',
    answer: 'Structure clearly: Situation (context) → Task (your role) → Action (listening, objective trade-offs, alignment) → Result (outcome & lesson).',
  },
  {
    id: 'fc2',
    topic: 'Frontend · React',
    question: 'When should you prefer useMemo over storing derived state?',
    answer: 'Compute derived values directly during render when cheap; use useMemo only when the computation is measurably expensive or referential stability is needed.',
  },
  {
    id: 'fc3',
    topic: 'Backend · APIs',
    question: 'What makes an HTTP API endpoint idempotent?',
    answer: 'Repeating the exact same request produces the same server state (e.g., GET, PUT, DELETE are typically idempotent; POST usually creates new resources).',
  },
  {
    id: 'fc4',
    topic: 'System Design',
    question: 'Why add a cache-aside layer in front of a primary database?',
    answer: 'It absorbs repetitive read traffic, cuts tail latency, and lowers database load—while keeping invalidation/TTL trade-offs explicit.',
  },
];

const STAR_FIELDS = [
  { key: 'situation', letter: 'S', label: 'Situation', placeholder: 'Briefly set the context and project background...', color: 'bg-primary-500' },
  { key: 'task', letter: 'T', label: 'Task', placeholder: 'Describe the responsibility or challenge you owned...', color: 'bg-secondary-500' },
  { key: 'action', letter: 'A', label: 'Action', placeholder: 'Explain the concrete steps you took...', color: 'bg-accent-500' },
  { key: 'result', letter: 'R', label: 'Result', placeholder: 'Share the measurable outcome or key takeaway...', color: 'bg-success-500' },
];

const PRACTICE_CATEGORIES = [
  {
    title: 'Spaced Repetition Drills',
    description: 'Flashcards adapted to your retention cadence across technical and soft skills.',
    icon: RotateCw,
    bg: 'from-violet-500 to-primary-600',
    tag: 'Memory',
  },
  {
    title: 'STAR Behavioral Formulator',
    description: 'Guided four-part builder for crisp, structured interview storytelling.',
    icon: MessageSquare,
    bg: 'from-secondary-500 to-accent-500',
    tag: 'HR Prep',
  },
  {
    title: 'Quick Speed-Quizzing',
    description: 'Short 5-minute micro drills tailored for daily recall practice.',
    icon: Timer,
    bg: 'from-accent-500 to-emerald-500',
    tag: '5-Min Drill',
  },
  {
    title: 'Concept Flash Sets',
    description: 'Rapid review cards spanning React, Node.js, Databases, and System Design.',
    icon: Layers,
    bg: 'from-primary-600 to-secondary-500',
    tag: 'Core CS',
  },
];

export default function PracticeZonePage() {
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState([]);
  const [starDraft, setStarDraft] = useState({ situation: '', task: '', action: '', result: '' });

  const currentCard = FLASHCARDS[cardIdx];
  const isMastered = mastered.includes(currentCard.id);

  const filledStarCount = Object.values(starDraft).filter((v) => v.trim().length > 0).length;
  const starPct = Math.round((filledStarCount / 4) * 100);

  const handleNext = () => {
    setFlipped(false);
    setCardIdx((prev) => (prev + 1) % FLASHCARDS.length);
  };

  const handlePrev = () => {
    setFlipped(false);
    setCardIdx((prev) => (prev - 1 + FLASHCARDS.length) % FLASHCARDS.length);
  };

  const toggleMastered = () => {
    setMastered((prev) =>
      prev.includes(currentCard.id) ? prev.filter((id) => id !== currentCard.id) : [...prev, currentCard.id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Top Daily Challenge Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-white border border-grey-200/90 shadow-soft-md"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-violet-500 via-primary-500 to-accent-500" />
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary" size="sm" icon={Zap}>Practice Zone</Badge>
              <Badge variant="cyan" size="sm" icon={Flame}>Rapid Recall</Badge>
              <Badge variant="neutral" size="sm" icon={Clock}>Phase 5 Roadmap · UI Preview</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Daily Drills, Flashcards &amp; STAR Storytelling
            </h1>
            <p className="text-sm text-grey-500 max-w-2xl leading-relaxed">
              Sharpen quick recall with interactive flashcards and draft compelling behavioral responses using the guided STAR formulator.
            </p>
          </div>

          {/* Compact Daily Challenge Card */}
          <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-violet-600 via-primary-600 to-secondary-500 p-5 text-white shadow-primary-glow-sm space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-white/80 inline-flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-accent-200" />
                Practice Prompt
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/20">
                Sample
              </span>
            </div>
            <p className="text-sm font-semibold leading-snug">
              &ldquo;How would you optimize a slow API endpoint under peak traffic?&rdquo;
            </p>
            <div className="flex items-center justify-between pt-1 text-[11px] text-white/80">
              <span>Cards reviewed this session</span>
              <span className="font-bold font-mono">{mastered.length}/{FLASHCARDS.length}</span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Practice Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRACTICE_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.bg} p-5 text-white shadow-soft-md hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-200`}
            >
              <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-white/10 pointer-events-none" />
              <div className="flex items-center justify-between mb-3.5">
                <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20">
                  {cat.tag}
                </span>
              </div>
              <h3 className="text-sm font-bold">{cat.title}</h3>
              <p className="text-xs text-white/85 mt-1 leading-relaxed">{cat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Main Two-Column Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Flashcard Deck */}
        <Card className="lg:col-span-6 flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-bold text-navy">Interactive Flashcards</h2>
                <p className="text-xs text-grey-500">Click the card to flip between prompt and key takeaway</p>
              </div>
              <Badge variant="primary" size="sm">
                {cardIdx + 1} / {FLASHCARDS.length}
              </Badge>
            </div>

            <motion.button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              whileTap={{ scale: 0.99 }}
              className={`w-full min-h-[240px] rounded-3xl p-6 sm:p-8 text-left flex flex-col justify-between transition-all duration-300 border shadow-soft-md cursor-pointer ${
                flipped
                  ? 'bg-gradient-dark text-white border-navy-700'
                  : 'bg-gradient-to-br from-lavender-100 via-white to-primary-50/70 text-navy border-primary-200/80 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                    flipped ? 'bg-accent-500/20 text-accent-300' : 'bg-primary-100 text-primary-700'
                  }`}
                >
                  {flipped ? 'Key Structure / Answer' : currentCard.topic}
                </span>
                <RotateCw className={`w-4 h-4 ${flipped ? 'text-accent-300' : 'text-primary-500'}`} />
              </div>

              <p className={`text-base sm:text-lg font-bold leading-snug my-6 ${flipped ? 'text-white' : 'text-navy'}`}>
                {flipped ? currentCard.answer : currentCard.question}
              </p>

              <span className={`text-xs font-medium ${flipped ? 'text-navy-300' : 'text-grey-500'}`}>
                {flipped ? 'Click to return to question' : 'Click to reveal guidance'}
              </span>
            </motion.button>
          </div>

          <div className="mt-5 pt-4 border-t border-grey-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SecondaryButton size="sm" icon={ChevronLeft} onClick={handlePrev}>
                Prev
              </SecondaryButton>
              <SecondaryButton size="sm" icon={ChevronRight} iconPosition="right" onClick={handleNext}>
                Next
              </SecondaryButton>
            </div>
            <PrimaryButton
              size="sm"
              icon={CheckCircle2}
              onClick={toggleMastered}
              className={isMastered ? '!bg-none !bg-success-500' : ''}
            >
              {isMastered ? 'Reviewed' : 'Mark Reviewed'}
            </PrimaryButton>
          </div>
        </Card>

        {/* Guided STAR Behavioral Formulator */}
        <Card className="lg:col-span-6 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-bold text-navy">STAR Behavioral Formulator</h2>
                <p className="text-xs text-grey-500">Draft a clear interview story locally (not saved to server)</p>
              </div>
              <Badge variant={starPct === 100 ? 'success' : 'secondary'} size="sm">
                {starPct}% Drafted
              </Badge>
            </div>

            <div className="mb-4">
              <ProgressBar
                value={starPct}
                showValue={false}
                size="sm"
                variant={starPct === 100 ? 'success' : 'primary'}
              />
            </div>

            <div className="space-y-3">
              {STAR_FIELDS.map((field) => (
                <div key={field.key} className="space-y-1">
                  <label
                    htmlFor={`star-${field.key}`}
                    className="flex items-center gap-2 text-xs font-bold text-navy"
                  >
                    <span className={`w-5 h-5 rounded-md ${field.color} text-white text-[11px] font-extrabold flex items-center justify-center`}>
                      {field.letter}
                    </span>
                    {field.label}
                  </label>
                  <textarea
                    id={`star-${field.key}`}
                    rows={2}
                    value={starDraft[field.key]}
                    onChange={(e) => setStarDraft((prev) => ({ ...prev, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl bg-lavender-100 border border-grey-200 px-3 py-2 text-xs text-navy placeholder:text-grey-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 resize-none transition-all"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-grey-100 flex items-center justify-between text-[11px] text-grey-500">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary-500" />
              AI rubric review connects in Phase 5
            </span>
            {filledStarCount > 0 && (
              <button
                type="button"
                onClick={() => setStarDraft({ situation: '', task: '', action: '', result: '' })}
                className="font-semibold text-primary-600 hover:text-primary-700"
              >
                Clear Draft
              </button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
