import React, { useState } from 'react';
import { Download, Copy, FileText, Printer, Check } from 'lucide-react';

export default function ExportMenu({ report }) {
  const [copiedType, setCopiedType] = useState(null);

  if (!report) return null;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    setCopiedType('json');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handleDownloadJson = () => {
    const filename = `pagepulse-audit-${new URL(report.url).hostname}.json`;
    const jsonStr = JSON.stringify(report, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyMarkdown = () => {
    const md = `
# Page Pulse Audit Report: ${report.url}
- **Audited At**: ${report.auditedAt}
- **HTTP Status**: ${report.httpStatus}
- **Response Time**: ${report.responseTimeMs} ms
- **Page Title**: ${report.pageTitle || 'Missing'}
- **Meta Description**: ${report.metaDescription || 'Missing'}
- **H1 Tag Count**: ${report.h1Count}
- **Images Missing Alt**: ${report.imagesMissingAltCount} / ${report.totalImages}
- **Approx Word Count**: ${report.wordCount}
    `.trim();

    navigator.clipboard.writeText(md);
    setCopiedType('markdown');
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-900/80 border border-slate-800">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
        Export & Sharing Options
      </span>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={handleCopyJson}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center space-x-1.5 transition-colors cursor-pointer"
          title="Copy raw JSON payload"
        >
          {copiedType === 'json' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copiedType === 'json' ? 'Copied JSON!' : 'Copy JSON'}</span>
        </button>

        <button
          onClick={handleDownloadJson}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center space-x-1.5 transition-colors cursor-pointer"
          title="Download report JSON file"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400" />
          <span>Export .json</span>
        </button>

        <button
          onClick={handleCopyMarkdown}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center space-x-1.5 transition-colors cursor-pointer"
          title="Copy report as Markdown"
        >
          {copiedType === 'markdown' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <FileText className="w-3.5 h-3.5 text-purple-400" />}
          <span>{copiedType === 'markdown' ? 'Copied Markdown!' : 'Copy Markdown'}</span>
        </button>

        <button
          onClick={handlePrintPdf}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center space-x-1.5 transition-colors cursor-pointer"
          title="Print or save as PDF"
        >
          <Printer className="w-3.5 h-3.5 text-amber-400" />
          <span>Print PDF</span>
        </button>
      </div>
    </div>
  );
}
