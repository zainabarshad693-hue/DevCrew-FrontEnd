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
            'linear-gradient(160deg, #060b1b 0%, #0a122a 55%, #0c1026 100%)',
        }}
      />

      {/* Animated floating ambient aurora orbs */}
      <div
        className="absolute -top-24 left-[12%] w-[420px] h-[420px] rounded-full pointer-events-none blur-3xl animate-orb-slow"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.22) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-28 right-[10%] w-[460px] h-[460px] rounded-full pointer-events-none blur-3xl animate-orb-reverse"
        style={{ background: 'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, transparent 70%)' }}
      />

      {/* Animated neural constellation network */}
      <ConstellationCanvas />

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <motion.h1
          data-aos="zoom-in"
          data-aos-duration="700"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight dc-hero-shimmer drop-shadow-[0_6px_28px_rgba(6,182,212,0.22)]"
        >
          {UNIVERSITY_INFO.brand}
        </motion.h1>

        <motion.p
          data-aos="fade-up"
          data-aos-delay="120"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-xl sm:text-2xl md:text-[28px] font-medium text-slate-200/95 leading-snug max-w-xl"
        >
          A Multi-Agent AI Framework
          <br />
          for Automated SDLC
        </motion.p>

        <motion.div
          data-aos="fade-up"
          data-aos-delay="220"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28 }}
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
          data-aos="zoom-in"
          data-aos-delay="300"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.38 }}
          className="mt-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-slate-200 backdrop-blur-xs shadow-[0_0_24px_rgba(6,182,212,0.12)]">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>{UNIVERSITY_INFO.badge}</span>
          </span>
        </motion.div>

        <motion.div
          data-aos="fade-up"
          data-aos-delay="380"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13.5px] font-medium text-slate-400"
        >
          {UNIVERSITY_INFO.team.map((member, idx) => (
            <motion.span
              key={member}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.08 }}
              whileHover={{ y: -2, color: '#67e8f9' }}
              className="transition-colors cursor-default"
            >
              {member}
            </motion.span>
          ))}
        </motion.div>

        {/* Interactive Launch Actions */}
        <motion.div
          data-aos="fade-up"
          data-aos-delay="460"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.64 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigateTo('signin')}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white dc-gradient-btn cursor-pointer"
          >
            <span>Continue to Sign In</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigateTo('dashboard')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 border border-white/12 bg-white/[0.04] hover:text-white transition-colors cursor-pointer"
          >
            <span>Open Dashboard Directly</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
