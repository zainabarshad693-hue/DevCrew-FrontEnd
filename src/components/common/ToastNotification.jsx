import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProject } from '../../context/ProjectContext';

export default function ToastNotification() {
  const { toast } = useProject();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed bottom-12 right-4 sm:right-6 z-50 max-w-sm rounded-xl bg-[#0f172a] text-white text-xs sm:text-[13px] font-medium px-4 py-2.5 shadow-2xl border border-white/12 flex items-center gap-2.5"
          role="status"
          aria-live="polite"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0 animate-pulse" />
          <span>{toast}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
