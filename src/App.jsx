import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { ToastContainer, Slide } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { MotionConfig, motion } from 'framer-motion';
import { ProjectProvider, useProject } from './context/ProjectContext';
import AppShell from './components/layout/AppShell';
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

  // Initialize AOS once with reliable reveal settings
  useEffect(() => {
    AOS.init({
      duration: 560,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
      offset: 12,
    });
  }, []);

  // Because route swaps mount immediately (no mode="wait" exit delay),
  // refresh AOS right after React commits the new screen DOM
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    let raf2;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        AOS.refreshHard();
      });
    });
    const fallbackTimer = setTimeout(() => {
      AOS.refreshHard();
    }, 180);

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      clearTimeout(fallbackTimer);
    };
  }, [currentView]);

  if (currentView === 'landing') {
    return (
      <motion.div
        key="landing"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.28 }}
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
        transition={{ duration: 0.25 }}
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

  return <AppShell>{renderWorkspaceView()}</AppShell>;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectProvider>
        <DevCrewRouter />
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          transition={Slide}
          theme="dark"
          limit={3}
        />
        <DocumentPreviewModal />
      </ProjectProvider>
    </MotionConfig>
  );
}
