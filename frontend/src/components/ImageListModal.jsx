import React from 'react';
import { X, ImageOff, ExternalLink } from 'lucide-react';

export default function ImageListModal({ isOpen, onClose, images, url }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center space-x-3">
            <div className="h-9 w-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <ImageOff className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Images Missing Alt Text</h3>
              <p className="text-xs text-slate-400">{images.length} image(s) detected without alt accessibility tags</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-3 divide-y divide-slate-800/60">
          {images.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <p className="text-sm font-medium">All images on this page contain valid alt text!</p>
            </div>
          ) : (
            images.map((img) => (
              <div key={img.index} className="pt-3 first:pt-0 flex items-start justify-between gap-4">
                <div className="space-y-1 overflow-hidden">
                  <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                    Image #{img.index}
                  </span>
                  <p className="text-xs text-slate-300 font-mono break-all line-clamp-2">
                    {img.src}
                  </p>
                </div>
                {img.src.startsWith('http') && (
                  <a
                    href={img.src}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                    title="Open image URL"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            ))
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
}
