import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  Clock,
  Heading1,
  FileText,
  ImageOff,
  CheckCircle2,
  FileSearch,
  ExternalLink,
  Layers,
  RefreshCw,
  Copy,
  Check,
  AlertTriangle,
  Info
} from 'lucide-react';
import MetricCard from './MetricCard';
import ImageListModal from './ImageListModal';
import SeoScoreGauge from './SeoScoreGauge';
import ExportMenu from './ExportMenu';

export default function AuditReport({ report, onReset }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedH1, setCopiedH1] = useState(false);

  if (!report) return null;

  const {
    url,
    hostname,
    auditedAt,
    httpStatus,
    responseTimeMs,
    contentType,
    pageTitle,
    metaDescription,
    h1Count,
    h1Elements,
    totalImages,
    imagesMissingAltCount,
    imagesMissingAlt,
    wordCount,
    isClientSideRendered,
    spaNotice,
  } = report;

  const formattedDate = new Date(auditedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  // Status Badge Logic
  const getStatusBadge = (status) => {
    if (status >= 200 && status < 300) return { label: `${status} OK`, type: 'success' };
    if (status >= 300 && status < 400) return { label: `${status} Redirect`, type: 'warning' };
    if (status >= 400 && status < 500) return { label: `${status} Client Error`, type: 'danger' };
    return { label: `${status} Server Error`, type: 'danger' };
  };

  const statusBadge = getStatusBadge(httpStatus);

  const handleCopyHeadings = () => {
    if (!h1Elements || h1Elements.length === 0) return;
    navigator.clipboard.writeText(h1Elements.join('\n'));
    setCopiedH1(true);
    setTimeout(() => setCopiedH1(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-5xl mx-auto my-6 px-4 space-y-6"
    >
      {/* 1. Enhanced Success Experience Banner */}
      <div className="glass-panel p-5 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2 flex-wrap">
              <h3 className="text-base font-bold text-white">✓ Audit Completed Successfully</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-mono">
                {responseTimeMs} ms
              </span>
            </div>
            <p className="text-xs text-slate-300 pt-0.5">
              Host: <span className="font-mono text-cyan-300 font-semibold">{hostname || url}</span> • Time: <span className="text-slate-400 font-mono">{formattedDate}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center space-x-1.5 cursor-pointer shrink-0"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Run Another Audit</span>
        </button>
      </div>

      {/* 2. SPA / Client-Side Rendering Notice (If Detected) */}
      {isClientSideRendered && (
        <div className="glass-panel p-4 rounded-2xl border border-amber-500/30 bg-amber-950/20 flex items-start space-x-3 text-amber-200 text-xs leading-relaxed shadow-lg">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-white uppercase tracking-wider text-[11px] block">
              Single-Page Application (SPA) Detected
            </span>
            <p>
              {spaNotice || 'This website appears to render most content using JavaScript. Results are based on the initial static HTML response.'}
            </p>
          </div>
        </div>
      )}

      {/* 3. Transparent SEO Health Score Gauge */}
      <SeoScoreGauge report={report} />

      {/* 4. Export & Sharing Suite */}
      <ExportMenu report={report} />

      {/* 5. Metric Cards Grid (With Improved Text & Explanations) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: HTTP Status */}
        <MetricCard
          title="HTTP Status"
          value={httpStatus}
          explanation={`Server returned HTTP ${httpStatus} status code`}
          icon={CheckCircle2}
          badge={statusBadge.label}
          badgeType={statusBadge.type}
        />

        {/* Metric 2: Response Speed */}
        <MetricCard
          title="Response Speed"
          value={`${responseTimeMs} ms`}
          explanation={responseTimeMs < 500 ? 'Excellent response speed' : 'Moderate response latency'}
          icon={Clock}
          badge={responseTimeMs < 500 ? 'Fast' : 'Average'}
          badgeType={responseTimeMs < 500 ? 'success' : 'warning'}
        />

        {/* Metric 3: Page Title (Shows actual text + character length) */}
        <MetricCard
          title="Page Title"
          value={pageTitle ? `Length: ${pageTitle.length} chars` : 'Missing Title'}
          displayContent={pageTitle || 'No <title> tag found in HTML head'}
          explanation={pageTitle ? 'Title tag present for search indexers' : 'Search engines cannot identify document title'}
          icon={Globe}
          badge={pageTitle ? 'Passed' : 'Missing'}
          badgeType={pageTitle ? 'success' : 'danger'}
        />

        {/* Metric 4: Meta Description (Shows actual text or explanation) */}
        <MetricCard
          title="Meta Description"
          value={metaDescription ? `Length: ${metaDescription.length} chars` : 'No Meta Description'}
          displayContent={metaDescription || 'No meta description found.'}
          explanation={metaDescription ? 'Snippet present for search engine results' : 'Search engines will not display a customized page summary snippet'}
          icon={FileSearch}
          badge={metaDescription ? 'Passed' : 'Missing'}
          badgeType={metaDescription ? 'success' : 'warning'}
        />

        {/* Metric 5: H1 Heading Count */}
        <MetricCard
          title="H1 Heading Count"
          value={h1Count}
          explanation={
            h1Count === 1 
              ? 'Optimal single main heading structure' 
              : h1Count === 0 
              ? (isClientSideRendered ? 'No H1 detected. This page may use client-side rendering.' : 'No <h1> tag detected in document body.') 
              : `Multiple H1 tags detected (${h1Count})`
          }
          icon={Heading1}
          badge={h1Count === 1 ? 'Optimal' : h1Count === 0 ? 'Warning' : 'Notice'}
          badgeType={h1Count === 1 ? 'success' : 'warning'}
        />

        {/* Metric 6: Images Missing Alt Text */}
        <MetricCard
          title="Missing Alt Text"
          value={`${imagesMissingAltCount} / ${totalImages}`}
          explanation={`Out of ${totalImages} image(s), ${imagesMissingAltCount} lack alt accessibility text`}
          icon={ImageOff}
          badge={imagesMissingAltCount === 0 ? '100% Valid' : 'Needs Fix'}
          badgeType={imagesMissingAltCount === 0 ? 'success' : 'danger'}
          isClickable={imagesMissingAltCount > 0}
          onClick={() => setIsModalOpen(true)}
        />

        {/* Metric 7: Word Count */}
        <MetricCard
          title="Approx. Word Count"
          value={isClientSideRendered && wordCount < 30 ? 'CSR Page' : wordCount.toLocaleString()}
          explanation={
            isClientSideRendered && wordCount < 30
              ? 'Unable to calculate because page content is rendered dynamically via JavaScript.'
              : wordCount > 300 
              ? 'Substantial body content volume' 
              : 'Thin body content volume'
          }
          icon={FileText}
          badge={wordCount > 300 ? 'Substantial' : 'Thin'}
          badgeType={wordCount > 300 ? 'success' : 'warning'}
        />

        {/* Metric 8: Content Type */}
        <MetricCard
          title="Content Type"
          value="HTML"
          displayContent={contentType}
          explanation="Verified text/html document stream"
          icon={Layers}
          badge="Verified"
          badgeType="success"
        />

      </div>

      {/* 6. Detailed Headings & Metadata Breakdown */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-lg font-bold text-white">
            Extracted Metadata & Heading Inspection
          </h3>
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-cyan-400 hover:underline flex items-center space-x-1 font-mono"
          >
            <span>Open Target Site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Title & Description Inspection Box */}
          <div className="space-y-4">
            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Full Title Tag</span>
              <p className="text-sm font-medium text-white select-all">
                {pageTitle || <span className="text-rose-400 italic">No Title Tag Found</span>}
              </p>
            </div>

            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Full Meta Description</span>
              <p className="text-sm text-slate-300 leading-relaxed select-all">
                {metaDescription || <span className="text-amber-400 italic">No meta description found. Search engines will generate automated content previews.</span>}
              </p>
            </div>
          </div>

          {/* H1 Headings List */}
          <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                Extracted H1 Headings ({h1Count})
              </span>

              {h1Elements && h1Elements.length > 0 && (
                <button
                  onClick={handleCopyHeadings}
                  className="text-[11px] font-medium text-slate-400 hover:text-cyan-400 flex items-center space-x-1 transition-colors cursor-pointer"
                >
                  {copiedH1 ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedH1 ? 'Copied' : 'Copy H1s'}</span>
                </button>
              )}
            </div>

            {h1Elements && h1Elements.length > 0 ? (
              <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {h1Elements.map((h1, i) => (
                  <li key={i} className="text-xs text-slate-200 bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 font-mono">
                    <span className="text-cyan-400 font-bold mr-2">H1 #{i + 1}:</span>
                    {h1}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-amber-400 italic">
                {isClientSideRendered
                  ? 'No H1 detected in initial HTML stream. This page may render headings dynamically via JavaScript.'
                  : 'No <h1> elements detected in document body.'}
              </p>
            )}
          </div>

        </div>
      </div>

      {/* Modal for images missing alt text */}
      <ImageListModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        images={imagesMissingAlt}
        url={url}
      />
    </motion.div>
  );
}
