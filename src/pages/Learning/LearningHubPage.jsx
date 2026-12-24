import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Code2,
  Database,
  Layers,
  Network,
  Cpu,
  Globe,
  Sparkles,
  Terminal,
  ArrowRight,
  Clock,
  Filter,
} from 'lucide-react';
import { Badge, Card, ProgressBar, SearchInput } from '../../components/ui';

const CATEGORIES = ['All', 'DSA', 'System Design', 'Frontend', 'Backend', 'Databases'];

const LEARNING_TRACKS = [
  {
    id: 'arrays',
    title: 'Arrays, Strings & Hashing',
    category: 'DSA',
    level: 'Core',
    levelVariant: 'primary',
    icon: Layers,
    gradient: 'from-primary-500 to-violet-600',
    softBg: 'bg-primary-50 text-primary-600 border-primary-200/70',
    topics: ['Two Pointers', 'Sliding Window', 'Prefix Sums', 'Hash Maps'],
    duration: 'Conceptual Guide',
  },
  {
    id: 'trees',
    title: 'Trees, Graphs & Traversal',
    category: 'DSA',
    level: 'Intermediate',
    levelVariant: 'secondary',
    icon: Network,
    gradient: 'from-secondary-500 to-accent-500',
    softBg: 'bg-secondary-50 text-secondary-600 border-secondary-200/70',
    topics: ['BFS & DFS', 'Binary Search Trees', 'Shortest Path', 'Topological Sort'],
    duration: 'Conceptual Guide',
  },
  {
    id: 'sysdesign',
    title: 'System Design Foundations',
    category: 'System Design',
    level: 'Advanced',
    levelVariant: 'dark',
    icon: Cpu,
    gradient: 'from-navy-800 to-primary-700',
    softBg: 'bg-lavender-200 text-navy border-grey-300/70',
    topics: ['Load Balancing', 'Caching Layers', 'Message Queues', 'Rate Limiting'],
    duration: 'Architecture Track',
  },
  {
    id: 'react',
    title: 'React & Modern Frontend',
    category: 'Frontend',
    level: 'Core',
    levelVariant: 'cyan',
    icon: Globe,
    gradient: 'from-accent-500 to-secondary-500',
    softBg: 'bg-accent-50 text-accent-600 border-accent-200/70',
    topics: ['Hooks & Context', 'Reconciliation', 'State Patterns', 'Web Performance'],
    duration: 'Framework Track',
  },
  {
    id: 'node',
    title: 'Node.js & REST APIs',
    category: 'Backend',
    level: 'Core',
    levelVariant: 'primary',
    icon: Terminal,
    gradient: 'from-violet-600 to-primary-500',
    softBg: 'bg-primary-50 text-primary-600 border-primary-200/70',
    topics: ['Express Middleware', 'JWT Auth', 'Error Handling', 'API Security'],
    duration: 'Backend Track',
  },
  {
    id: 'db',
    title: 'Databases & Query Tuning',
    category: 'Databases',
    level: 'Intermediate',
    levelVariant: 'success',
    icon: Database,
    gradient: 'from-emerald-500 to-accent-500',
    softBg: 'bg-success-50 text-success-600 border-success-200/70',
    topics: ['Indexing Basics', 'MongoDB Aggregations', 'ACID & CAP', 'Schema Design'],
    duration: 'Data Track',
  },
];

const RECOMMENDED_TOPICS = [
  { id: 'r1', title: 'Big-O Complexity Cheat Sheet', track: 'DSA', icon: Code2, color: 'bg-primary-50 text-primary-600' },
  { id: 'r2', title: 'Interactive Code Sandbox Preview', track: 'Frontend', icon: Terminal, color: 'bg-accent-50 text-accent-600' },
  { id: 'r3', title: 'Designing a Scalable URL Shortener', track: 'System Design', icon: Cpu, color: 'bg-secondary-50 text-secondary-600' },
  { id: 'r4', title: 'REST vs GraphQL Trade-offs', track: 'Backend', icon: Layers, color: 'bg-success-50 text-success-600' },
];

export default function LearningHubPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarked, setBookmarked] = useState([]);
  const [reviewed, setReviewed] = useState([]);

  const toggleBookmark = (id) => {
    setBookmarked((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const toggleReviewed = (id) => {
    setReviewed((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const filteredTracks = LEARNING_TRACKS.filter((track) => {
    const matchesCategory = selectedCategory === 'All' || track.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      track.title.toLowerCase().includes(q) ||
      track.topics.some((t) => t.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  const completionPct = Math.round((reviewed.length / LEARNING_TRACKS.length) * 100);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 via-secondary-500 to-accent-500 p-6 sm:p-8 text-white shadow-soft-lg"
      >
        <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-white/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 left-1/4 w-72 h-72 rounded-full bg-accent-300/25 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 backdrop-blur-sm text-xs font-semibold">
                <BookOpen className="w-3.5 h-3.5" />
                Learning Hub
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy/30 border border-white/20 text-[11px] font-semibold text-white/90">
                <Clock className="w-3 h-3" />
                Phase 4 Roadmap · UI Preview
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Master Core Concepts With Structured Guides
            </h1>
            <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
              Explore topic taxonomies across Data Structures, Algorithms, System Design, React, and Node.js. Bookmark modules and mark guides reviewed in this session.
            </p>
          </div>

          {/* Local Progress Summary Glass Widget */}
          <div className="lg:col-span-4 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 p-5 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-white/80">
                Session Progress
              </span>
              <span className="text-lg font-extrabold font-mono">{completionPct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white/20 overflow-hidden">
              <motion.div
                animate={{ width: `${completionPct}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs">
              <div className="rounded-xl bg-white/15 px-3 py-2">
                <span className="text-white/75 block text-[10px] uppercase tracking-wider">Reviewed</span>
                <span className="font-bold text-sm">{reviewed.length} / {LEARNING_TRACKS.length}</span>
              </div>
              <div className="rounded-xl bg-white/15 px-3 py-2">
                <span className="text-white/75 block text-[10px] uppercase tracking-wider">Bookmarked</span>
                <span className="font-bold text-sm">{bookmarked.length} saved</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Search & Category Filter Bar */}
      <div className="bg-white rounded-2xl border border-grey-200/90 p-4 shadow-soft-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="w-full lg:max-w-sm">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery('')}
            placeholder="Search topics, e.g. Trees, React, JWT..."
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          <Filter className="w-4 h-4 text-grey-400 shrink-0 mr-1" />
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-gradient-brand text-white shadow-primary-glow-sm'
                    : 'bg-lavender-100 text-grey-600 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Track Cards Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredTracks.map((track, idx) => {
            const Icon = track.icon;
            const isBookmarked = bookmarked.includes(track.id);
            const isReviewed = reviewed.includes(track.id);
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className={`group relative overflow-hidden rounded-2xl bg-white border transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover flex flex-col justify-between ${
                  isReviewed ? 'border-success-200 ring-1 ring-success-100' : 'border-grey-200/90'
                }`}
              >
                {/* Colorful top accent bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${track.gradient}`} />

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${track.gradient} text-white flex items-center justify-center shadow-soft-sm group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant={track.levelVariant} size="sm">{track.level}</Badge>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(track.id)}
                        aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark track'}
                        className={`p-2 rounded-xl border transition-colors ${
                          isBookmarked
                            ? 'bg-primary-50 border-primary-200 text-primary-600'
                            : 'bg-lavender-50 border-grey-200 text-grey-400 hover:text-primary-600'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-grey-400">
                    {track.category} · {track.duration}
                  </span>
                  <h3 className="text-base font-bold text-navy mt-1 group-hover:text-primary-700 transition-colors">
                    {track.title}
                  </h3>

                  {/* Topic chips */}
                  <div className="flex flex-wrap gap-1.5 mt-3.5">
                    {track.topics.map((topic) => (
                      <span
                        key={topic}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-lavender-100 text-grey-600 border border-grey-200/70"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-grey-100 flex items-center justify-between gap-2">
                    <div className="flex-1 max-w-[140px]">
                      <ProgressBar
                        value={isReviewed ? 100 : 0}
                        size="sm"
                        showValue={false}
                        variant={isReviewed ? 'success' : 'primary'}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleReviewed(track.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        isReviewed
                          ? 'bg-success-50 text-success-700 border border-success-200'
                          : 'bg-lavender-100 text-navy hover:bg-primary-50 hover:text-primary-700 border border-grey-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {filteredTracks.length === 0 && (
            <div className="sm:col-span-2 bg-white border border-dashed border-primary-200 rounded-2xl p-10 text-center">
              <p className="text-sm font-bold text-navy">No matching study guides</p>
              <p className="text-xs text-grey-500 mt-1">Try clearing your search or selecting another category.</p>
            </div>
          )}
        </div>

        {/* Right Sidebar: Recommended + Capabilities */}
        <div className="lg:col-span-4 space-y-5">
          <Card className="border-t-2 border-t-primary-500">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-navy">Recommended Topics</h2>
                <p className="text-xs text-grey-500">High-impact guides queued for Phase 4</p>
              </div>
              <Sparkles className="w-5 h-5 text-primary-500" />
            </div>

            <div className="space-y-2.5">
              {RECOMMENDED_TOPICS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-lavender-100 border border-grey-200/70 hover:bg-white hover:border-primary-200 transition-colors"
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-navy truncate">{item.title}</p>
                      <span className="text-[10px] font-medium text-grey-500">{item.track}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-grey-400 shrink-0" />
                  </div>
                );
              })}
            </div>
          </Card>

          <div className="rounded-2xl bg-gradient-dark p-5 text-white shadow-soft-md space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-accent-300">
                <Code2 className="w-4 h-4" />
              </span>
              <div>
                <h3 className="text-sm font-bold">Planned Hub Capabilities</h3>
                <p className="text-[11px] text-navy-300">Synced with backend in Phase 4</p>
              </div>
            </div>
            <ul className="space-y-2 text-xs text-navy-100">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-300 shrink-0 mt-0.5" />
                <span>Categorized Topic Taxonomy (DSA, System Design, React, Node.js)</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-300 shrink-0 mt-0.5" />
                <span>Embedded interactive code sandboxes for experimentation</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-300 shrink-0 mt-0.5" />
                <span>Persistent bookmarking and spaced-repetition tracking</span>
              </li>
            </ul>
            <p className="text-[10px] text-navy-300 pt-2 border-t border-white/10">
              Bookmarks &amp; reviewed toggles above are local UI preview state only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
