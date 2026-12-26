import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useProject } from '../context/ProjectContext';
import PrototypeFooter from '../components/layout/PrototypeFooter';

export default function SignInPage() {
  const { navigateTo, showToast } = useProject();
  const [email, setEmail] = useState('student@example.com');
  const [password, setPassword] = useState('••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!email.trim() || !password.trim()) {
      showToast('Please enter both email and password.', 'error');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      showToast('Signed in to Dev Crew workspace.', 'success');
      navigateTo('dashboard');
    }, 520);
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0a1026] relative overflow-hidden">
      {/* Subtle dark navy-violet gradient + animated floating orbs matching Screen 2 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(145deg, #090f24 0%, #101635 55%, #161336 100%)',
        }}
      />
      <div
        className="absolute top-[10%] right-[14%] w-96 h-96 rounded-full blur-3xl pointer-events-none animate-orb-slow"
        style={{ background: 'radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[12%] left-[12%] w-80 h-80 rounded-full blur-3xl pointer-events-none animate-orb-reverse"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)' }}
      />

      {/* Centered Login Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-10 relative z-10">
        <motion.div
          data-aos="zoom-in"
          data-aos-duration="550"
          initial={{ opacity: 0, y: 22, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[390px] rounded-2xl bg-white p-7 sm:p-8 shadow-[0_24px_60px_-15px_rgba(2,6,23,0.68)] border border-slate-100"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-[22px] font-bold text-slate-900 tracking-tight">
              Sign in to Dev Crew
            </h1>
            <p className="text-xs text-slate-500 mt-1">Proposed login screen</p>
          </motion.div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
            >
              <label
                htmlFor="dc-email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Email
              </label>
              <input
                id="dc-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-cyan-400 focus:ring-3 focus:ring-cyan-400/20"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
            >
              <label
                htmlFor="dc-password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="dc-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border-2 border-cyan-400/80 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-800 outline-none transition-all focus:border-cyan-500 focus:ring-3 focus:ring-cyan-400/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>

            <motion.button
              type="submit"
              disabled={submitting}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              whileTap={{ scale: 0.98 }}
              className="mt-2 w-full rounded-xl py-2.5 text-sm font-semibold text-white dc-gradient-btn flex items-center justify-center gap-2 cursor-pointer disabled:opacity-80"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign in</span>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Exact Bottom Bar matching Screen 2 */}
      <PrototypeFooter label="Sign in" />
    </div>
  );
}
