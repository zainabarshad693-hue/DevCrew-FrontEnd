import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ARCHITECT_DATA } from '../data/dummyData';
import {
  DatabaseDesignDiagram,
  SystemArchitectureDiagram,
  UmlDiagramsView,
} from '../components/diagrams/ArchitectDiagrams';

const TABS = [
  { id: 'architecture', label: 'System architecture' },
  { id: 'database', label: 'Database design' },
  { id: 'uml', label: 'UML diagrams' },
];

export default function ArchitectPage() {
  const [activeTab, setActiveTab] = useState('database');

  return (
    <div className="space-y-5">
      <div data-aos="fade-down" data-aos-duration="500">
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          Architect Agent
        </h1>
        <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
          Proposes the architecture, database design, diagrams and technical structure.
        </p>
      </div>

      {/* Sliding Pill Tabs matching Screenshot 7 */}
      <div
        data-aos="fade-right"
        data-aos-delay="60"
        className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white border border-slate-200/85 p-1 shadow-xs"
      >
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
                  layoutId="archTabPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[#1e293b]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2-Column Workspace matching Screenshot 7 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Main Diagram Canvas */}
        <div
          data-aos="zoom-in"
          data-aos-delay="120"
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 p-4 sm:p-6 shadow-xs flex flex-col justify-center"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'database' && (
              <motion.div
                key="database"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
              >
                <DatabaseDesignDiagram />
              </motion.div>
            )}
            {activeTab === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
              >
                <SystemArchitectureDiagram />
              </motion.div>
            )}
            {activeTab === 'uml' && (
              <motion.div
                key="uml"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
              >
                <UmlDiagramsView />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side Panel: Technical design matching Screenshot 7 */}
        <aside
          data-aos="fade-left"
          data-aos-delay="160"
          className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs dc-card-hover"
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-[14px] font-bold text-slate-900">Technical design</h2>
            <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600">
              Sample output
            </span>
          </div>

          <div className="space-y-2.5">
            {ARCHITECT_DATA.technicalDesign.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + idx * 0.055 }}
                whileHover={{ x: 4 }}
                className="rounded-xl bg-slate-50/90 border border-slate-100 px-3.5 py-2.5 text-xs sm:text-[13px] font-medium text-slate-700 hover:border-violet-200 hover:bg-violet-50/40 transition-colors cursor-default"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
