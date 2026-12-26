import React from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw, CheckCircle2, AlertTriangle, Loader2, ArrowRight } from 'lucide-react';
import { QA_DATA } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';

export default function QualityAssurancePage() {
  const {
    qaStage,
    qaAttempt,
    qaRunning,
    qaResolved,
    startQaReview,
    resetQaToSample,
    openCodeFile,
  } = useProject();

  return (
    <div className="space-y-5">
      {/* Header matching Screenshot 9 */}
      <div
        data-aos="fade-down"
        data-aos-duration="500"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
            Quality Assurance Agent
          </h1>
          <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
            Reviews outputs, prepares test cases and manages corrections.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {qaResolved && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={resetQaToSample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset sample</span>
            </motion.button>
          )}
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={startQaReview}
            disabled={qaRunning}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-[13px] font-semibold text-white dc-gradient-btn cursor-pointer disabled:opacity-80 shrink-0"
          >
            {qaRunning ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Reviewing...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Start review</span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* 4-Step QA Process Pipeline matching Screenshot 9 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {QA_DATA.stages.map((stageLabel, idx) => {
          const isCurrent = qaStage === idx;
          const isPassed = qaStage > idx || (qaResolved && idx === 3);
          return (
            <div key={stageLabel} data-aos="fade-up" data-aos-delay={idx * 65}>
              <motion.div
                animate={
                  isCurrent && qaRunning
                    ? { scale: [1, 1.025, 1] }
                    : { scale: 1 }
                }
                transition={{ duration: 1, repeat: isCurrent && qaRunning ? Infinity : 0 }}
                className={`rounded-xl border px-4 py-3 text-center text-xs sm:text-[13px] font-semibold transition-all ${
                  isCurrent && qaResolved
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-700 shadow-xs'
                    : isCurrent
                    ? 'bg-cyan-50/85 border-cyan-400 text-cyan-800 shadow-[0_0_0_3px_rgba(6,182,212,0.14)]'
                    : isPassed
                    ? 'bg-white border-emerald-200 text-slate-700'
                    : 'bg-white border-slate-200/85 text-slate-500'
                }`}
              >
                {stageLabel}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Middle Row: Test Cases Table & Quality Review Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Test cases table */}
        <div
          data-aos="fade-right"
          data-aos-delay="120"
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs dc-card-hover"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-[14px] font-bold text-slate-900">Test cases</h2>
            <span
              className={`text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full ${
                qaResolved
                  ? 'bg-emerald-50 text-emerald-700'
                  : qaRunning
                  ? 'bg-cyan-50 text-cyan-700 animate-pulse'
                  : 'bg-indigo-50 text-indigo-600'
              }`}
            >
              {qaResolved ? '4/4 passed (simulated)' : qaRunning ? 'Running checks...' : 'Sample, not run'}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[440px]">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-semibold text-slate-400">
                  <th className="pb-2.5 pr-3 w-20">ID</th>
                  <th className="pb-2.5 pr-3">Test case (Pytest, proposed)</th>
                  <th className="pb-2.5">Expected result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                {QA_DATA.testCases.map((tc, idx) => {
                  const highlightIssue = !qaResolved && tc.id === 'TC-03' && qaStage >= 1;
                  return (
                    <tr
                      key={tc.id}
                      className={`transition-colors ${
                        highlightIssue ? 'bg-amber-50/55' : 'hover:bg-slate-50/70'
                      }`}
                    >
                      <td className="py-3 pr-3 font-mono text-xs font-semibold text-slate-700">
                        {tc.id}
                      </td>
                      <td className="py-3 pr-3 font-medium text-slate-800">
                        <span className="inline-flex items-center gap-2">
                          <span>{tc.name}</span>
                          {qaResolved && (
                            <motion.span
                              initial={{ scale: 0, rotate: -45 }}
                              animate={{ scale: 1, rotate: 0 }}
                              transition={{ type: 'spring', stiffness: 400, delay: idx * 0.08 }}
                            >
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            </motion.span>
                          )}
                        </span>
                      </td>
                      <td className="py-3 text-slate-500">{tc.expected}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quality review status */}
        <div
          data-aos="fade-left"
          data-aos-delay="160"
          className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs dc-card-hover flex flex-col justify-between"
        >
          <div>
            <h2 className="text-[14px] font-bold text-slate-900">Quality review status</h2>

            <div className="mt-3">
              {qaResolved ? (
                <motion.p
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-base font-bold text-emerald-600 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>All checks passed</span>
                </motion.p>
              ) : qaStage === 0 && qaRunning ? (
                <p className="text-base font-bold text-cyan-600 flex items-center gap-1.5">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Scanning code &amp; tests...</span>
                </p>
              ) : qaStage === 2 ? (
                <p className="text-base font-bold text-cyan-600 flex items-center gap-1.5">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Applying correction...</span>
                </p>
              ) : (
                <p className="text-base font-bold text-amber-600">1 issue identified</p>
              )}
            </div>

            <div className="mt-4">
              <p className="text-xs text-slate-500 mb-2">Correction attempts (maximum 2)</p>
              <div className="flex items-center gap-2">
                {[1, 2].map((num) => {
                  const active = qaStage >= 2 && qaAttempt === num;
                  const done = qaResolved && num === 1;
                  return (
                    <motion.span
                      key={num}
                      animate={active && qaRunning ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                      transition={{ duration: 0.9, repeat: active && qaRunning ? Infinity : 0 }}
                      className={`w-7 h-7 rounded-full border text-xs font-bold flex items-center justify-center transition-all ${
                        done
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : active
                          ? 'bg-cyan-500 border-cyan-500 text-white shadow-xs'
                          : num === 1
                          ? 'bg-slate-50 border-slate-300 text-slate-700'
                          : 'bg-white border-slate-200 text-slate-400'
                      }`}
                    >
                      {num}
                    </motion.span>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="text-[11.5px] text-slate-400 mt-5">
            Unresolved issues are flagged for the user.
          </p>
        </div>
      </div>

      {/* Bottom Row: Code review & Identified issue matching Screenshot 9 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Code review */}
        <div
          data-aos="fade-up"
          data-aos-delay="180"
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs dc-card-hover"
        >
          <div className="flex items-center justify-between gap-2 mb-3.5">
            <h2 className="text-[14px] font-bold text-slate-900">Code review</h2>
            <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
              {qaResolved ? 'Verified' : 'Sample'}
            </span>
          </div>

          <div className="space-y-2.5">
            {QA_DATA.codeReview.map((item) => (
              <motion.div
                key={item.text}
                whileHover={{ x: 3 }}
                className="rounded-xl bg-slate-50/85 border border-slate-100 px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-700 flex items-center justify-between gap-2 transition-colors"
              >
                <span>{qaResolved ? item.resolvedText : item.text}</span>
                {item.ok || qaResolved ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : (
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 animate-pulse" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Identified issue */}
        <div
          data-aos="fade-up"
          data-aos-delay="240"
          className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs dc-card-hover flex flex-col justify-between"
        >
          <div>
            <h2 className="text-[14px] font-bold text-slate-900 mb-3.5">
              {qaResolved ? 'Correction summary' : 'Identified issue'}
            </h2>

            <motion.div
              key={qaResolved ? 'resolved' : 'issue'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl border-l-4 px-4 py-3.5 text-xs sm:text-[13.5px] leading-relaxed ${
                qaResolved
                  ? 'bg-emerald-50/75 border-emerald-500 text-emerald-900'
                  : 'bg-rose-50/60 border-rose-500 text-slate-800'
              }`}
            >
              {qaResolved ? QA_DATA.resolvedIssue : QA_DATA.identifiedIssue}
            </motion.div>
          </div>

          {qaResolved && (
            <div className="mt-4 flex justify-end">
              <motion.button
                type="button"
                whileHover={{ x: 3 }}
                onClick={() => openCodeFile('app/routes/loans.py')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                <span>Inspect patched loans.py in Development Agent</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
