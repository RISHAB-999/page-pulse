import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import AuditInput from './components/AuditInput';
import AuditReport from './components/AuditReport';
import SkeletonReport from './components/SkeletonReport';
import ErrorAlert from './components/ErrorAlert';
import EmptyState from './components/EmptyState';
import HistoryList from './components/HistoryList';
import Footer from './components/Footer';
import { runUrlAudit } from './services/api';

const LOCAL_STORAGE_KEY = 'pagepulse_audit_history';

export default function App() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);
  const [lastSubmittedUrl, setLastSubmittedUrl] = useState('');

  // Load audit history on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (err) {
      console.warn('Failed to parse audit history from localStorage:', err);
    }
  }, []);

  const saveToHistory = (newReport) => {
    try {
      const updated = [
        {
          url: newReport.url,
          httpStatus: newReport.httpStatus,
          responseTimeMs: newReport.responseTimeMs,
          auditedAt: newReport.auditedAt,
          fullData: newReport,
        },
        ...history.filter((h) => h.url !== newReport.url),
      ].slice(0, 6);

      setHistory(updated);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.warn('Failed to save to localStorage:', err);
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const handleReset = () => {
    setReport(null);
    setError(null);
    setLoading(false);
  };

  const handleAudit = async (targetUrl) => {
    setLoading(true);
    setError(null);
    setReport(null);
    setLastSubmittedUrl(targetUrl);

    try {
      const response = await runUrlAudit(targetUrl);
      if (response.success && response.data) {
        setReport(response.data);
        saveToHistory(response.data);
        
        // Trigger subtle success confetti celebration
        try {
          confetti({
            particleCount: 35,
            spread: 60,
            origin: { y: 0.6 },
          });
        } catch (e) {
          // Ignore if confetti fails
        }
      } else {
        setError({
          code: 'INVALID_RESPONSE',
          message: 'Received empty or invalid response payload from audit server.',
        });
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectHistoryItem = (historyItem) => {
    if (historyItem.fullData) {
      setReport(historyItem.fullData);
      setError(null);
    } else {
      handleAudit(historyItem.url);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-white">
      <div>
        <Header />

        <main className="py-6">
          {/* Main Hero & Input Bar */}
          <div className="text-center max-w-3xl mx-auto px-4 mt-4 mb-2 space-y-3">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">
              Instant Web Page Audit
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
              Analyze HTTP status, response latency, SEO metadata, heading hierarchy, image accessibility, and body word count in seconds.
            </p>
          </div>

          <AuditInput onAudit={handleAudit} isLoading={loading} />

          {/* Recent Audit History Pills */}
          {!loading && history.length > 0 && !report && !error && (
            <HistoryList
              history={history}
              onSelect={handleSelectHistoryItem}
              onClear={handleClearHistory}
            />
          )}

          {/* Main Dynamic View: Empty State vs Skeleton vs Error vs Report */}
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div key="skeleton" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <SkeletonReport />
              </motion.div>
            )}

            {!loading && error && (
              <motion.div key="error" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ErrorAlert error={error} onRetry={() => handleAudit(lastSubmittedUrl)} onReset={handleReset} />
              </motion.div>
            )}

            {!loading && report && (
              <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <AuditReport report={report} onReset={handleReset} />
              </motion.div>
            )}

            {!loading && !report && !error && (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <EmptyState onPresetClick={handleAudit} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Mandatory Footer Requirement */}
      <Footer />
    </div>
  );
}
