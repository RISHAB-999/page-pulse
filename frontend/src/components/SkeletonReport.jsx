import React from 'react';

export default function SkeletonReport() {
  return (
    <div className="w-full max-w-5xl mx-auto space-y-6 animate-pulse px-4">
      {/* Header Skeleton */}
      <div className="glass-panel p-6 rounded-2xl space-y-3">
        <div className="h-4 w-48 bg-slate-800 rounded"></div>
        <div className="h-8 w-3/4 bg-slate-800 rounded"></div>
        <div className="h-4 w-1/2 bg-slate-800/60 rounded"></div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="glass-panel p-5 rounded-xl space-y-3 h-32">
            <div className="h-3 w-20 bg-slate-800 rounded"></div>
            <div className="h-8 w-28 bg-slate-800 rounded"></div>
            <div className="h-3 w-full bg-slate-800/60 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
