import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { DELIVERABLES_DATA } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';

export default function DeliverablesPage() {
  const { project, showToast, setPreviewDoc } = useProject();

  const handleDownloadClick = (e) => {
    e.stopPropagation();
    showToast('Prototype preview: file export is a proposed feature.', 'info');
  };

  return (
    <div className="space-y-5">
      {/* Header matching Screenshot 10 */}
      <div data-aos="fade-down" data-aos-duration="500">
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          Final deliverables
        </h1>
        <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
          {project.name}. Proposed downloadable formats.
        </p>
      </div>

      {/* 2-Column Deliverables Grid matching Screenshot 10 with Staggered AOS + Spring Micro-Interactions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DELIVERABLES_DATA.map((item, idx) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={idx * 65}
          >
            <motion.div
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              onClick={() => setPreviewDoc(item)}
              className="group bg-white rounded-2xl border border-slate-200/85 px-5 py-4 shadow-xs hover:shadow-lg hover:border-indigo-200 transition-shadow cursor-pointer flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                {/* Colored File Format Icon Tile with gentle hover tilt */}
                <div
                  className="w-11 h-12 rounded-xl flex items-end justify-center pb-2 text-white font-bold text-[10.5px] tracking-wide shrink-0 shadow-xs relative overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                  style={{ backgroundColor: item.badgeBg }}
                >
                  <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-white/25 rounded-bl-md" />
                  <span>{item.badge}</span>
                </div>

                <div className="min-w-0">
                  <h2 className="text-[14.5px] font-bold text-slate-900 group-hover:text-indigo-700 transition-colors truncate">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">{item.formats}</p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
                onClick={handleDownloadClick}
                className="w-9 h-9 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-indigo-50 hover:border-indigo-300 text-slate-600 hover:text-indigo-700 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                aria-label={`Download ${item.title}`}
                title="Proposed export"
              >
                <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </motion.button>
            </motion.div>
          </div>
        ))}

        {/* 8th Grid Slot: Review Notice Card matching Screenshot 10 */}
        <div data-aos="fade-up" data-aos-delay={460}>
          <div className="h-full bg-white rounded-2xl border border-slate-200/85 px-5 py-4 shadow-xs flex items-center justify-center text-center min-h-[82px]">
            <p className="text-xs sm:text-[13px] font-medium text-slate-500">
              All outputs should be reviewed by the team before use.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
