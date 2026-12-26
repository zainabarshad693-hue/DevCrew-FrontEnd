import React from 'react';
import { motion } from 'framer-motion';
import {
  Network,
  FileText,
  Boxes,
  Code2,
  CheckCircle2,
  Plus,
  Check,
} from 'lucide-react';
import {
  DASHBOARD_AGENTS,
  WORKFLOW_PROGRESS_STEPS,
  GENERATED_DOCS_TILES,
  DELIVERABLES_DATA,
} from '../data/dummyData';
import { useProject } from '../context/ProjectContext';

const AGENT_ICONS = {
  orchestrator: Network,
  requirements: FileText,
  architect: Boxes,
  development: Code2,
  qa: CheckCircle2,
};

export default function DashboardPage() {
  const {
    navigateTo,
    projectSubmitted,
    project,
    orchestratorStep,
    activities,
    setPreviewDoc,
  } = useProject();

  // Map orchestratorStep (0..5) to Workflow progress node completion
  const completedStepCount = projectSubmitted ? orchestratorStep + 1 : 0;

  return (
    <div className="space-y-5">
      {/* Header Row matching Screenshot 3 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
            Welcome, project team
          </h1>
          <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
            Turn a software idea into structured development artefacts.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigateTo('new-project')}
          className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold text-white dc-gradient-btn cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create New Project</span>
        </button>
      </div>

      {/* Your AI agents — 5-Card Row */}
      <section>
        <h2 className="text-xs sm:text-[13px] font-bold text-slate-800 mb-3">
          Your AI agents
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
          {DASHBOARD_AGENTS.map((agent, idx) => {
            const Icon = AGENT_ICONS[agent.id];
            const isActive = projectSubmitted && orchestratorStep === agent.stepIndex;
            const isReady = projectSubmitted && orchestratorStep >= agent.stepIndex;
            const statusText = !projectSubmitted
              ? 'Proposed'
              : isActive
              ? 'Running'
              : isReady
              ? 'Ready'
              : 'Queued';

            return (
              <motion.button
                key={agent.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.05 }}
                whileHover={{ y: -3 }}
                onClick={() => navigateTo(agent.route)}
                className="group relative text-left bg-white rounded-2xl border border-slate-200/85 overflow-hidden p-4 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between min-h-[126px]"
              >
                {/* Colored top accent bar */}
                <span
                  className="absolute top-0 inset-x-0 h-[3.5px]"
                  style={{ backgroundColor: agent.accent }}
                />

                <div>
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center mb-2.5"
                    style={{ backgroundColor: agent.accentSoft, color: agent.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-[13.5px] font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">
                    {agent.name}
                  </div>
                  <div className="text-[11.5px] text-slate-500 mt-0.5 leading-snug">
                    {agent.description}
                  </div>
                </div>

                <div className="mt-3 pt-1 flex items-center justify-between">
                  <span
                    className={`text-[10.5px] font-semibold px-2 py-0.5 rounded-full ${
                      statusText === 'Running'
                        ? 'bg-cyan-50 text-cyan-700 animate-pulse'
                        : statusText === 'Ready'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-slate-400 bg-slate-50'
                    }`}
                  >
                    {statusText}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Middle Row: Project Overview & Workflow Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Project Overview */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-bold text-slate-900">Project overview</h3>
            <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
              {projectSubmitted ? 'Active' : 'Sample'}
            </span>
          </div>

          <dl className="space-y-2.5 text-xs sm:text-[13px]">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-slate-400 font-medium shrink-0">Project</dt>
              <dd className="font-semibold text-slate-800 text-right truncate">
                {projectSubmitted ? project.name : 'No project submitted yet'}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-slate-400 font-medium shrink-0">Type</dt>
              <dd className="font-semibold text-slate-800 text-right">
                {projectSubmitted ? project.type : 'To be selected'}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-slate-400 font-medium shrink-0">Status</dt>
              <dd
                className={`font-semibold text-right ${
                  projectSubmitted
                    ? orchestratorStep >= 5
                      ? 'text-emerald-600'
                      : 'text-cyan-600'
                    : 'text-slate-800'
                }`}
              >
                {!projectSubmitted
                  ? 'Waiting for an idea'
                  : orchestratorStep >= 5
                  ? 'Deliverables ready'
                  : 'Workflow in progress'}
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Workflow Progress */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[14px] font-bold text-slate-900">Workflow progress</h3>
            {projectSubmitted && (
              <button
                type="button"
                onClick={() => navigateTo('orchestrator')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                View orchestrator →
              </button>
            )}
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="relative flex items-center justify-between min-w-[440px] px-2 pt-2 pb-1">
              {/* Background Track */}
              <div className="absolute left-6 right-6 top-[17px] h-[2px] bg-slate-200" />
              {/* Active Gradient Track */}
              <motion.div
                className="absolute left-6 top-[17px] h-[2px] dc-progress-gradient"
                initial={{ width: 0 }}
                animate={{
                  width: projectSubmitted
                    ? `${Math.min(100, (orchestratorStep / 5) * 90)}%`
                    : '0%',
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />

              {WORKFLOW_PROGRESS_STEPS.map((step, i) => {
                const done = projectSubmitted && i < completedStepCount;
                const current = projectSubmitted && i === orchestratorStep;
                return (
                  <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                        current
                          ? 'bg-cyan-500 border-cyan-500 text-white shadow-[0_0_0_4px_rgba(6,182,212,0.2)]'
                          : done
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-white border-slate-300'
                      }`}
                    >
                      {done && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span
                      className={`text-[11px] font-medium ${
                        current || done ? 'text-slate-900 font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4">
            {projectSubmitted
              ? `Pipeline progress: step ${Math.min(orchestratorStep + 1, 6)} of 6 (${
                  WORKFLOW_PROGRESS_STEPS[Math.min(orchestratorStep, 5)].label
                }).`
              : 'Starts when a project is submitted.'}
          </p>
        </motion.div>
      </div>

      {/* Bottom Row: Recent Activities & Generated Documents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs"
        >
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-[14px] font-bold text-slate-900">Recent activities</h3>
            <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
              {projectSubmitted ? 'Live' : 'Sample'}
            </span>
          </div>

          <ul className="space-y-2.5">
            {activities.map((item, idx) => (
              <li
                key={`${item}-${idx}`}
                className="text-xs sm:text-[13px] text-slate-600 flex items-start gap-2.5"
              >
                <span
                  className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                    idx === 0 && projectSubmitted ? 'bg-cyan-500' : 'bg-slate-300'
                  }`}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Generated Documents */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs flex flex-col justify-between"
        >
          <h3 className="text-[14px] font-bold text-slate-900 mb-3.5">
            Generated documents
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {GENERATED_DOCS_TILES.map((tile) => {
              const matchingDeliverable = DELIVERABLES_DATA.find((d) => d.id === tile.docId);
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => {
                    if (projectSubmitted && matchingDeliverable) {
                      setPreviewDoc(matchingDeliverable);
                    } else {
                      navigateTo(tile.route);
                    }
                  }}
                  className={`rounded-xl border px-3 py-5 text-center text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                    projectSubmitted
                      ? 'bg-indigo-50/40 border-indigo-200/80 text-indigo-800 hover:bg-indigo-50 hover:shadow-xs'
                      : 'bg-slate-50/80 border-slate-200/70 text-slate-500 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  {tile.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-400 mt-4">
            {projectSubmitted
              ? 'Click any document card above to preview the generated dummy artefact.'
              : 'Document previews will appear here.'}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
