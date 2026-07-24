import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ChevronDown, ChevronUp, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { calculateSeoScore } from '../utils/seoScoreCalculator';

export default function SeoScoreGauge({ report }) {
  const [showFactors, setShowFactors] = useState(false);
  const { score, status, color, factors } = calculateSeoScore(report);

  // SVG Radial Math
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColorClasses = () => {
    switch (color) {
      case 'emerald':
        return {
          stroke: '#10b981',
          text: 'text-emerald-400',
          badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        };
      case 'cyan':
        return {
          stroke: '#0ea5e9',
          text: 'text-cyan-400',
          badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
        };
      case 'amber':
        return {
          stroke: '#f59e0b',
          text: 'text-amber-400',
          badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        };
      default:
        return {
          stroke: '#f43f5e',
          text: 'text-rose-400',
          badge: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
        };
    }
  };

  const theme = getColorClasses();

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass-panel p-6 rounded-2xl border border-slate-800/80 shadow-2xl relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Info & Score Title */}
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Award className="w-4 h-4" />
            <span>SEO & Technical Health Assessment</span>
          </div>
          
          <h3 className="text-2xl font-extrabold text-white">
            Overall Health Score
          </h3>
          
          <p className="text-xs text-slate-400 max-w-md">
            Weighted diagnostic score evaluated across status code, latency, title length, meta description, heading structure, and alt text accessibility.
          </p>

          {/* Expandable Breakdown Toggle Button */}
          <div className="pt-2">
            <button
              onClick={() => setShowFactors(!showFactors)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-cyan-300 hover:text-white transition-all cursor-pointer shadow-sm"
              aria-label="Toggle score breakdown factors"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{showFactors ? 'Hide Transparent Score Breakdown' : 'View Transparent Score Breakdown (+/-)'}</span>
              {showFactors ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Right Animated Circular Gauge */}
        <div className="relative flex flex-col items-center justify-center shrink-0">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                className="stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              <motion.circle
                cx="70"
                cy="70"
                r={radius}
                stroke={theme.stroke}
                strokeWidth="10"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className={`text-3xl font-black ${theme.text} tracking-tight font-mono`}>
                {score}
              </span>
              <span className="text-[10px] font-semibold uppercase text-slate-400 tracking-wider">
                out of 100
              </span>
            </div>
          </div>

          <span className={`mt-2 px-3.5 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${theme.badge}`}>
            {status}
          </span>
        </div>

      </div>

      {/* Transparent Score Breakdown Panel */}
      {showFactors && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-6 pt-5 border-t border-slate-800/80 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Transparent Score Addition / Deduction Items
            </h4>
            <span className="text-[11px] font-mono text-cyan-400 font-semibold">Total: {score}/100</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
            {factors.map((factor, idx) => (
              <div key={idx} className="bg-slate-900/80 p-3 rounded-xl border border-slate-800/80 flex items-center justify-between space-x-3">
                <div className="flex items-center space-x-2.5 overflow-hidden">
                  {factor.pass ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                  <div className="overflow-hidden">
                    <p className="text-xs font-bold text-slate-200 truncate">{factor.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{factor.desc}</p>
                  </div>
                </div>

                <span
                  className={`text-xs font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${
                    factor.delta.startsWith('+')
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      : factor.delta === 'N/A'
                      ? 'bg-slate-800 text-slate-400 border-slate-700'
                      : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  }`}
                >
                  {factor.delta}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
