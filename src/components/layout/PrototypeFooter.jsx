import React from 'react';

export default function PrototypeFooter({ label }) {
  return (
    <footer className="shrink-0 bg-[#0b1122] border-t border-white/10 px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-[11px] sm:text-xs select-none z-20">
      <span className="font-medium text-slate-200 truncate">{label}</span>
      <span className="shrink-0 rounded-full border border-white/12 bg-white/[0.04] px-3 py-0.5 text-[10px] sm:text-[11px] text-slate-300 tracking-wide">
        Proposed UI Prototype — Concept Demonstration
      </span>
    </footer>
  );
}
