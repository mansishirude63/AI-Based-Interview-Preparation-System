import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Layers,
  CheckCircle2,
  Palette,
  LayoutDashboard,
  Clock,
} from 'lucide-react';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  Badge,
  ProgressBar,
  PrimaryButton,
  SecondaryButton,
} from '../../components/ui';

export default function ModulePlaceholder({
  title = 'Module Title',
  subtitle = 'Module Description',
  icon: Icon = Layers,
  phase = 'Planned Phase',
  features = [],
  metricLabel = 'UI Architecture',
  metricValue = 75,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6 max-w-6xl mx-auto"
    >
      {/* Top Gradient Header Card */}
      <div className="relative overflow-hidden bg-white rounded-3xl border border-grey-200/90 p-6 sm:p-8 shadow-soft-sm">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-primary" />
        <div className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-primary-100/50 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center text-white shadow-primary-glow-sm shrink-0">
              <Icon className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
                  {title}
                </h1>
                <Badge variant="primary" size="sm" dot>
                  {phase}
                </Badge>
              </div>
              <p className="text-sm text-grey-500 max-w-2xl leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link to="/dashboard">
              <SecondaryButton size="sm" icon={ArrowLeft}>
                Dashboard
              </SecondaryButton>
            </Link>
            <Link to="/design-system">
              <SecondaryButton size="sm" icon={Palette}>
                Design System
              </SecondaryButton>
            </Link>
          </div>
        </div>
      </div>

      {/* Concise Status Notice */}
      <div className="p-4 sm:p-5 bg-primary-50/70 border border-primary-200/80 rounded-2xl flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-xl bg-white border border-primary-200 flex items-center justify-center text-primary-600 shrink-0 shadow-soft-xs">
          <Clock className="w-4 h-4" />
        </div>
        <div className="text-xs sm:text-sm text-navy space-y-0.5">
          <span className="font-bold block">Module Preview — Backend Integration Pending</span>
          <p className="text-grey-600 leading-relaxed">
            The interface and routing for this module are ready. Live API and AI connections
            will be enabled in the upcoming development phase.
          </p>
        </div>
      </div>

      {/* Capabilities & Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Planned Capabilities</CardTitle>
              <CardDescription>Key workflows designed for this workspace.</CardDescription>
            </div>
            <Badge variant="cyan" size="sm">Roadmap</Badge>
          </CardHeader>

          <div className="grid grid-cols-1 gap-3 pt-1">
            {features.length > 0 ? (
              features.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-lavender-100 border border-grey-200/80 rounded-2xl flex items-start gap-3 hover:bg-white hover:border-primary-200 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-success-50 text-success-600 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-navy block">{item.title}</span>
                    <span className="text-grey-500 text-xs sm:text-sm">{item.description}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-sm text-grey-500">Module specifications are being prepared.</div>
            )}
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div className="space-y-5">
            <CardHeader className="mb-0">
              <CardTitle>Module Status</CardTitle>
              <Badge variant="dark" size="sm">Active UI</Badge>
            </CardHeader>

            <ProgressBar
              label={metricLabel}
              value={metricValue}
              size="md"
              variant="primary"
            />

            <div className="p-4 bg-lavender-100 border border-grey-200/80 rounded-2xl space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-grey-500">Frontend UI</span>
                <Badge variant="success" size="sm" dot>Ready</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-grey-500">Routing</span>
                <Badge variant="primary" size="sm">Connected</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-grey-500">API Integration</span>
                <span className="font-semibold text-grey-600">Planned</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-grey-500">AI Evaluation</span>
                <span className="font-semibold text-grey-600">Planned</span>
              </div>
            </div>
          </div>

          <CardFooter>
            <Link to="/dashboard" className="w-full">
              <PrimaryButton size="sm" icon={LayoutDashboard} className="w-full">
                Back to Dashboard
              </PrimaryButton>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </motion.div>
  );
}
