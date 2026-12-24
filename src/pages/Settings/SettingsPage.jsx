import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  User,
  Mic,
  Video,
  Bell,
  Accessibility,
  Clock,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Card, TextInput, SelectInput, PrimaryButton } from '../../components/ui';

const TABS = [
  { id: 'profile', label: 'Profile & Account', icon: User },
  { id: 'devices', label: 'Audio & Video', icon: Mic },
  { id: 'preferences', label: 'Accessibility', icon: Accessibility },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

function ToggleRow({ title, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-lavender-100 border border-grey-200/80">
      <div>
        <p className="text-sm font-bold text-navy">{title}</p>
        <p className="text-xs text-grey-500 mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${
          checked ? 'bg-gradient-brand' : 'bg-grey-300'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [savedBanner, setSavedBanner] = useState(false);

  const [profile, setProfile] = useState({
    fullName: 'Dhruv Patil',
    email: '',
    targetRole: 'fullstack',
    bio: '',
  });

  const [toggles, setToggles] = useState({
    noiseSuppression: true,
    autoGain: true,
    webcamPreview: false,
    highContrast: false,
    reducedMotion: false,
    largeText: false,
    sessionReminders: true,
    weeklyDigest: false,
    rubricAlerts: true,
  });

  const setToggle = (key, value) => {
    setToggles((prev) => ({ ...prev, [key]: value }));
    setSavedBanner(false);
  };

  const handleSave = () => {
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2600);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-3xl bg-white border border-grey-200/90 shadow-soft-sm"
      >
        <div className="h-1.5 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500" />
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-brand text-white flex items-center justify-center shadow-primary-glow-sm shrink-0">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
                  Settings &amp; Preferences
                </h1>
                <Badge variant="neutral" size="sm" icon={Clock}>Phase 3 Roadmap · Local Preview</Badge>
              </div>
              <p className="text-sm text-grey-500 mt-0.5">
                Configure profile details, audio/video peripherals, accessibility, and notification options.
              </p>
            </div>
          </div>

          {savedBanner && (
            <Badge variant="success" size="md" icon={CheckCircle2}>
              Saved locally (preview)
            </Badge>
          )}
        </div>
      </motion.section>

      {/* Sidebar Tabs + Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Nav Card */}
        <Card padding="sm" className="lg:col-span-3 space-y-1 self-start">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? 'bg-gradient-brand text-white shadow-primary-glow-sm'
                    : 'text-grey-600 hover:bg-lavender-100 hover:text-navy'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <div className="pt-3 mt-3 border-t border-grey-100 px-2 pb-1">
            <div className="p-3 rounded-xl bg-lavender-100 text-[11px] text-grey-500 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-primary-500 shrink-0 mt-0.5" />
              <span>Settings update local UI state only until Phase 3 backend sync.</span>
            </div>
          </div>
        </Card>

        {/* Right Panel */}
        <Card className="lg:col-span-9 p-6 sm:p-7 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="flex items-center gap-4 pb-5 border-b border-grey-100">
                <div className="w-16 h-16 rounded-2xl bg-gradient-brand text-white text-xl font-extrabold flex items-center justify-center shadow-primary-glow-sm">
                  DP
                </div>
                <div>
                  <h2 className="text-lg font-bold text-navy">{profile.fullName || 'Candidate'}</h2>
                  <p className="text-xs text-grey-500">Candidate · Final Year</p>
                  <Badge variant="primary" size="sm" className="mt-1.5">Local Profile</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextInput
                  label="Full Name"
                  value={profile.fullName}
                  onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                />
                <TextInput
                  label="Email Address"
                  type="email"
                  placeholder="candidate@example.com"
                  value={profile.email}
                  onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                />
              </div>

              <SelectInput
                label="Primary Target Role"
                value={profile.targetRole}
                onChange={(e) => setProfile((p) => ({ ...p, targetRole: e.target.value }))}
                options={[
                  { value: 'frontend', label: 'Frontend Engineer' },
                  { value: 'backend', label: 'Backend Engineer' },
                  { value: 'fullstack', label: 'Full-Stack Developer' },
                  { value: 'devops', label: 'DevOps & Cloud Engineer' },
                ]}
              />

              <div className="space-y-1.5">
                <label htmlFor="profile-bio" className="block text-xs font-semibold text-navy uppercase tracking-wider">
                  Preparation Goal
                </label>
                <textarea
                  id="profile-bio"
                  rows={3}
                  value={profile.bio}
                  onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                  placeholder="Summarize your interview preparation goal..."
                  className="w-full rounded-xl bg-lavender-100 border border-grey-200 p-3 text-sm text-navy placeholder:text-grey-400 focus:outline-none focus:bg-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/15 resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === 'devices' && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-bold text-navy">Audio &amp; Video Peripherals</h2>
                <p className="text-xs text-grey-500">Prepare microphone and camera settings for mock interviews</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SelectInput
                  label="Microphone Input"
                  options={[
                    { value: 'default', label: 'System Default Microphone' },
                    { value: 'headset', label: 'Headset / External Mic' },
                  ]}
                />
                <SelectInput
                  label="Webcam Resolution"
                  options={[
                    { value: '720p', label: 'HD 720p (Balanced)' },
                    { value: '1080p', label: 'Full HD 1080p' },
                  ]}
                />
              </div>

              <div className="space-y-3">
                <ToggleRow
                  title="Noise Suppression"
                  description="Reduce background room noise during voice interviews."
                  checked={toggles.noiseSuppression}
                  onChange={(val) => setToggle('noiseSuppression', val)}
                />
                <ToggleRow
                  title="Automatic Gain Calibration"
                  description="Balance microphone input level automatically."
                  checked={toggles.autoGain}
                  onChange={(val) => setToggle('autoGain', val)}
                />
                <ToggleRow
                  title="Webcam Preview Box"
                  description="Show self-view tile when entering video mode."
                  checked={toggles.webcamPreview}
                  onChange={(val) => setToggle('webcamPreview', val)}
                />
              </div>

              <div className="p-4 rounded-2xl bg-gradient-dark text-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-accent-300">
                    <Video className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">Live Hardware Stream Test</p>
                    <p className="text-xs text-navy-300">Browser media check connects during Phase 3</p>
                  </div>
                </div>
                <Badge variant="cyan" size="sm">Preview</Badge>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-navy">Accessibility Options</h2>
                <p className="text-xs text-grey-500">Adjust visual clarity and motion preferences</p>
              </div>

              <ToggleRow
                title="High-Contrast Mode"
                description="Increase border and text contrast across study cards."
                checked={toggles.highContrast}
                onChange={(val) => setToggle('highContrast', val)}
              />
              <ToggleRow
                title="Reduced Motion"
                description="Minimize card transitions and looping animations."
                checked={toggles.reducedMotion}
                onChange={(val) => setToggle('reducedMotion', val)}
              />
              <ToggleRow
                title="Larger Typography"
                description="Increase base text scale for comfortable reading."
                checked={toggles.largeText}
                onChange={(val) => setToggle('largeText', val)}
              />
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-navy">Notification Preferences</h2>
                <p className="text-xs text-grey-500">Choose which reminders you want once connected</p>
              </div>

              <ToggleRow
                title="Practice Session Reminders"
                description="Gentle prompts to maintain your interview prep routine."
                checked={toggles.sessionReminders}
                onChange={(val) => setToggle('sessionReminders', val)}
              />
              <ToggleRow
                title="Weekly Progress Digest"
                description="Summary of completed quizzes and focus areas."
                checked={toggles.weeklyDigest}
                onChange={(val) => setToggle('weeklyDigest', val)}
              />
              <ToggleRow
                title="Rubric & Feedback Alerts"
                description="Notify when mock interview evaluations are ready."
                checked={toggles.rubricAlerts}
                onChange={(val) => setToggle('rubricAlerts', val)}
              />
            </div>
          )}

          <div className="pt-4 border-t border-grey-100 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-grey-500">
              Preview only — backend persistence connects in Phase 3.
            </span>
            <PrimaryButton size="sm" icon={CheckCircle2} onClick={handleSave}>
              Save Preview Preferences
            </PrimaryButton>
          </div>
        </Card>
      </div>
    </div>
  );
}
