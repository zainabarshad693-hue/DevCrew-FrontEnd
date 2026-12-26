import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import { REQUIREMENTS_DATA } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';

const TABS = [
  { id: 'functional', label: 'Functional' },
  { id: 'non-functional', label: 'Non-functional' },
  { id: 'srs', label: 'SRS preview' },
];

export default function RequirementsPage() {
  const { project, projectSubmitted, showToast } = useProject();
  // Default to 'non-functional' to match Screenshot 6 on first load
  const [activeTab, setActiveTab] = useState('non-functional');
  const [copied, setCopied] = useState(false);

  const handleCopySrs = () => {
    const text = REQUIREMENTS_DATA.srsSections
      .map((s) => `${s.heading}\n${s.body}`)
      .join('\n\n');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    showToast('SRS preview copied to clipboard.');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          Requirements Agent
        </h1>
        <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
          Analyses the idea and drafts requirements. English, Urdu and Roman Urdu input.
        </p>
      </div>

      {/* Sliding Pill Tabs matching Screenshot 6 */}
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white border border-slate-200/85 p-1 shadow-xs">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="reqTabPill"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#1e293b]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Content matching Screenshot 6 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Card: Project analysis */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-2 mb-5">
              <h2 className="text-[14px] font-bold text-slate-900">Project analysis</h2>
              <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
                Sample output
              </span>
            </div>

            <dl className="space-y-3.5 text-xs sm:text-[13px]">
              {REQUIREMENTS_DATA.analysis.map((row) => (
                <div key={row.label} className="grid grid-cols-12 gap-2 items-baseline">
                  <dt className="col-span-4 text-slate-400 font-medium">{row.label}</dt>
                  <dd className="col-span-8 font-semibold text-slate-800">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {projectSubmitted && (
            <div className="mt-6 pt-4 border-t border-slate-100 text-[11.5px] text-slate-500 space-y-1">
              <div className="flex items-center justify-between">
                <span>Source input</span>
                <span className="font-semibold text-indigo-600">{project.language}</span>
              </div>
              <div className="truncate text-slate-600 font-medium">{project.name}</div>
            </div>
          )}
        </motion.div>

        {/* Right Card: Tabbed Requirements / SRS Output */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs min-h-[380px]">
          <AnimatePresence mode="wait">
            {activeTab === 'non-functional' && (
              <motion.div
                key="nfr"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-[14px] font-bold text-slate-900 mb-4">
                  Non-functional requirements
                </h2>
                <div className="divide-y divide-slate-100">
                  {REQUIREMENTS_DATA.nonFunctional.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="py-3.5 flex items-baseline gap-4 text-xs sm:text-[13.5px] hover:bg-slate-50/80 px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <span className="font-bold text-slate-700 w-16 shrink-0 font-mono text-xs">
                        {item.id}
                      </span>
                      <span className="text-slate-700 font-medium">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'functional' && (
              <motion.div
                key="fr"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-[14px] font-bold text-slate-900 mb-4">
                  Functional requirements
                </h2>
                <div className="divide-y divide-slate-100">
                  {REQUIREMENTS_DATA.functional.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="py-3.5 flex items-baseline gap-4 text-xs sm:text-[13.5px] hover:bg-slate-50/80 px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <span className="font-bold text-indigo-700 w-16 shrink-0 font-mono text-xs">
                        {item.id}
                      </span>
                      <span className="text-slate-700 leading-relaxed">{item.text}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'srs' && (
              <motion.div
                key="srs"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-[14px] font-bold text-slate-900">
                      SRS Document Preview — {project.name}
                    </h2>
                    <p className="text-[11.5px] text-slate-400">
                      Structured IEEE-830 draft generated from project analysis
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySrs}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy preview</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3.5 pt-1">
                  {REQUIREMENTS_DATA.srsSections.map((sec) => (
                    <div
                      key={sec.heading}
                      className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-4"
                    >
                      <h3 className="text-xs sm:text-[13px] font-bold text-slate-900">
                        {sec.heading}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {sec.body}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
