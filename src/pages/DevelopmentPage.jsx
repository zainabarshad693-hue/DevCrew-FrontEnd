import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen, Copy, Check } from 'lucide-react';
import { CODE_FILES, EXPLORER_TREE } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';
import CodeHighlighter from '../components/diagrams/CodeHighlighter';

function TreeNode({ node, depth = 0, selectedPath, onSelect, qaResolved }) {
  const [open, setOpen] = useState(node.defaultOpen ?? true);

  if (node.type === 'folder') {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          style={{ paddingLeft: `${depth * 14 + 10}px` }}
          className="w-full flex items-center gap-1.5 py-1.5 pr-3 text-left text-xs text-slate-300 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors cursor-pointer"
        >
          {open ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          )}
          {open ? (
            <FolderOpen className="w-3.5 h-3.5 text-cyan-400/80 shrink-0" />
          ) : (
            <Folder className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          )}
          <span className="truncate font-medium">{node.name}</span>
        </button>

        <AnimatePresence initial={false}>
          {open && node.children && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="overflow-hidden"
            >
              {node.children.map((child) => (
                <TreeNode
                  key={child.path || child.name}
                  node={child}
                  depth={depth + 1}
                  selectedPath={selectedPath}
                  onSelect={onSelect}
                  qaResolved={qaResolved}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  const isSelected = selectedPath === node.path;
  const isPatchedLoan = qaResolved && node.path === 'app/routes/loans.py';

  return (
    <motion.button
      type="button"
      whileHover={{ x: isSelected ? 0 : 2 }}
      onClick={() => onSelect(node.path)}
      style={{ paddingLeft: `${depth * 14 + 24}px` }}
      className={`w-full flex items-center justify-between gap-2 py-1.5 pr-3 text-left text-xs rounded-md transition-colors cursor-pointer ${
        isSelected
          ? 'bg-indigo-500/25 text-white font-semibold border-l-2 border-cyan-400'
          : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.04]'
      }`}
    >
      <span className="flex items-center gap-1.5 truncate">
        <FileCode2
          className={`w-3.5 h-3.5 shrink-0 ${
            isSelected ? 'text-cyan-300' : 'text-slate-500'
          }`}
        />
        <span className="truncate">{node.name}</span>
      </span>
      {isPatchedLoan && (
        <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold shrink-0">
          Fixed
        </span>
      )}
    </motion.button>
  );
}

export default function DevelopmentPage() {
  const { qaResolved, showToast } = useProject();
  const [selectedPath, setSelectedPath] = useState('app/routes/books.py');
  const [copied, setCopied] = useState(false);

  const fileObj = CODE_FILES[selectedPath] || CODE_FILES['app/routes/books.py'];
  const showingPatchedLoan = qaResolved && selectedPath === 'app/routes/loans.py';
  const activeCode = showingPatchedLoan ? fileObj.patchedContent : fileObj.content;

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(activeCode).catch(() => {});
    }
    setCopied(true);
    showToast(`Copied ${fileObj.name} preview to clipboard.`, 'success');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-5">
      {/* Header matching Screenshot 8 */}
      <div
        data-aos="fade-down"
        data-aos-duration="500"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
      >
        <div>
          <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
            Development Agent
          </h1>
          <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
            Suggests a folder structure and code templates.
          </p>
        </div>
        <span className="self-start sm:self-auto inline-flex items-center px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold shrink-0">
          Preview only. Code is not executed.
        </span>
      </div>

      {/* VS Code-style 3-Pane Dark Preview matching Screenshot 8 */}
      <div
        data-aos="zoom-in-up"
        data-aos-delay="80"
        className="rounded-2xl bg-[#0e1526] border border-slate-800 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[470px]"
      >
        {/* Left Pane: Explorer */}
        <div className="lg:col-span-3 bg-[#0b1020] border-b lg:border-b-0 lg:border-r border-white/8 flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 text-[11.5px] font-semibold uppercase tracking-wider text-slate-400">
            Explorer
          </div>
          <div className="p-2 overflow-y-auto dark-scroll max-h-[240px] lg:max-h-none flex-1 space-y-0.5">
            {EXPLORER_TREE.map((node) => (
              <TreeNode
                key={node.name}
                node={node}
                selectedPath={selectedPath}
                onSelect={setSelectedPath}
                qaResolved={qaResolved}
              />
            ))}
          </div>
        </div>

        {/* Center Pane: Code Viewer with Smooth File Switch Animation */}
        <div className="lg:col-span-6 flex flex-col min-w-0 bg-[#0f172a]">
          <div className="px-4 py-2.5 border-b border-white/8 bg-[#0c1324] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs sm:text-[13px] font-semibold text-slate-100 truncate">
                {fileObj.name}
              </span>
              {showingPatchedLoan && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse">
                  QA-01 Patched
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[10.5px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/10">
                Read-only preview
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={handleCopy}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Copy template code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </motion.button>
            </div>
          </div>

          <div className="flex-1 overflow-auto dark-scroll">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedPath}-${showingPatchedLoan}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                <CodeHighlighter
                  code={activeCode}
                  language={fileObj.language}
                  highlightLines={showingPatchedLoan ? [12, 13] : []}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Pane: Agent Notes */}
        <div className="lg:col-span-3 bg-[#0b1020] border-t lg:border-t-0 lg:border-l border-white/8 flex flex-col">
          <div className="px-4 py-3 border-b border-white/8 text-[11.5px] font-semibold text-slate-300">
            Agent notes
          </div>
          <div className="p-3.5 space-y-2.5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPath}
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -4 }}
                transition={{ duration: 0.2 }}
                className="space-y-2.5"
              >
                {fileObj.notes.map((note) => (
                  <div
                    key={note}
                    className="rounded-xl bg-white/[0.04] border border-white/8 px-3.5 py-3 text-xs text-slate-300 leading-relaxed hover:border-cyan-500/30 transition-colors"
                  >
                    {note}
                  </div>
                ))}
                {showingPatchedLoan && (
                  <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3.5 py-3 text-xs text-emerald-200 leading-relaxed">
                    QA feedback applied: added copy availability guard before loan creation (FR-03).
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
