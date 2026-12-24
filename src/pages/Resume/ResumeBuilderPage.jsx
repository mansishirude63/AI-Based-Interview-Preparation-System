import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  User,
  Briefcase,
  Code2,
  FolderGit2,
  Clock,
  Wand2,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Badge, Card, ProgressBar, TextInput } from '../../components/ui';

const SECTIONS = [
  { id: 'contact', label: 'Contact', icon: User },
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
];

const SUGGESTIONS = [
  {
    title: 'Quantify Your Impact',
    description: 'Pair action verbs with concrete outcomes (XYZ formula: Accomplished X by Y resulting in Z).',
    color: 'bg-primary-50 text-primary-600',
  },
  {
    title: 'Match Role Keywords',
    description: 'Align stack and domain terms cleanly with the target job description.',
    color: 'bg-secondary-50 text-secondary-600',
  },
  {
    title: 'Keep Layout ATS-Clean',
    description: 'Single-column structure with standard headings ensures reliable parsing.',
    color: 'bg-success-50 text-success-600',
  },
];

export default function ResumeBuilderPage() {
  const [activeSection, setActiveSection] = useState('contact');
  const [resume, setResume] = useState({
    fullName: '',
    headline: '',
    email: '',
    location: '',
    summary: '',
    experience: '',
    skills: '',
    projects: '',
  });

  const completedChecks = [
    resume.fullName.trim().length > 0,
    resume.summary.trim().length > 0,
    resume.experience.trim().length > 0,
    resume.skills.trim().length > 0,
    resume.projects.trim().length > 0,
  ];
  const completedCount = completedChecks.filter(Boolean).length;
  const completenessPct = Math.round((completedCount / 5) * 100);

  const updateField = (key, value) => {
    setResume((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-8">
      {/* Header Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-white border border-grey-200/90 shadow-soft-md"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-accent-500 to-secondary-500" />
        <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success" size="sm" icon={FileText}>Resume Builder &amp; ATS Optimizer</Badge>
              <Badge variant="neutral" size="sm" icon={Clock}>Phase 9 Roadmap · UI Preview</Badge>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Craft a Crisp, ATS-Friendly Resume
            </h1>
            <p className="text-sm text-grey-500 leading-relaxed">
              Preview your resume structure live using the section editor below. Automated ATS keyword parsing and PDF export connect in Phase 9.
            </p>
          </div>

          {/* Client-side Completeness Gauge */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-lavender-100 border border-grey-200/80 min-w-[240px]">
            <div className="relative w-16 h-16 rounded-full bg-white border-4 border-primary-100 flex items-center justify-center shadow-soft-xs shrink-0">
              <span className="text-sm font-extrabold text-primary-700 font-mono">{completenessPct}%</span>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-bold text-navy">Draft Completeness</p>
              <p className="text-[11px] text-grey-500">{completedCount} of 5 sections started</p>
              <Badge variant="cyan" size="sm">ATS Engine Pending</Badge>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Main Split: Editor + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Section Editor */}
        <div className="lg:col-span-7 space-y-5">
          {/* Section Switcher Pills */}
          <div className="bg-white rounded-2xl border border-grey-200/90 p-2 shadow-soft-xs flex items-center gap-1.5 overflow-x-auto">
            {SECTIONS.map((sec) => {
              const Icon = sec.icon;
              const active = activeSection === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSection(sec.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? 'bg-gradient-brand text-white shadow-primary-glow-sm'
                      : 'text-grey-600 hover:bg-lavender-100 hover:text-navy'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {sec.label}
                </button>
              );
            })}
          </div>

          <Card className="p-6 space-y-4">
            {activeSection === 'contact' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput
                  label="Full Name"
                  placeholder="e.g. Dhruv Patil"
                  value={resume.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                />
                <TextInput
                  label="Target Headline"
                  placeholder="e.g. Full-Stack Software Engineer"
                  value={resume.headline}
                  onChange={(e) => updateField('headline', e.target.value)}
                />
                <TextInput
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  value={resume.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                <TextInput
                  label="Location"
                  placeholder="City, Country"
                  value={resume.location}
                  onChange={(e) => updateField('location', e.target.value)}
                />
              </div>
            )}

            {activeSection === 'summary' && (
              <div className="space-y-2">
                <label htmlFor="res-summary" className="block text-xs font-semibold text-navy uppercase tracking-wider">
                  Professional Summary
                </label>
                <textarea
                  id="res-summary"
                  rows={5}
                  value={resume.summary}
                  onChange={(e) => updateField('summary', e.target.value)}
                  placeholder="Write 2–3 concise sentences highlighting your core strengths, stack, and goals..."
                  className="w-full rounded-xl bg-lavender-100 border border-grey-200 p-3.5 text-sm text-navy placeholder:text-grey-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 resize-none"
                />
              </div>
            )}

            {activeSection === 'experience' && (
              <div className="space-y-2">
                <label htmlFor="res-exp" className="block text-xs font-semibold text-navy uppercase tracking-wider">
                  Experience &amp; Internships
                </label>
                <textarea
                  id="res-exp"
                  rows={5}
                  value={resume.experience}
                  onChange={(e) => updateField('experience', e.target.value)}
                  placeholder="Role — Company (Dates)&#10;• Built ... resulting in ..."
                  className="w-full rounded-xl bg-lavender-100 border border-grey-200 p-3.5 text-sm text-navy placeholder:text-grey-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 resize-none"
                />
              </div>
            )}

            {activeSection === 'skills' && (
              <div className="space-y-2">
                <label htmlFor="res-skills" className="block text-xs font-semibold text-navy uppercase tracking-wider">
                  Technical Skills
                </label>
                <textarea
                  id="res-skills"
                  rows={4}
                  value={resume.skills}
                  onChange={(e) => updateField('skills', e.target.value)}
                  placeholder="e.g. React, JavaScript, Node.js, Express, MongoDB, Git, Tailwind CSS"
                  className="w-full rounded-xl bg-lavender-100 border border-grey-200 p-3.5 text-sm text-navy placeholder:text-grey-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 resize-none"
                />
              </div>
            )}

            {activeSection === 'projects' && (
              <div className="space-y-2">
                <label htmlFor="res-proj" className="block text-xs font-semibold text-navy uppercase tracking-wider">
                  Key Projects
                </label>
                <textarea
                  id="res-proj"
                  rows={5}
                  value={resume.projects}
                  onChange={(e) => updateField('projects', e.target.value)}
                  placeholder="Project Name — Tech Stack&#10;• Highlight architecture, problem solved, and outcome..."
                  className="w-full rounded-xl bg-lavender-100 border border-grey-200 p-3.5 text-sm text-navy placeholder:text-grey-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 resize-none"
                />
              </div>
            )}

            <div className="pt-3 border-t border-grey-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-grey-500">
              <span className="inline-flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-primary-500" />
                Draft stays local in your browser during preview
              </span>
              <span className="font-semibold text-primary-600">PDF Export: Phase 9</span>
            </div>
          </Card>

          {/* Improvement Suggestions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SUGGESTIONS.map((item) => (
              <div key={item.title} className="rounded-2xl bg-white border border-grey-200/90 p-4 shadow-soft-xs space-y-2">
                <span className={`w-8 h-8 rounded-xl inline-flex items-center justify-center ${item.color}`}>
                  <Sparkles className="w-4 h-4" />
                </span>
                <h3 className="text-xs font-bold text-navy">{item.title}</h3>
                <p className="text-[11px] text-grey-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Live Resume Sheet Preview + ATS Panel */}
        <div className="lg:col-span-5 space-y-5">
          {/* Paper Sheet Preview */}
          <div className="rounded-2xl bg-white border border-grey-200 shadow-soft-lg p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-grey-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-grey-400">
                Live Sheet Preview
              </span>
              <Badge variant="outline" size="sm">Single-Page ATS</Badge>
            </div>

            <div className="space-y-4 text-navy min-h-[270px]">
              <div className="border-b border-grey-200 pb-3">
                <h3 className="text-lg font-extrabold tracking-tight">
                  {resume.fullName || 'Your Name'}
                </h3>
                <p className="text-xs font-semibold text-primary-600">
                  {resume.headline || 'Target Role Headline'}
                </p>
                <p className="text-[11px] text-grey-500 mt-1">
                  {[resume.email || 'email@example.com', resume.location || 'Location'].join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-grey-400 mb-1">Summary</h4>
                <p className="text-xs text-grey-600 leading-relaxed whitespace-pre-line">
                  {resume.summary || 'Add a concise professional summary to preview it here.'}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-grey-400 mb-1">Experience</h4>
                <p className="text-xs text-grey-600 leading-relaxed whitespace-pre-line">
                  {resume.experience || 'Add your experience bullets in the editor.'}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-grey-400 mb-1">Skills</h4>
                <p className="text-xs text-grey-600 leading-relaxed">
                  {resume.skills || 'List your technical skills separated by commas.'}
                </p>
              </div>

              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-wider text-grey-400 mb-1">Projects</h4>
                <p className="text-xs text-grey-600 leading-relaxed whitespace-pre-line">
                  {resume.projects || 'Highlight key projects and measurable outcomes.'}
                </p>
              </div>
            </div>
          </div>

          {/* ATS Checklist Panel */}
          <Card className="p-5 space-y-3 bg-gradient-to-br from-lavender-100 to-white">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-navy flex items-center gap-2">
                <Target className="w-4 h-4 text-secondary-600" />
                ATS Audit Readiness
              </h3>
              <ShieldCheck className="w-4 h-4 text-success-500" />
            </div>
            <ProgressBar label="Draft Section Progress" value={completenessPct} size="sm" variant="primary" />
            <p className="text-[11px] text-grey-500 leading-relaxed">
              Automated keyword match scoring against uploaded PDF/Word resumes and job descriptions will be enabled in Phase 9.
            </p>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-success-700">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Standard ATS-readable headings active
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
