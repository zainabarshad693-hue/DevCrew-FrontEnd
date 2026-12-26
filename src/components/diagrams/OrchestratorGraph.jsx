import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

const AGENT_NODES = [
  {
    id: 'requirements',
    step: 1,
    title: 'Requirements Agent',
    subtitle: 'Analyse the idea',
    border: 'border-blue-400',
    activeGlow: 'shadow-[0_0_0_4px_rgba(59,130,246,0.18),0_12px_28px_-8px_rgba(59,130,246,0.35)]',
    dot: 'bg-blue-500',
    route: 'requirements',
  },
  {
    id: 'architect',
    step: 2,
    title: 'Architect Agent',
    subtitle: 'Design the system',
    border: 'border-violet-400',
    activeGlow: 'shadow-[0_0_0_4px_rgba(139,92,246,0.18),0_12px_28px_-8px_rgba(139,92,246,0.35)]',
    dot: 'bg-violet-500',
    route: 'architect',
  },
  {
    id: 'development',
    step: 3,
    title: 'Development Agent',
    subtitle: 'Prepare code preview',
    border: 'border-pink-400',
    activeGlow: 'shadow-[0_0_0_4px_rgba(236,72,153,0.18),0_12px_28px_-8px_rgba(236,72,153,0.38)]',
    dot: 'bg-pink-500',
    route: 'development',
  },
  {
    id: 'qa',
    step: 4,
    title: 'QA Agent',
    subtitle: 'Review and test',
    border: 'border-emerald-400',
    activeGlow: 'shadow-[0_0_0_4px_rgba(16,185,129,0.18),0_12px_28px_-8px_rgba(16,185,129,0.35)]',
    dot: 'bg-emerald-500',
    route: 'qa',
  },
];

export default function OrchestratorGraph({ activeStep }) {
  const { project, navigateTo, setOrchestratorStep } = useProject();

  const shortIdeaLabel =
    project.name && project.name.length > 26
      ? 'Smart Library idea'
      : project.name || 'Smart Library idea';

  return (
    <div className="w-full">
      {/* Desktop & Tablet Graph Matching Screenshot 5 */}
      <div className="hidden md:block relative w-full py-2 select-none">
        {/* Row 1: User Input */}
        <div className="flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={() => setOrchestratorStep(0)}
            className={`w-60 rounded-xl bg-white border-2 px-5 py-3 text-center transition-all cursor-pointer ${
              activeStep === 0
                ? 'border-slate-500 shadow-[0_0_0_4px_rgba(100,116,139,0.14)]'
                : 'border-slate-300/90 hover:border-slate-400 shadow-xs'
            }`}
          >
            <div className="text-[13.5px] font-semibold text-slate-900">User input</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5 truncate">{shortIdeaLabel}</div>
          </motion.button>
        </div>

        {/* Connector: User Input -> Main Orchestrator */}
        <div className="flex justify-center h-9">
          <svg width="24" height="36" viewBox="0 0 24 36" className="overflow-visible">
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="30"
              stroke={activeStep >= 1 ? '#06b6d4' : '#cbd5e1'}
              strokeWidth="2"
              className={activeStep >= 1 ? 'animate-dash-flow' : ''}
            />
            <polygon points="12,35 7,27 17,27" fill={activeStep >= 1 ? '#06b6d4' : '#94a3b8'} />
          </svg>
        </div>

        {/* Row 2: Main Orchestrator */}
        <div className="flex justify-center">
          <motion.div
            animate={
              activeStep >= 1 && activeStep <= 4
                ? { scale: [1, 1.018, 1] }
                : { scale: 1 }
            }
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-72 rounded-xl bg-white border-2 border-cyan-400 px-6 py-3.5 text-center shadow-[0_8px_24px_-10px_rgba(6,182,212,0.35)]"
          >
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-cyan-400 animate-ping opacity-75" />
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-cyan-500" />
            <div className="text-[14px] font-bold text-slate-900">Main Orchestrator</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">
              Distributes tasks and passes results
            </div>
          </motion.div>
        </div>

        {/* Fan-out SVG Connectors: Main Orchestrator -> 4 Agents */}
        <div className="w-full h-16">
          <svg
            viewBox="0 0 1000 72"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            {[
              { x: 125, step: 1, color: '#3b82f6' },
              { x: 375, step: 2, color: '#8b5cf6' },
              { x: 625, step: 3, color: '#ec4899' },
              { x: 875, step: 4, color: '#10b981' },
            ].map((branch) => {
              const active = activeStep === branch.step;
              const passed = activeStep > branch.step;
              const strokeColor = active || passed ? branch.color : '#cbd5e1';
              return (
                <g key={branch.step}>
                  <path
                    d={`M 500 0 L ${branch.x} 66`}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={active ? 2.6 : 1.8}
                    opacity={active ? 1 : passed ? 0.65 : 0.7}
                    className={active ? 'animate-dash-flow' : ''}
                  />
                  <circle
                    cx={branch.x}
                    cy={67}
                    r={active ? 4.5 : 3}
                    fill={strokeColor}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Row 3: 4 Specialist Agents */}
        <div className="grid grid-cols-4 gap-4 lg:gap-5 relative">
          {AGENT_NODES.map((node) => {
            const isActive = activeStep === node.step;
            const isDone = activeStep > node.step;
            return (
              <motion.div
                key={node.id}
                whileHover={{ y: -3 }}
                onClick={() => navigateTo(node.route)}
                className={`relative rounded-xl bg-white border-2 px-3.5 py-4 text-center transition-all cursor-pointer ${
                  node.border
                } ${isActive ? `${node.activeGlow} scale-[1.02]` : 'shadow-xs hover:shadow-md'}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="orchestratorActiveBadge"
                    className={`absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white ${node.dot} shadow-xs`}
                  >
                    Active
                  </motion.span>
                )}
                {isDone && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500" />
                )}
                <div className="text-[13.5px] font-bold text-slate-900">{node.title}</div>
                <div className="text-[11.5px] text-slate-500 mt-1">{node.subtitle}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Converging SVG Connectors: 4 Agents -> Final Deliverables */}
        <div className="w-full h-14">
          <svg
            viewBox="0 0 1000 62"
            preserveAspectRatio="none"
            className="w-full h-full overflow-visible"
          >
            {[
              { x: 125, step: 1, color: '#3b82f6' },
              { x: 375, step: 2, color: '#8b5cf6' },
              { x: 625, step: 3, color: '#ec4899' },
              { x: 875, step: 4, color: '#10b981' },
            ].map((branch) => {
              const active = activeStep >= 5 || activeStep === branch.step;
              return (
                <path
                  key={branch.step}
                  d={`M ${branch.x} 0 L 500 56`}
                  fill="none"
                  stroke={activeStep >= 5 ? '#10b981' : active ? branch.color : '#cbd5e1'}
                  strokeWidth={activeStep >= 5 ? 2.2 : 1.5}
                  opacity={active ? 0.85 : 0.45}
                  className={activeStep >= 5 ? 'animate-dash-flow' : ''}
                />
              );
            })}
            <polygon
              points="500,61 493,51 507,51"
              fill={activeStep >= 5 ? '#10b981' : '#94a3b8'}
            />
          </svg>
        </div>

        {/* Row 4: Final Deliverables */}
        <div className="flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            onClick={() => navigateTo('deliverables')}
            className={`w-64 rounded-xl bg-white border-2 px-5 py-3 text-center transition-all cursor-pointer ${
              activeStep >= 5
                ? 'border-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.16),0_10px_24px_-8px_rgba(16,185,129,0.35)]'
                : 'border-emerald-300/90 hover:border-emerald-400 shadow-xs'
            }`}
          >
            <div className="text-[13.5px] font-bold text-slate-900">Final deliverables</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">Documents and previews</div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Vertical Stack Flow */}
      <div className="md:hidden flex flex-col items-center gap-2.5 py-2">
        <div className="w-full max-w-xs rounded-xl bg-white border-2 border-slate-300 px-4 py-3 text-center shadow-xs">
          <div className="text-sm font-semibold text-slate-900">User input</div>
          <div className="text-xs text-slate-500">{shortIdeaLabel}</div>
        </div>
        <ArrowDown className="w-4 h-4 text-cyan-500" />
        <div className="w-full max-w-xs rounded-xl bg-white border-2 border-cyan-400 px-4 py-3 text-center shadow-sm">
          <div className="text-sm font-bold text-slate-900">Main Orchestrator</div>
          <div className="text-xs text-slate-500">Distributes tasks and passes results</div>
        </div>
        <ArrowDown className="w-4 h-4 text-indigo-500" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
          {AGENT_NODES.map((node) => {
            const isActive = activeStep === node.step;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => navigateTo(node.route)}
                className={`rounded-xl bg-white border-2 px-4 py-3 text-left transition-all ${
                  node.border
                } ${isActive ? node.activeGlow : 'shadow-xs'}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">{node.title}</span>
                  {isActive && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold text-white ${node.dot}`}>
                      Active
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{node.subtitle}</div>
              </button>
            );
          })}
        </div>
        <ArrowDown className="w-4 h-4 text-emerald-500" />
        <button
          type="button"
          onClick={() => navigateTo('deliverables')}
          className="w-full max-w-xs rounded-xl bg-white border-2 border-emerald-400 px-4 py-3 text-center shadow-xs"
        >
          <div className="text-sm font-bold text-slate-900">Final deliverables</div>
          <div className="text-xs text-slate-500">Documents and previews</div>
        </button>
      </div>
    </div>
  );
}
