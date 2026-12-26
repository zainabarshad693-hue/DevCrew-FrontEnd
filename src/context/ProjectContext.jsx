import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'react-toastify';
import { LANGUAGE_PRESETS, ORCHESTRATOR_STEPS } from '../data/dummyData';

const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
  const [currentView, setCurrentView] = useState('landing');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active file in Development Agent IDE (allows direct jump from QA -> loans.py)
  const [selectedCodeFile, setSelectedCodeFile] = useState('app/routes/books.py');

  // Project state — begins in the clean initial state shown in Screenshot 3
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [project, setProject] = useState({
    name: LANGUAGE_PRESETS.English.projectName,
    description: LANGUAGE_PRESETS.English.description,
    type: 'Web Application',
    language: 'English',
  });

  // Orchestrator pipeline state — defaults to Step 3 (Development Agent active)
  const [orchestratorStep, setOrchestratorStep] = useState(3);
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);

  // QA review simulation state — defaults to Stage 1 ('Issue found')
  const [qaStage, setQaStage] = useState(1);
  const [qaAttempt, setQaAttempt] = useState(1);
  const [qaRunning, setQaRunning] = useState(false);
  const [qaResolved, setQaResolved] = useState(false);
  const qaTimersRef = useRef([]);

  // Recent activities list
  const [activities, setActivities] = useState([
    'Workspace opened',
    'Five agents listed for this prototype',
    'Ready for a new project',
  ]);

  // Document preview modal
  const [previewDoc, setPreviewDoc] = useState(null);

  const clearQaTimers = useCallback(() => {
    qaTimersRef.current.forEach((id) => clearTimeout(id));
    qaTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearQaTimers();
  }, [clearQaTimers]);

  const showToast = useCallback((message, type = 'info') => {
    const toastFn = toast[type] || toast.info;
    toastFn(message, { toastId: `${type}-${message}` });
  }, []);

  const navigateTo = useCallback((view) => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  }, []);

  const openCodeFile = useCallback((filePath) => {
    setSelectedCodeFile(filePath);
    setCurrentView('development');
    setMobileMenuOpen(false);
  }, []);

  // Auto-advance Orchestrator pipeline when running
  useEffect(() => {
    if (!isPipelineRunning) return;
    const timer = setInterval(() => {
      setOrchestratorStep((prev) => {
        if (prev >= ORCHESTRATOR_STEPS.length - 1) {
          setIsPipelineRunning(false);
          setActivities((old) =>
            [
              'Final deliverables packaged for review',
              ...old.filter((a) => a !== 'Final deliverables packaged for review'),
            ].slice(0, 5)
          );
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
          setActivities((old) =>
            [
              stepLabels[next],
              ...old.filter((a) => a !== stepLabels[next]),
            ].slice(0, 5)
          );
        }
        return next;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [isPipelineRunning]);

  // Submit a new project from Screen 4
  const submitProject = useCallback(
    (formData) => {
      clearQaTimers();
      setProject(formData);
      setProjectSubmitted(true);
      setOrchestratorStep(0);
      setIsPipelineRunning(true);
      setQaRunning(false);
      setQaStage(1);
      setQaResolved(false);
      setQaAttempt(1);
      setActivities([
        `Submitted "${formData.name}" (${formData.language})`,
        'Main Orchestrator started SDLC workflow',
        'Five agents assigned to project pipeline',
      ]);
      setCurrentView('orchestrator');
      showToast(`"${formData.name}" submitted — Orchestrator started.`, 'success');
    },
    [clearQaTimers, showToast]
  );

  // Start interactive QA Review -> Issue Found -> Correction -> Re-check loop
  const startQaReview = useCallback(() => {
    if (qaRunning) return;
    clearQaTimers();
    setQaRunning(true);
    setQaResolved(false);
    setQaStage(0);
    setQaAttempt(1);

    const t1 = setTimeout(() => {
      setQaStage(1); // Issue found
    }, 950);

    const t2 = setTimeout(() => {
      setQaStage(2); // Correction attempt 1
      setQaAttempt(1);
    }, 2200);

    const t3 = setTimeout(() => {
      setQaStage(3); // Re-check passed
      setQaResolved(true);
      setQaRunning(false);
      setActivities((old) =>
        [
          'QA-01 fixed in loans.py — all 4 tests passed',
          ...old.filter((a) => a !== 'QA-01 fixed in loans.py — all 4 tests passed'),
        ].slice(0, 5)
      );
      showToast('QA re-check passed: QA-01 availability check added to loans.py.', 'success');
    }, 3650);

    qaTimersRef.current = [t1, t2, t3];
  }, [qaRunning, clearQaTimers, showToast]);

  const resetQaToSample = useCallback(() => {
    clearQaTimers();
    setQaRunning(false);
    setQaStage(1);
    setQaAttempt(1);
    setQaResolved(false);
  }, [clearQaTimers]);

  const value = {
    currentView,
    navigateTo,
    mobileMenuOpen,
    setMobileMenuOpen,
    selectedCodeFile,
    setSelectedCodeFile,
    openCodeFile,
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
    showToast,
    previewDoc,
    setPreviewDoc,
  };

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProject() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProject must be used inside ProjectProvider');
  return ctx;
}
