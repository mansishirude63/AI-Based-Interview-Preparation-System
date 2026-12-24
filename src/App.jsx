// =============================================
// frontend/src/App.jsx
// Root application component & routing structure
// =============================================

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layout & Public Pages (Finalized — do not alter)
import { AppLayout } from './components/layout/AppLayout.jsx';
import LandingPage from './pages/Landing/LandingPage.jsx';
import DesignSystemPage from './pages/DesignSystem/DesignSystemPage.jsx';
import DashboardPage from './pages/Dashboard/DashboardPage.jsx';

// Dedicated Internal Module Pages
import LearningHubPage from './pages/Learning/LearningHubPage.jsx';
import PracticeZonePage from './pages/Practice/PracticeZonePage.jsx';
import TechnicalQuizPage from './pages/TechnicalQuiz/TechnicalQuizPage.jsx';
import MockInterviewPage from './pages/MockInterview/MockInterviewPage.jsx';
import CareerCoachPage from './pages/CareerCoach/CareerCoachPage.jsx';
import ResumeBuilderPage from './pages/Resume/ResumeBuilderPage.jsx';
import JobPreparationPage from './pages/JobPreparation/JobPreparationPage.jsx';
import PerformanceAnalyticsPage from './pages/Performance/PerformanceAnalyticsPage.jsx';
import SettingsPage from './pages/Settings/SettingsPage.jsx';
import AdminPanelPage from './pages/Admin/AdminPanelPage.jsx';

function App() {
  return (
    <Routes>
      {/* 1. Public Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* 2. UI Design System Showcase */}
      <Route path="/design-system" element={<DesignSystemPage />} />

      {/* 3. Main Application with Collapsible Dark Sidebar & Header */}
      <Route element={<AppLayout />}>
        {/* Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Learning Hub */}
        <Route path="/learning" element={<LearningHubPage />} />

        {/* Practice Zone */}
        <Route path="/practice" element={<PracticeZonePage />} />

        {/* Technical Tests */}
        <Route path="/quiz" element={<TechnicalQuizPage />} />

        {/* AI Mock Interviews */}
        <Route path="/mock-interview" element={<MockInterviewPage />} />

        {/* AI Mock Interviews sub-routes */}
        <Route path="/interview/text" element={<Navigate to="/mock-interview" replace />} />
        <Route path="/interview/voice" element={<Navigate to="/mock-interview" replace />} />
        <Route path="/interview/video" element={<Navigate to="/mock-interview" replace />} />

        {/* AI Career Coach */}
        <Route path="/career-coach" element={<CareerCoachPage />} />

        {/* Resume Builder */}
        <Route path="/resume" element={<ResumeBuilderPage />} />

        {/* Job Preparation */}
        <Route path="/jobs" element={<JobPreparationPage />} />

        {/* Performance Analytics */}
        <Route path="/performance" element={<PerformanceAnalyticsPage />} />

        {/* Settings */}
        <Route path="/settings" element={<SettingsPage />} />

        {/* Admin Console */}
        <Route path="/admin" element={<AdminPanelPage />} />
      </Route>

      {/* 4. Public Auth Placeholders */}
      <Route path="/login" element={<Navigate to="/dashboard" replace />} />
      <Route path="/register" element={<Navigate to="/dashboard" replace />} />

      {/* 5. 404 Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
