import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { TECH_STACK_ITEMS } from '../data/dummyData';

export default function TechStackPage() {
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

      {/* Bottom Orchestration Bridge Card (n8n -> Python) with Live Animated Data Stream */}
      <div
        data-aos="fade-up"
        data-aos-delay="260"
        className="bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-6 shadow-xs dc-card-hover"
      >
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
          {/* n8n box */}
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            className="w-full sm:w-56 rounded-xl border-2 border-violet-300 bg-violet-50/25 px-5 py-3.5 text-center shadow-xs"
          >
            <div className="text-[14.5px] font-bold text-slate-900">n8n</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">
              Coordinates the workflows
            </div>
          </motion.div>

          {/* Animated Directional Data-Stream Arrow */}
          <div className="flex items-center justify-center text-slate-400">
            <div className="hidden sm:flex items-center relative w-14 justify-end">
              <div className="w-full h-[2.5px] rounded-full bg-gradient-to-r from-violet-400 to-emerald-400" />
              <span className="absolute left-0 w-2 h-2 rounded-full bg-violet-500 shadow-[0_0_8px_#8b5cf6] animate-packet-slide" />
              <ArrowRight className="w-4 h-4 -ml-1.5 text-emerald-500 shrink-0" />
            </div>
            <div className="sm:hidden relative flex flex-col items-center h-9 justify-end">
              <div className="w-[2.5px] h-full rounded-full bg-gradient-to-b from-violet-400 to-emerald-400" />
              <span className="absolute top-0 w-2 h-2 rounded-full bg-violet-500 animate-packet-slide-y" />
              <ArrowRight className="w-4 h-4 rotate-90 -mt-1.5 text-emerald-500" />
            </div>
          </div>

          {/* Python box */}
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            className="w-full sm:w-56 rounded-xl border-2 border-emerald-300 bg-emerald-50/25 px-5 py-3.5 text-center shadow-xs"
          >
            <div className="text-[14.5px] font-bold text-slate-900">Python</div>
            <div className="text-[11.5px] text-slate-500 mt-0.5">
              Runs the custom agent logic
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
