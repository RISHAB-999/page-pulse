import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, FileSearch, ArrowRight, Eye, Code2, Cpu } from 'lucide-react';

export default function EmptyState({ onPresetClick }) {
  const featureCards = [
    {
      icon: Zap,
      title: 'In-Memory Stream Parsing',
      desc: 'Instant HTML DOM analysis powered by Cheerio in ~10ms execution latency.',
      color: 'from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/20',
    },
    {
      icon: Eye,
      title: 'Image Alt Accessibility',
      desc: 'Scans all image elements on page and highlights missing accessibility tags.',
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/20',
    },
    {
      icon: FileSearch,
      title: 'SEO Metadata Inspection',
      desc: 'Checks title length, meta description, H1 hierarchy, and clean body word count.',
      color: 'from-purple-500/20 to-indigo-500/10 text-purple-400 border-purple-500/20',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-5xl mx-auto px-4 my-8 space-y-8"
    >
      {/* Empty State Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-800 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none"></div>

        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-semibold text-cyan-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>Ready for URL Audit</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Comprehensive Web Diagnostics Engine
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Enter any public website URL above to generate an immediate diagnostic audit report, inspect metadata tags, check heading structure, and evaluate accessibility.
          </p>

          {/* Preset Buttons */}
          <div className="pt-4 flex flex-wrap justify-center items-center gap-3">
            <span className="text-xs font-medium text-slate-400">Try Sample Audits:</span>
            <button
              onClick={() => onPresetClick('https://digitalheroesco.com')}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-cyan-950/60 hover:text-cyan-300 text-slate-300 border border-slate-700/80 text-xs font-mono transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <span>digitalheroesco.com</span>
              <ArrowRight className="w-3 h-3 text-cyan-400" />
            </button>
            <button
              onClick={() => onPresetClick('https://github.com')}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-cyan-950/60 hover:text-cyan-300 text-slate-300 border border-slate-700/80 text-xs font-mono transition-all flex items-center space-x-1.5 cursor-pointer shadow-sm"
            >
              <span>github.com</span>
              <ArrowRight className="w-3 h-3 text-cyan-400" />
            </button>
          </div>
        </div>
      </div>

      {/* 3 SaaS Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {featureCards.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className={`glass-panel p-6 rounded-2xl border bg-gradient-to-b ${feat.color} transition-all shadow-lg space-y-3`}
            >
              <div className="h-10 w-10 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white">{feat.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
