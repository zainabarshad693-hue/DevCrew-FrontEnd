import React from 'react';
import { motion } from 'framer-motion';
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

      {/* 3x3 Tech Stack Grid with Staggered AOS Zoom-In */}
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
    </div>
  );
}
