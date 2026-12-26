import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TECH_STACK_ITEMS } from '../data/dummyData';

export default function TechStackPage() {
  return (
    <div className="space-y-5">
      {/* Header matching Screenshot 11 */}
      <div>
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          Selected technology stack
        </h1>
        <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
          Planned for implementation.
        </p>
      </div>

      {/* 3x3 Tech Stack Grid matching Screenshot 11 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TECH_STACK_ITEMS.map((item, idx) => (
          <motion.div
            key={item.category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, delay: idx * 0.04 }}
            whileHover={{ y: -3 }}
            className="group relative bg-white rounded-2xl border border-slate-200/85 px-5 py-5 shadow-xs hover:shadow-md transition-all overflow-hidden"
          >
            <span
              className="absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: item.accent }}
            />
            <div className="text-[11.5px] font-medium text-slate-400">{item.category}</div>
            <div className="mt-1.5 text-[15px] font-bold text-slate-900 tracking-tight">
              {item.name}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Orchestration Bridge Card (n8n -> Python) matching Screenshot 11 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.32 }}
        className="bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
          {/* n8n box */}
          <div className="w-full sm:w-56 rounded-xl border-2 border-violet-300 bg-violet-50/20 px-5 py-3.5 text-center">
            <div className="text-[14.5px] font-bold text-slate-900">n8n</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">
              Coordinates the workflows
            </div>
          </div>

          {/* Animated Directional Arrow */}
          <div className="flex items-center justify-center text-slate-400">
            <div className="hidden sm:flex items-center">
              <div className="w-10 h-[2px] bg-gradient-to-r from-violet-400 to-emerald-400" />
              <ArrowRight className="w-4 h-4 -ml-1.5 text-emerald-500" />
            </div>
            <div className="sm:hidden rotate-90">
              <ArrowRight className="w-4 h-4 text-emerald-500" />
            </div>
          </div>

          {/* Python box */}
          <div className="w-full sm:w-56 rounded-xl border-2 border-emerald-300 bg-emerald-50/20 px-5 py-3.5 text-center">
            <div className="text-[14.5px] font-bold text-slate-900">Python</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">
              Runs the custom agent logic
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
