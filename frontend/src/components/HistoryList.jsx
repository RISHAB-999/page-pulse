import React from 'react';
import { History, ArrowUpRight, Trash2 } from 'lucide-react';

export default function HistoryList({ history, onSelect, onClear }) {
  if (!history || history.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto my-6 px-4">
      <div className="glass-panel p-5 rounded-2xl border border-slate-800/80">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800/60">
          <div className="flex items-center space-x-2 text-slate-300">
            <History className="w-4 h-4 text-cyan-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider">Recent Audits</h4>
          </div>
          <button
            onClick={onClear}
            className="text-xs text-slate-500 hover:text-rose-400 flex items-center space-x-1 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear History</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {history.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onSelect(item)}
              className="p-2.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 flex items-center justify-between text-left transition-all group"
            >
              <div className="overflow-hidden pr-2">
                <p className="text-xs font-semibold text-slate-200 truncate group-hover:text-cyan-300">
                  {item.url}
                </p>
                <p className="text-[10px] text-slate-400">
                  Status: {item.httpStatus} • {item.responseTimeMs}ms
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
