import React from 'react';
import { motion } from 'framer-motion';

export default function MetricCard({
  title,
  value,
  displayContent,
  explanation,
  icon: Icon,
  badge,
  badgeType = 'info',
  onClick,
  isClickable = false,
}) {
  const getBadgeStyle = () => {
    switch (badgeType) {
      case 'success':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'warning':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'danger':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default:
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      onClick={isClickable ? onClick : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick && onClick();
        }
      }}
      className={`glass-panel p-5 rounded-2xl border border-slate-800/80 transition-all duration-200 relative group overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 ${
        isClickable ? 'cursor-pointer hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 flex-1 min-w-0">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
          
          <div className="flex items-baseline space-x-2 flex-wrap">
            <h4 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
              {value}
            </h4>
            {badge && (
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getBadgeStyle()}`}>
                {badge}
              </span>
            )}
          </div>
        </div>

        <div className="h-10 w-10 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:scale-105 transition-transform shadow-sm">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Actual Content Display (Title / Meta Description text) */}
      {displayContent && (
        <div className="mt-3 p-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs font-medium text-slate-200 leading-relaxed truncate" title={typeof displayContent === 'string' ? displayContent : ''}>
          {displayContent}
        </div>
      )}

      {/* Explanatory subtitle */}
      {explanation && (
        <p className="mt-2.5 text-xs text-slate-400 line-clamp-2 leading-relaxed border-t border-slate-800/60 pt-2">
          {explanation}
        </p>
      )}

      {isClickable && (
        <div className="mt-2 text-[11px] font-semibold text-cyan-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
          <span>View Details &rarr;</span>
        </div>
      )}
    </motion.div>
  );
}
