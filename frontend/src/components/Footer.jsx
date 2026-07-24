import React from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800/80 bg-[#090d16] py-8 mt-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Info */}
        <div className="flex items-center space-x-2 text-xs">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>Page Pulse &copy; 2026. Production SDE Assessment Project.</span>
        </div>

        {/* Mandatory Digital Heroes Credit Link */}
        <div className="text-center sm:text-right">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 text-xs font-semibold transition-all shadow-sm"
          >
            <span>Built for Digital Heroes Training Task</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
