import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw, HelpCircle, ArrowLeft } from 'lucide-react';

export default function ErrorAlert({ error, onRetry, onReset }) {
  if (!error) return null;

  // Format user-friendly error title & guide
  const getFriendlyErrorDetails = (err) => {
    const code = err.code || 'AUDIT_ERROR';

    switch (code) {
      case 'INVALID_URL':
        return {
          title: 'Invalid Website Address',
          message: 'The URL entered is not valid. Please enter a full website address such as https://github.com or digitalheroesco.com.',
          tip: 'Check for typos or extra spaces in your search bar.',
        };
      case 'TIMEOUT':
        return {
          title: 'Request Timed Out',
          message: 'The target website took longer than 10 seconds to respond. The server might be offline or under heavy load.',
          tip: 'Verify the site opens in your browser and click "Try Again".',
        };
      case 'NON_HTML_RESPONSE':
        return {
          title: 'Non-HTML Resource Selected',
          message: err.message || 'The specified URL points to a non-HTML document (such as a PDF or image file). Page Pulse audits HTML web pages.',
          tip: 'Please enter the URL of a web page rather than a direct file link.',
        };
      case 'DNS_LOOKUP_FAILED':
        return {
          title: 'Domain Name Not Found',
          message: 'Could not resolve the domain name. The website domain may not exist or has expired.',
          tip: 'Double-check the domain spelling and extension (.com, .io, .org).',
        };
      case 'CONNECTION_REFUSED':
        return {
          title: 'Host Connection Refused',
          message: 'The host server actively refused the network connection.',
          tip: 'The remote web server might be temporarily down for maintenance.',
        };
      default:
        return {
          title: 'Audit Execution Encountered An Issue',
          message: err.message || 'An unexpected network error occurred while reaching the target website.',
          tip: 'Please ensure your backend server is active and try again.',
        };
    }
  };

  const friendly = getFriendlyErrorDetails(error);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto my-6 px-4"
    >
      <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-rose-500/30 bg-rose-950/20 shadow-2xl relative overflow-hidden space-y-4">
        
        <div className="flex items-start space-x-4">
          <div className="h-11 w-11 rounded-2xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0 shadow-lg shadow-rose-500/10">
            <AlertCircle className="w-6 h-6" />
          </div>

          <div className="space-y-2 flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 uppercase tracking-widest font-mono">
                {error.code || 'ERROR'}
              </span>
            </div>

            <h3 className="text-lg font-bold text-white tracking-tight">
              {friendly.title}
            </h3>

            <p className="text-xs sm:text-sm text-rose-200/90 leading-relaxed font-sans">
              {friendly.message}
            </p>

            <div className="flex items-center space-x-2 text-xs text-rose-300/80 pt-1">
              <HelpCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>{friendly.tip}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-3 border-t border-rose-500/20 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onReset}
            className="px-3.5 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors flex items-center space-x-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Clear Error & Try Another URL</span>
          </button>

          {onRetry && (
            <button
              onClick={onRetry}
              className="px-5 py-2 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white text-xs font-semibold rounded-xl shadow-lg shadow-rose-600/25 transition-all flex items-center space-x-1.5 cursor-pointer shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Try Again</span>
            </button>
          )}
        </div>

      </div>
    </motion.div>
  );
}
