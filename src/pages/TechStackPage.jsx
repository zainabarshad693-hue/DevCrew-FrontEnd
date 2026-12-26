import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Pause, Sparkles } from 'lucide-react';
import { TECH_STACK_ITEMS } from '../data/dummyData';

const STACK_WORKFLOW_STEPS = [
  {
    id: 'fastapi',
    title: 'FastAPI',
    subtitle: 'Handles UI & REST API',
    border: 'border-cyan-300',
    activeBorder: 'border-cyan-500 shadow-[0_0_0_4px_rgba(6,182,212,0.16)]',
    bg: 'bg-cyan-50/30',
    dotColor: '#06b6d4',
    detail:
      'Receives the software idea from the HTML/CSS/JS frontend (English, Urdu, or Roman Urdu) and triggers the backend workflow.',
  },
  {
    id: 'n8n',
    title: 'n8n',
    subtitle: 'Coordinates the workflows',
    border: 'border-violet-300',
    activeBorder: 'border-violet-500 shadow-[0_0_0_4px_rgba(139,92,246,0.16)]',
    bg: 'bg-violet-50/30',
    dotColor: '#8b5cf6',
    detail:
      'Orchestrates task sequencing across all agents, passes structured payloads between stages, and controls QA retry loops.',
  },
  {
    id: 'python',
    title: 'Python',
    subtitle: 'Runs the custom agent logic',
    border: 'border-emerald-300',
    activeBorder: 'border-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.16)]',
    bg: 'bg-emerald-50/30',
    dotColor: '#10b981',
    detail:
      'Executes specialized Requirements, Architect, Development, and QA agent modules and enforces output schemas.',
  },
  {
    id: 'openai',
    title: 'OpenAI API',
    subtitle: 'Powers AI agent reasoning',
    border: 'border-indigo-300',
    activeBorder: 'border-indigo-500 shadow-[0_0_0_4px_rgba(99,102,241,0.18)]',
    bg: 'bg-indigo-50/35',
    dotColor: '#6366f1',
    isAi: true,
    detail:
      'Provides LLM intelligence to draft SRS requirements, design database & UML structures, generate code templates, and review bugs.',
  },
  {
    id: 'firestore',
    title: 'Firestore & Pytest',
    subtitle: 'Tests & stores artefacts',
    border: 'border-amber-300',
    activeBorder: 'border-amber-500 shadow-[0_0_0_4px_rgba(245,158,11,0.16)]',
    bg: 'bg-amber-50/30',
    dotColor: '#f59e0b',
    detail:
      'Runs proposed Pytest validation checks and persists projects, review logs, and final deliverables in Firebase Firestore.',
  },
];

export default function TechStackPage() {
  const [activeIdx, setActiveIdx] = useState(3); // Highlight OpenAI API initially so AI stands out immediately
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STACK_WORKFLOW_STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const activeStep = STACK_WORKFLOW_STEPS[activeIdx];

  return (
    <div className="space-y-5">
      {/* Header matching Screenshot 11 */}
      <div data-aos="fade-down" data-aos-duration="500">
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          Selected technology stack
        </h1>
        <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
          Planned for implementation.
        </p>
      </div>

      {/* 3x3 Tech Stack Grid matching Screenshot 11 with Staggered AOS Zoom-In */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TECH_STACK_ITEMS.map((item, idx) => (
          <div
            key={item.category}
            data-aos="zoom-in-up"
            data-aos-delay={idx * 55}
          >
            <motion.div
              whileHover={{ y: -4, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 340, damping: 24 }}
              className="group relative bg-white rounded-2xl border border-slate-200/85 px-5 py-5 shadow-xs hover:shadow-lg transition-shadow overflow-hidden cursor-default"
            >
              <span
                className="absolute top-0 left-0 w-1 h-full origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300"
                style={{ backgroundColor: item.accent }}
              />
              <div className="flex items-center justify-between">
                <div className="text-[11.5px] font-medium text-slate-400">{item.category}</div>
                <span
                  className="w-2 h-2 rounded-full opacity-40 group-hover:opacity-100 group-hover:scale-125 transition-all"
                  style={{ backgroundColor: item.accent }}
                />
              </div>
              <div className="mt-1.5 text-[15px] font-bold text-slate-900 tracking-tight group-hover:text-indigo-700 transition-colors">
                {item.name}
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Full End-to-End Stack Workflow Bridge (FastAPI -> n8n -> Python -> OpenAI API -> Firestore & Pytest) */}
      <div
        data-aos="fade-up"
        data-aos-delay="220"
        className="bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-[14px] font-bold text-slate-900">
              End-to-end stack workflow
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              How the backend, orchestration, custom Python agents, AI model, and storage work together.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay((prev) => !prev)}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition-colors cursor-pointer shrink-0"
          >
            {autoPlay ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause flow</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Play flow</span>
              </>
            )}
          </button>
        </div>

        {/* Responsive 5-Step Pipeline Row */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-2.5 lg:gap-1.5 xl:gap-2">
          {STACK_WORKFLOW_STEPS.map((step, idx) => {
            const isActive = activeIdx === idx;
            return (
              <React.Fragment key={step.id}>
                <motion.button
                  type="button"
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIdx(idx);
                  }}
                  className={`relative w-full lg:flex-1 rounded-xl border-2 px-3 py-3.5 text-center transition-all cursor-pointer ${
                    step.bg
                  } ${isActive ? step.activeBorder : `${step.border} hover:shadow-sm`}`}
                >
                  {step.isAi && (
                    <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-violet-600 shadow-xs">
                      <Sparkles className="w-2.5 h-2.5" />
                      <span>AI</span>
                    </span>
                  )}
                  <div className="text-[13.5px] font-bold text-slate-900 flex items-center justify-center gap-1.5">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${isActive ? 'animate-ping' : ''}`}
                      style={{ backgroundColor: step.dotColor }}
                    />
                    <span>{step.title}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {step.subtitle}
                  </div>
                </motion.button>

                {idx < STACK_WORKFLOW_STEPS.length - 1 && (
                  <div className="flex items-center justify-center shrink-0">
                    {/* Horizontal animated arrow on laptop/desktop (lg+) */}
                    <div className="hidden lg:flex items-center relative w-8 xl:w-10 justify-end overflow-hidden">
                      <div
                        className="w-full h-[2px] rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${step.dotColor}, ${
                            STACK_WORKFLOW_STEPS[idx + 1].dotColor
                          })`,
                        }}
                      />
                      <span
                        className="absolute left-0 w-1.5 h-1.5 rounded-full animate-packet-slide"
                        style={{
                          backgroundColor: step.dotColor,
                          boxShadow: `0 0 8px ${step.dotColor}`,
                        }}
                      />
                      <ArrowRight
                        className="w-3.5 h-3.5 -ml-1.5 shrink-0"
                        style={{ color: STACK_WORKFLOW_STEPS[idx + 1].dotColor }}
                      />
                    </div>

                    {/* Vertical animated arrow on mobile / tablet (< lg) */}
                    <div className="lg:hidden relative flex flex-col items-center h-7 justify-end">
                      <div
                        className="w-[2px] h-full rounded-full"
                        style={{
                          background: `linear-gradient(180deg, ${step.dotColor}, ${
                            STACK_WORKFLOW_STEPS[idx + 1].dotColor
                          })`,
                        }}
                      />
                      <span
                        className="absolute top-0 w-1.5 h-1.5 rounded-full animate-packet-slide-y"
                        style={{ backgroundColor: step.dotColor }}
                      />
                      <ArrowRight
                        className="w-3.5 h-3.5 rotate-90 -mt-1.5"
                        style={{ color: STACK_WORKFLOW_STEPS[idx + 1].dotColor }}
                      />
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Stage Live Explanation Strip */}
        <div className="rounded-xl bg-slate-50/90 border border-slate-200/75 px-4 py-3 flex items-start sm:items-center gap-3 min-h-[52px]">
          <span
            className="mt-1 sm:mt-0 w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: activeStep.dotColor }}
          />
          <AnimatePresence mode="wait">
            <motion.p
              key={activeStep.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-xs sm:text-[13px] text-slate-600 leading-relaxed"
            >
              <strong className="text-slate-900">{activeStep.title}:</strong> {activeStep.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
