import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { LANGUAGE_PRESETS, ORCHESTRATOR_STEPS } from '../data/dummyData';

const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
  // Navigation view: 'landing' | 'signin' | 'dashboard' | 'new-project' | 'orchestrator' | 'requirements' | 'architect' | 'development' | 'qa' | 'deliverables' | 'tech-stack'
  const [currentView, setCurrentView] = useState('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Project state — begins in the exact clean initial state shown in Screenshot 3
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [project, setProject] = useState({
    name: LANGUAGE_PRESETS.English.projectName,
    description: LANGUAGE_PRESETS.English.description,
    type: 'Web Application',
    language: 'English',
  });

  // Orchestrator pipeline state — defaults to Step 3 (Development Agent active) to match Screenshot 5
  const [orchestratorStep, setOrchestratorStep] = useState(3);
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);

  // QA review simulation state — defaults to Stage 1 ('Issue found') matching Screenshot 9
  // qaStage: 0=Review output, 1=Issue found, 2=Correction, 3=Re-check (passed)
  const [qaStage, setQaStage] = useState(1);
  const [qaAttempt, setQaAttempt] = useState(1);
  const [qaRunning, setQaRunning] = useState(false);
  const [qaResolved, setQaResolved] = useState(false);

  // Recent activities list
  const [activities, setActivities] = useState([
    'Workspace opened',
    'Five agents listed for this prototype',
    'Ready for a new project',
  ]);

  // Floating toast notification (matching Screenshot 10 bottom-right toast)
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Document preview modal
  const [previewDoc, setPreviewDoc] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3400);
  }, []);

  const navigateTo = useCallback((view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  }, []);

  // Auto-advance Orchestrator pipeline when running
  useEffect(() => {
    if (!isPipelineRunning) return;
    const timer = setInterval(() => {
      setOrchestratorStep((prev) => {
        if (prev >= ORCHESTRATOR_STEPS.length - 1) {
          setIsPipelineRunning(false);
          setActivities((old) => [
            'Final deliverables packaged for review',
            ...old.filter((a) => a !== 'Final deliverables packaged for review'),
          ].slice(0, 5));
          return prev;
        }
        const next = prev + 1;
        const stepLabels = {
          1: 'Requirements Agent drafted FR & NFR specs',
          2: 'Architect Agent created schema & UML',
          3: 'Development Agent prepared code preview',
          4: 'QA Agent identified 1 issue (QA-01)',
          5: 'Final deliverables packaged for review',
        };
        if (stepLabels[next]) {
          setActivities((old) => [
            stepLabels[next],
            ...old.filter((a) => a !== stepLabels[next]),
          ].slice(0, 5));
        }
        return next;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [isPipelineRunning]);

  // Submit a new project from Screen 4
  const submitProject = useCallback((formData) => {
    setProject(formData);
    setProjectSubmitted(true);
    setOrchestratorStep(0);
    setIsPipelineRunning(true);
    setQaStage(1);
    setQaResolved(false);
    setQaAttempt(1);
    setActivities([
      `Submitted "${formData.name}" (${formData.language})`,
      'Main Orchestrator started SDLC workflow',
      'Five agents assigned to project pipeline',
    ]);
    setCurrentView('orchestrator');
  }, []);

  // Start interactive QA Review -> Issue Found -> Correction -> Re-check loop
  const startQaReview = useCallback(() => {
    if (qaRunning) return;
    setQaRunning(true);
    setQaResolved(false);
    setQaStage(0);
    setQaAttempt(1);

    setTimeout(() => {
      setQaStage(1); // Issue found
    }, 950);

    setTimeout(() => {
      setQaStage(2); // Correction attempt 1
      setQaAttempt(1);
    }, 2200);

    setTimeout(() => {
      setQaStage(3); // Re-check passed
      setQaResolved(true);
      setQaRunning(false);
      setActivities((old) => [
        'QA-01 fixed in loans.py — all 4 tests passed',
        ...old.filter((a) => a !== 'QA-01 fixed in loans.py — all 4 tests passed'),
      ].slice(0, 5));
      showToast('QA re-check passed: QA-01 availability check added to loans.py.');
    }, 3650);
  }, [qaRunning, showToast]);

  const resetQaToSample = useCallback(() => {
    setQaRunning(false);
    setQaStage(1);
    setQaAttempt(1);
    setQaResolved(false);
  }, []);

  // Reset entire prototype back to clean Screenshot 3 state for FYP demo replays
  const resetDemo = useCallback(() => {
    setProjectSubmitted(false);
    setIsPipelineRunning(false);
    setOrchestratorStep(3);
    setQaRunning(false);
    setQaStage(1);
    setQaAttempt(1);
    setQaResolved(false);
    setActivities([
      'Workspace opened',
      'Five agents listed for this prototype',
      'Ready for a new project',
    ]);
    showToast('Prototype state reset to initial demo view.');
  }, [showToast]);

  const value = {
    currentView,
    navigateTo,
    mobileMenuOpen,
    setMobileMenuOpen,
    projectSubmitted,
    project,
    setProject,
    submitProject,
    orchestratorStep,
    setOrchestratorStep,
    isPipelineRunning,
    setIsPipelineRunning,
    qaStage,
    setQaStage,
    qaAttempt,
    qaRunning,
    qaResolved,
    startQaReview,
    resetQaToSample,
    activities,
    toast,
    showToast,
    previewDoc,
    setPreviewDoc,
    resetDemo,
  };

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProject() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProject must be used inside ProjectProvider');
  return ctx;
}
