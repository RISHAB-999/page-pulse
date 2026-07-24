import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe, Sparkles, ArrowRight, Command } from 'lucide-react';

export default function AuditInput({ onAudit, isLoading, initialUrl = '' }) {
  const [inputUrl, setInputUrl] = useState(initialUrl);
  const inputRef = useRef(null);

  // Keyboard shortcut: Pressing '/' or 'Ctrl+K' / 'Cmd+K' focuses the search input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      } else if (e.key === '/' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputUrl.trim() || isLoading) return;
    onAudit(inputUrl.trim());
  };

  const handlePresetClick = (presetUrl) => {
    setInputUrl(presetUrl);
    onAudit(presetUrl);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="glass-panel p-6 rounded-2xl shadow-2xl relative overflow-hidden border border-slate-800"
      >
        <div className="absolute -right-16 -top-16 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            
            <div className="relative w-full flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Globe className="w-5 h-5 text-cyan-400" />
              </div>

              <input
                ref={inputRef}
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Enter website URL to audit (e.g. digitalheroesco.com)..."
                disabled={isLoading}
                aria-label="Target website URL for audit"
                className="w-full pl-11 pr-16 py-3.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all shadow-inner text-sm sm:text-base font-sans"
              />

              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none hidden sm:flex">
                <kbd className="px-2 py-1 text-[10px] font-mono text-slate-400 bg-slate-800 border border-slate-700 rounded-md flex items-center space-x-1 shadow-sm">
                  <Command className="w-2.5 h-2.5" />
                  <span>K</span>
                </kbd>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || !inputUrl.trim()}
              className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm sm:text-base shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Auditing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Run Audit</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          </div>

          {/* Quick Preset Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-medium mr-1 flex items-center">
              Quick Test:
            </span>
            <button
              type="button"
              onClick={() => handlePresetClick('https://digitalheroesco.com')}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-cyan-900/40 hover:text-cyan-300 text-slate-300 border border-slate-700/50 transition-colors cursor-pointer"
            >
              digitalheroesco.com
            </button>
            <button
              type="button"
              onClick={() => handlePresetClick('https://github.com')}
              className="px-2.5 py-1 rounded-md bg-slate-800/80 hover:bg-cyan-900/40 hover:text-cyan-300 text-slate-300 border border-slate-700/50 transition-colors cursor-pointer"
            >
              github.com
            </button>
            <button
              type="button"
              onClick={() => handlePresetClick('invalid-domain-test-xyz')}
              className="px-2.5 py-1 rounded-md bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/50 transition-colors cursor-pointer"
            >
              Invalid Domain Test
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
