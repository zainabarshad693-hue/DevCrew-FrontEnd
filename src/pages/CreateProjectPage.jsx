import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { LANGUAGE_PRESETS, PROJECT_TYPES } from '../data/dummyData';
import { useProject } from '../context/ProjectContext';

export default function CreateProjectPage() {
  const { project, submitProject, showToast } = useProject();

  const [name, setName] = useState(project.name || LANGUAGE_PRESETS.English.projectName);
  const [description, setDescription] = useState(
    project.description || LANGUAGE_PRESETS.English.description
  );
  const [type, setType] = useState(project.type || 'Web Application');
  const [language, setLanguage] = useState(project.language || 'English');
  const [isTypingDemo, setIsTypingDemo] = useState(false);
  const typingTimerRef = useRef(null);

  const isUrdu = language === 'Urdu (اردو)';

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, []);

  // Smooth typewriter animation when clicking sample presets
  const animateTypeText = (targetText) => {
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setIsTypingDemo(true);
    let idx = 0;
    setDescription('');
    typingTimerRef.current = setInterval(() => {
      idx += 3;
      if (idx >= targetText.length) {
        setDescription(targetText);
        clearInterval(typingTimerRef.current);
        setIsTypingDemo(false);
      } else {
        setDescription(targetText.slice(0, idx));
      }
    }, 18);
  };

  const handleLanguageChange = (langKey) => {
    setLanguage(langKey);
    const preset = LANGUAGE_PRESETS[langKey];
    if (preset) {
      animateTypeText(preset.description);
    }
  };

  const applyRomanUrduExample = () => {
    setName('Smart Library Management System');
    setLanguage('Roman Urdu');
    animateTypeText(
      'Mujhe library ke liye aik system chahiye jahan students books search aur issue karwa sakein.'
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    setIsTypingDemo(false);
    if (!name.trim() || !description.trim()) {
      showToast('Please enter a project name and description.', 'warn');
      return;
    }
    submitProject({
      name: name.trim(),
      description: description.trim(),
      type,
      language,
    });
  };

  return (
    <div className="space-y-5">
      <div data-aos="fade-down" data-aos-duration="500">
        <h1 className="text-2xl sm:text-[26px] font-bold text-slate-900 tracking-tight">
          Create new project
        </h1>
        <p className="text-xs sm:text-[13.5px] text-slate-500 mt-0.5">
          Describe the software you want to plan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Project Submission Form Card matching Screenshot 4 */}
        <form
          data-aos="fade-right"
          data-aos-delay="80"
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/85 p-5 sm:p-7 shadow-xs space-y-5"
        >
          {/* Project Name */}
          <div>
            <label
              htmlFor="proj-name"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Project name
            </label>
            <input
              id="proj-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Smart Library Management System"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-cyan-400 focus:ring-3 focus:ring-cyan-400/20"
            />
          </div>

          {/* Project Description — crisp cyan border matching Screenshot 4 */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="proj-desc"
                className="block text-xs font-semibold text-slate-700"
              >
                Project description
              </label>
              {isTypingDemo && (
                <span className="text-[11px] font-medium text-cyan-600 animate-pulse">
                  Typing sample...
                </span>
              )}
            </div>
            <textarea
              id="proj-desc"
              rows={5}
              dir={isUrdu ? 'rtl' : 'ltr'}
              value={description}
              onChange={(e) => {
                if (typingTimerRef.current) clearInterval(typingTimerRef.current);
                setIsTypingDemo(false);
                setDescription(e.target.value);
              }}
              placeholder="Describe the features, users, and goals of your software idea..."
              className={`w-full rounded-xl border-2 border-cyan-400/80 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-cyan-500 focus:ring-3 focus:ring-cyan-400/20 resize-y ${
                isUrdu ? 'font-urdu text-right text-base' : 'leading-relaxed'
              }`}
            />
          </div>

          {/* Project Type & Input Language Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label
                htmlFor="proj-type"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Project type
              </label>
              <select
                id="proj-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition-all focus:bg-white focus:border-cyan-400 focus:ring-3 focus:ring-cyan-400/20 cursor-pointer"
              >
                {PROJECT_TYPES.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Input language
              </span>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100/90 p-1 border border-slate-200/80">
                {Object.keys(LANGUAGE_PRESETS).map((langKey) => {
                  const selected = language === langKey;
                  return (
                    <button
                      key={langKey}
                      type="button"
                      onClick={() => handleLanguageChange(langKey)}
                      className={`relative py-2 px-2 rounded-lg text-[11.5px] sm:text-xs font-semibold transition-colors cursor-pointer truncate ${
                        selected ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="langPill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-white shadow-xs border border-slate-200/80"
                        />
                      )}
                      <span className="relative z-10">{langKey}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-1">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white dc-gradient-btn cursor-pointer"
            >
              Submit Project
            </motion.button>
          </div>
        </form>

        {/* Right Helper Card matching Screenshot 4 */}
        <aside className="lg:col-span-4 space-y-4">
          <div
            data-aos="fade-left"
            data-aos-delay="140"
            className="bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs dc-card-hover"
          >
            <h2 className="text-[14px] font-bold text-slate-900">
              Also accepted: Roman Urdu
            </h2>
            <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
              &ldquo;Mujhe library ke liye aik system chahiye jahan students books search aur issue
              karwa sakein.&rdquo;
            </p>
            <motion.button
              type="button"
              whileHover={{ x: 2 }}
              onClick={applyRomanUrduExample}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fill this Roman Urdu example</span>
            </motion.button>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="220"
            className="bg-white rounded-2xl border border-slate-200/85 p-5 shadow-xs dc-card-hover"
          >
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              How Dev Crew processes input
            </h3>
            <ul className="mt-2.5 space-y-2.5 text-xs text-slate-500">
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-500 shrink-0" />
                <span>Main Orchestrator routes your idea across 4 specialized agents.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                <span>Generates SRS, database schema, UML diagrams, and code previews.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span>Quality Assurance reviews requirements and flags issues before export.</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
