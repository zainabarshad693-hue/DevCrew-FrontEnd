import React from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { ProjectProvider, useProject } from './context/ProjectContext';
import AppShell from './components/layout/AppShell';
import ToastNotification from './components/common/ToastNotification';
import DocumentPreviewModal from './components/common/DocumentPreviewModal';

import LandingPage from './pages/LandingPage';
import SignInPage from './pages/SignInPage';
import DashboardPage from './pages/DashboardPage';
import CreateProjectPage from './pages/CreateProjectPage';
import OrchestratorPage from './pages/OrchestratorPage';
import RequirementsPage from './pages/RequirementsPage';
import ArchitectPage from './pages/ArchitectPage';
import DevelopmentPage from './pages/DevelopmentPage';
import QualityAssurancePage from './pages/QualityAssurancePage';
import DeliverablesPage from './pages/DeliverablesPage';
import TechStackPage from './pages/TechStackPage';

function DevCrewRouter() {
  const { currentView } = useProject();

  if (currentView === 'landing') {
    return (
      <motion.div
        key="landing"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <LandingPage />
      </motion.div>
    );
  }

  if (currentView === 'signin') {
    return (
      <motion.div
        key="signin"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
      >
        <SignInPage />
      </motion.div>
    );
  }

  const renderWorkspaceView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardPage />;
      case 'new-project':
        return <CreateProjectPage />;
      case 'orchestrator':
        return <OrchestratorPage />;
      case 'requirements':
        return <RequirementsPage />;
      case 'architect':
        return <ArchitectPage />;
      case 'development':
        return <DevelopmentPage />;
      case 'qa':
        return <QualityAssurancePage />;
      case 'deliverables':
        return <DeliverablesPage />;
      case 'tech-stack':
        return <TechStackPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <motion.div
      key="workspace"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <AppShell>{renderWorkspaceView()}</AppShell>
    </motion.div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectProvider>
        <AnimatePresence mode="wait">
          <DevCrewRouter />
        </AnimatePresence>
        <ToastNotification />
        <DocumentPreviewModal />
      </ProjectProvider>
    </MotionConfig>
  );
}
