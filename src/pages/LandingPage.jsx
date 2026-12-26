import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ConstellationCanvas from '../components/diagrams/ConstellationCanvas';
import { UNIVERSITY_INFO } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';

export default function LandingPage() {
  const { navigateTo } = useProject();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#060b1b] text-white flex flex-col items-center justify-center px-6 py-12 select-none">
      {/* Subtle cosmic radial gradients matching Screen 1 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 22% 24%, rgba(6, 182, 212, 0.16) 0%, transparent 45%), radial-gradient(circle at 78% 72%, rgba(99, 102, 241, 0.18) 0%, transparent 48%), linear-gradient(160deg, #060b1b 0%, #0a122a 55%, #0c1026 100%)',
        }}
      />

      {/* Animated neural constellation network */}
      <ConstellationCanvas />

      {/* Centered Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_24px_rgba(6,182,212,0.18)]"
        >
          {UNIVERSITY_INFO.brand}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="mt-4 text-xl sm:text-2xl md:text-[28px] font-medium text-slate-200/95 leading-snug max-w-xl"
        >
          A Multi-Agent AI Framework
          <br />
          for Automated SDLC
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="mt-10 sm:mt-12"
        >
          <p className="text-base sm:text-lg font-bold tracking-wide text-white">
            {UNIVERSITY_INFO.university}
          </p>
          <p className="mt-1 text-xs sm:text-sm text-slate-400 font-medium">
            {UNIVERSITY_INFO.college}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.42 }}
          className="mt-6"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-slate-200 backdrop-blur-xs">
            {UNIVERSITY_INFO.badge}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.52 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13.5px] font-medium text-slate-400"
        >
          {UNIVERSITY_INFO.team.map((member) => (
            <span key={member} className="hover:text-cyan-300 transition-colors">
              {member}
            </span>
          ))}
        </motion.div>

        {/* Interactive Launch Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.64 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => navigateTo('signin')}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white dc-gradient-btn cursor-pointer"
          >
            <span>Continue to Sign In</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            onClick={() => navigateTo('dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:text-white transition-colors cursor-pointer"
          >
            <span>Open Dashboard Directly</span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
