import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, RotateCcw, LogOut, Sparkles } from 'lucide-react';
import { NAV_ITEMS } from '../../data/dummyData';
import { useProject } from '../../context/ProjectContext';
import PrototypeFooter from './PrototypeFooter';

export default function AppShell({ children }) {
  const {
    currentView,
    navigateTo,
    mobileMenuOpen,
    setMobileMenuOpen,
    projectSubmitted,
    resetDemo,
    showToast,
  } = useProject();

  const activeNav = NAV_ITEMS.find((item) => item.id === currentView) || NAV_ITEMS[0];

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full justify-between">
      <div>
        <div className="flex items-center justify-between px-3 mb-6">
          <motion.button
            type="button"
            whileHover={{ x: 2 }}
            onClick={() => navigateTo('landing')}
            className="text-left group focus:outline-none cursor-pointer"
            title="Back to Welcome Screen"
          >
            <span className="text-[19px] font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              Dev Crew
            </span>
          </motion.button>
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <nav className="space-y-1" aria-label="Workspace navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = currentView === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileHover={{ x: isActive ? 0 : 3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                onClick={() => navigateTo(item.id)}
                className={`relative w-full text-left px-3.5 py-2.5 rounded-xl text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100 hover:bg-white/[0.05]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={isMobile ? 'mobileActivePill' : 'sidebarActivePill'}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl dc-sidebar-active"
                  />
                )}
                <span className="relative z-10 flex items-center justify-between">
                  <span>{item.label}</span>
                  {item.id === 'orchestrator' && projectSubmitted && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-300" />
                    </span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      {/* Subtle utility controls for live FYP demo presentation */}
      <div className="pt-4 mt-4 border-t border-white/8 space-y-1">
        {projectSubmitted && (
          <button
            type="button"
            onClick={resetDemo}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-slate-400 hover:text-cyan-300 hover:bg-white/[0.05] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset demo state</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => navigateTo('landing')}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-slate-400 hover:text-slate-200 hover:bg-white/[0.05] transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Welcome screen</span>
        </button>
        <button
          type="button"
          onClick={() => {
            showToast('Signed out of Dev Crew.', 'info');
            navigateTo('signin');
          }}
          className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-slate-400 hover:text-rose-300 hover:bg-white/[0.05] transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#f3f5fa]">
      <div className="flex-1 flex min-w-0">
        {/* Sticky Desktop Sidebar so window scrolling drives AOS natively */}
        <aside className="hidden lg:flex w-[228px] shrink-0 sticky top-0 h-[calc(100vh-34px)] bg-[#0e1428] border-r border-white/6 px-3.5 py-5 flex-col overflow-y-auto dark-scroll z-20">
          <SidebarContent />
        </aside>

        {/* Mobile / Tablet Slide-over Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden"
              />
              <motion.aside
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                className="fixed inset-y-0 left-0 w-[250px] bg-[#0e1428] px-3.5 py-5 z-50 lg:hidden shadow-2xl overflow-y-auto dark-scroll"
              >
                <SidebarContent isMobile />
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Column */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Sticky Mobile Top Bar */}
          <header className="lg:hidden sticky top-0 z-30 bg-[#0e1428]/95 backdrop-blur-md text-white px-4 py-3 flex items-center justify-between border-b border-white/8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-1.5 -ml-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <span className="font-bold text-base tracking-tight">Dev Crew</span>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/10 text-cyan-200">
              {activeNav.label}
            </span>
          </header>

          {/* Main Workspace Canvas (scrolls naturally with window for AOS) */}
          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 sm:py-6 pb-10">
            <div className="max-w-[1260px] mx-auto w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentView}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* Sticky Prototype Bottom Bar */}
      <div className="sticky bottom-0 z-30">
        <PrototypeFooter label={activeNav.footerTitle} />
      </div>
    </div>
  );
}
