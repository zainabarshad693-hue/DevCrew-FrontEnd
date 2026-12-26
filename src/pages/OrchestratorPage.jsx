import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';
import { ORCHESTRATOR_STEPS } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';
import OrchestratorGraph from '../components/diagrams/OrchestratorGraph';

export default function OrchestratorPage() {
  const {
    orchestratorStep,
    setOrchestratorStep,
    isPipelineRunning,
    setIsPipelineRunning,
  } = useProject();

  const currentStepInfo =
    ORCHESTRATOR_STEPS[orchestratorStep] || ORCHESTRATOR_STEPS[3];

  const handleReplay = () => {
    setOrchestratorStep(0);
    setIsPipelineRunning(true);
  };

  const handleNextStep = () => {
    setIsPipelineRunning(false);
    setOrchestratorStep((prev) =>
      prev >= ORCHESTRATOR_STEPS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="space-y-5">
      {/* Header matching Screenshot 5 */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
            Workflow orchestration
          </h1>
          <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
            {currentStepInfo.subtitle}
          </p>
        </div>

        {/* Interactive Pipeline Playback Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!isPipelineRunning && orchestratorStep >= ORCHESTRATOR_STEPS.length - 1) {
                setOrchestratorStep(0);
              }
              setIsPipelineRunning((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white dc-gradient-btn cursor-pointer"
          >
            {isPipelineRunning ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause flow</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Simulate flow</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNextStep}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span>Next step</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Replay full multi-agent pipeline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* Interactive Node Graph Canvas */}
      <div className="bg-white/70 rounded-2xl border border-slate-200/80 p-4 sm:p-6 shadow-xs">
        <OrchestratorGraph activeStep={orchestratorStep} />
      </div>

      {/* Bottom Multi-Color Gradient Progress Bar matching Screenshot 5 */}
      <div className="space-y-2 pt-1">
        <div className="w-full h-2 rounded-full bg-slate-200/90 overflow-hidden">
          <motion.div
            className="h-full rounded-full dc-progress-gradient"
            initial={false}
            animate={{ width: `${currentStepInfo.progress}%` }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Click any agent card above to inspect its outputs</span>
          <span className="font-semibold text-slate-600">{currentStepInfo.progress}% complete</span>
        </div>
      </div>
    </div>
  );
}
