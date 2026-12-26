import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText } from 'lucide-react';
import { useProject } from '../../context/ProjectContext';

export default function DocumentPreviewModal() {
  const { previewDoc, setPreviewDoc, showToast } = useProject();

  useEffect(() => {
    if (!previewDoc) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc, setPreviewDoc]);

  return (
    <AnimatePresence>
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
            className="absolute inset-0 bg-slate-950/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-xs"
                  style={{ backgroundColor: previewDoc.badgeBg }}
                >
                  {previewDoc.badge}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 text-base">{previewDoc.title}</h3>
                  <p className="text-xs text-slate-500">Proposed formats: {previewDoc.formats}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">{previewDoc.summary}</p>
              <div className="rounded-xl bg-[#0e1428] text-slate-200 p-4 font-mono text-xs space-y-2 border border-slate-800">
                <div className="flex items-center gap-1.5 text-cyan-400 text-[11px] uppercase tracking-wider mb-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Dummy Artefact Preview</span>
                </div>
                {previewDoc.previewLines.map((line, i) => (
                  <div key={i} className="leading-relaxed text-slate-200/95">
                    {line}
                  </div>
                ))}
              </div>
            </div>

            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500">All outputs should be reviewed before use.</span>
              <button
                type="button"
                onClick={() => {
                  setPreviewDoc(null);
                  showToast('Prototype preview: file export is a proposed feature.', 'info');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white dc-gradient-btn cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export ({previewDoc.badge})</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
