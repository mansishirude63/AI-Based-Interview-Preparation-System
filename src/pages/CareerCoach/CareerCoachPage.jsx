import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Bot,
  Send,
  Compass,
  MessageSquare,
  Lightbulb,
  Target,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Badge, Card } from '../../components/ui';

const PROMPT_SUGGESTIONS = [
  'Help me refine my "Tell me about yourself" pitch for a Frontend role',
  'Turn this rough project bullet point into an impact-focused answer',
  'Outline a 4-week prep plan for Full-Stack technical interviews',
  'Share polite strategies for discussing entry-level compensation',
];

const GUIDANCE_PANELS = [
  {
    title: 'Targeted Answer Refinement',
    description: 'Sharpens rough drafts for clarity, structure, and technical precision.',
    icon: MessageSquare,
    gradient: 'from-primary-500 to-violet-600',
  },
  {
    title: 'Domain-Specific Roadmaps',
    description: 'Guidance calibrated against your target role and interview timeline.',
    icon: Compass,
    gradient: 'from-secondary-500 to-accent-500',
  },
  {
    title: 'Negotiation & Offer Prep',
    description: 'Confident framing for HR conversations, expectations, and next steps.',
    icon: TrendingUp,
    gradient: 'from-accent-500 to-emerald-500',
  },
];

export default function CareerCoachPage() {
  const [draft, setDraft] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  const handlePromptClick = (prompt) => {
    setDraft(prompt);
    setSubmittedNote(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setSubmittedNote(true);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-primary-600 to-accent-500 p-6 sm:p-8 text-white shadow-soft-lg"
      >
        <div className="absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/15 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                AI Career Coach
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/30 border border-white/20 text-[11px] font-semibold">
                <Clock className="w-3 h-3" />
                Phase 10 Roadmap · UI Preview
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Your Personal AI Career Mentor Workspace
            </h1>
            <p className="text-sm sm:text-base text-white/85">
              Draft questions and explore coaching topics below. Real-time OpenAI mentoring responses connect in Phase 10.
            </p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center shrink-0">
            <Bot className="w-8 h-8 text-white" />
          </div>
        </div>
      </motion.section>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Interface Console */}
        <Card padding="none" className="lg:col-span-8 flex flex-col overflow-hidden min-h-[500px]">
          {/* Chat Header */}
          <div className="px-5 py-4 border-b border-grey-100 bg-lavender-50/70 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-brand text-white flex items-center justify-center shadow-primary-glow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-navy">SmartPrep Career Coach</h2>
                <p className="text-[11px] text-grey-500">Interactive chat preview · OpenAI pending</p>
              </div>
            </div>
            <Badge variant="primary" size="sm" dot>Preview Console</Badge>
          </div>

          {/* Chat Canvas */}
          <div className="flex-1 p-5 sm:p-6 space-y-5 bg-gradient-to-b from-lavender-50/40 to-white">
            {/* Coach Welcome Bubble */}
            <div className="flex items-start gap-3 max-w-xl">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary text-white flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="rounded-2xl rounded-tl-md bg-white border border-grey-200/90 shadow-soft-xs p-4 text-sm text-navy leading-relaxed space-y-2">
                <p className="font-semibold">Hi! Ready to sharpen your interview prep?</p>
                <p className="text-xs sm:text-sm text-grey-500">
                  When connected in Phase 10, I will review your rough answers, map role-specific roadmaps, and help with career strategy. Try picking a suggestion card below to preview your prompt.
                </p>
              </div>
            </div>

            {/* Prompt Suggestion Grid */}
            <div className="pt-2 space-y-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-grey-400 inline-flex items-center gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-primary-500" />
                Try a coaching prompt
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PROMPT_SUGGESTIONS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handlePromptClick(prompt)}
                    className="text-left p-3.5 rounded-2xl bg-lavender-100 border border-grey-200/80 hover:bg-white hover:border-primary-300 hover:shadow-soft-sm text-xs font-semibold text-navy transition-all leading-snug"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {submittedNote && (
              <div className="p-3.5 rounded-2xl bg-primary-50 border border-primary-200 text-xs text-navy flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                <span>
                  Prompt queued in UI preview. Live AI replies require the Phase 10 backend OpenAI integration—no simulated reply was generated.
                </span>
              </div>
            )}
          </div>

          {/* Chat Composer */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-grey-100 bg-white">
            <div className="flex items-center gap-2.5 bg-lavender-100 border border-grey-200 rounded-2xl p-2 focus-within:bg-white focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-500/15 transition-all">
              <input
                type="text"
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setSubmittedNote(false);
                }}
                placeholder="Write an interview question or answer draft..."
                className="flex-1 bg-transparent px-2.5 py-1.5 text-sm text-navy placeholder:text-grey-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Preview prompt"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-brand text-white text-xs font-bold shadow-primary-glow-sm hover:shadow-primary-glow transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Preview</span>
              </button>
            </div>
          </form>
        </Card>

        {/* Right Guidance & Recommendation Panel */}
        <div className="lg:col-span-4 space-y-4">
          {GUIDANCE_PANELS.map((panel) => {
            const Icon = panel.icon;
            return (
              <div
                key={panel.title}
                className="group rounded-2xl bg-white border border-grey-200/90 p-5 shadow-soft-sm hover:shadow-card-hover hover:border-primary-200 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${panel.gradient} text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-navy">{panel.title}</h3>
                    <p className="text-xs text-grey-500 mt-1 leading-relaxed">{panel.description}</p>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="rounded-2xl bg-gradient-dark p-5 text-white shadow-soft-md space-y-3">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Target className="w-4 h-4 text-accent-300" />
              Coaching Best Practices
            </h3>
            <ul className="space-y-2 text-xs text-navy-100">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-300 shrink-0 mt-0.5" />
                <span>Include the target role and seniority for tailored advice</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-300 shrink-0 mt-0.5" />
                <span>Share measurable project outcomes when refining bullets</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-300 shrink-0 mt-0.5" />
                <span>Focus on clarity and concise structure first</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
