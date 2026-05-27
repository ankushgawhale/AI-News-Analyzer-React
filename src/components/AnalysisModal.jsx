import React from 'react';
import { X, CheckCircle, AlertTriangle, AlertOctagon, Sparkles, FileText, Globe, Info } from 'lucide-react';
import Loader from './Loader';

export const AnalysisModal = ({ isOpen, onClose, article, result, loading, loadingStage }) => {
  if (!isOpen) return null;

  // Formatting published date
  const formattedDate = article?.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString(undefined, {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently';

  // SVG calculations for Circular Progress Bar
  const trustScore = result?.trustScore || 0;
  const radius = 45;
  const circumference = 2 * Math.PI * radius; // 282.74
  const dashOffset = circumference - (trustScore / 100) * circumference;

  // Determining styles based on Verdict
  const getVerdictDetails = (verdict) => {
    switch (verdict) {
      case 'TRUE':
        return {
          colorClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          bgGradient: 'from-emerald-950/20 to-transparent',
          icon: CheckCircle,
          badgeName: 'Highly Trustworthy',
        };
      case 'SUSPICIOUS':
        return {
          colorClass: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
          bgGradient: 'from-amber-950/20 to-transparent',
          icon: AlertTriangle,
          badgeName: 'Suspicious / Misleading',
        };
      case 'POSSIBLY FAKE':
        return {
          colorClass: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
          bgGradient: 'from-rose-950/20 to-transparent',
          icon: AlertOctagon,
          badgeName: 'Possibly Fabricated',
        };
      default:
        return {
          colorClass: 'text-slate-400 bg-slate-500/10 border-slate-500/30',
          bgGradient: 'from-slate-950/20 to-transparent',
          icon: Info,
          badgeName: 'Analyzing',
        };
    }
  };

  const verdictMeta = getVerdictDetails(result?.verdict);
  const VerdictIcon = verdictMeta.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark/80 backdrop-blur-md animate-fadeIn" 
        onClick={loading ? undefined : onClose}
      />
      
      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-dark-card border border-dark-border rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scaleIn z-10">
        
        {/* Header */}
        <div className="p-6 border-b border-dark-border/60 flex justify-between items-start gap-4">
          <div className="flex-1">
            <span className="text-[10px] text-indigo-400 font-mono font-bold tracking-widest uppercase bg-indigo-500/10 px-2.5 py-1 rounded-md">
              AI Verification Report
            </span>
            <h2 className="text-base md:text-lg font-bold text-dark-lightText line-clamp-1 mt-2.5">
              {article?.title}
            </h2>
            <div className="flex items-center gap-2 mt-1.5 text-xs text-dark-text">
              <span className="font-semibold">{article?.source?.name}</span>
              <span>•</span>
              <span>{formattedDate}</span>
            </div>
          </div>
          {!loading && (
            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-dark-lighter hover:bg-dark-border hover:text-dark-lightText text-dark-text transition-all duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {loading ? (
            <div className="py-12 flex flex-col justify-center items-center">
              <Loader text={loadingStage} />
              <div className="w-48 bg-dark-border/50 h-1.5 rounded-full mt-4 overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full rounded-full transition-all duration-1000"
                  style={{ 
                    width: loadingStage.includes('Scraping') ? '35%' : '75%' 
                  }}
                />
              </div>
            </div>
          ) : (
            <>
              {/* Simulator Alert Banner */}
              {result?.isSimulated && (
                <div className="flex gap-3 bg-indigo-500/10 border border-indigo-500/25 p-4 rounded-2xl text-xs text-indigo-300">
                  <Info className="w-5 h-5 flex-shrink-0 text-indigo-400" />
                  <div>
                    <span className="font-bold">Simulated Analysis Profile.</span> Currently displaying offline simulation metrics. Set the <code>VITE_GEMINI_API</code> key inside your local <code>.env</code> file to enable live Gemini AI credibility audits.
                  </div>
                </div>
              )}

              {/* Scraper warning */}
              {result?.scraperFailed && !result?.isSimulated && (
                <div className="flex gap-3 bg-amber-500/10 border border-amber-500/25 p-4 rounded-2xl text-xs text-amber-400">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-400" />
                  <div>
                    <span className="font-bold">Article Extraction Restricted.</span> The publisher's web host blocked direct scraping (HTTP 451/403). AI evaluation was successfully performed using the headline and description metadata.
                  </div>
                </div>
              )}

              {/* Verdict Banner */}
              <div className={`p-5 rounded-2xl border bg-gradient-to-b ${verdictMeta.bgGradient} ${verdictMeta.colorClass} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-current/10">
                    <VerdictIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">AI Credibility Verdict</p>
                    <p className="text-lg md:text-xl font-extrabold tracking-tight mt-0.5">{result?.verdict}</p>
                  </div>
                </div>
                <div className="text-xs font-semibold px-4 py-2 rounded-xl bg-current/10 border border-current/25 font-mono text-center">
                  {verdictMeta.badgeName}
                </div>
              </div>

              {/* Simplified Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Left Side: Trust & Fake Probability Bars */}
                <div className="p-5 bg-dark-lighter border border-dark-border/80 rounded-2xl space-y-4">
                  {/* Trust Score */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-dark-text">Credibility Score</span>
                      <span className={`font-bold ${result?.verdict === 'TRUE' ? 'text-emerald-400' : result?.verdict === 'SUSPICIOUS' ? 'text-amber-400' : 'text-rose-400'}`}>
                        {trustScore}%
                      </span>
                    </div>
                    <div className="w-full bg-dark-border h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          result?.verdict === 'TRUE' ? 'bg-emerald-500' : result?.verdict === 'SUSPICIOUS' ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${trustScore}%` }}
                      />
                    </div>
                  </div>

                  {/* Fake Probability */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-dark-text">Fake Probability</span>
                      <span className="text-dark-lightText font-bold">{result?.fakeProbability}%</span>
                    </div>
                    <div className="w-full bg-dark-border h-2.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          result?.fakeProbability > 60 ? 'bg-rose-500' : result?.fakeProbability > 25 ? 'bg-amber-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${result?.fakeProbability}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Right Side: Bias & Tone (Simple Text Panels) */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-5 bg-dark-lighter border border-dark-border/80 rounded-2xl flex flex-col justify-center items-center text-center">
                    <span className="text-[10px] text-dark-text font-bold uppercase tracking-wider">Political Bias</span>
                    <span className="text-sm font-extrabold text-dark-lightText mt-2">{result?.politicalBias}</span>
                  </div>
                  <div className="p-5 bg-dark-lighter border border-dark-border/80 rounded-2xl flex flex-col justify-center items-center text-center">
                    <span className="text-[10px] text-dark-text font-bold uppercase tracking-wider">Emotional Tone</span>
                    <span className="text-sm font-extrabold text-dark-lightText mt-2">{result?.emotionalTone}</span>
                  </div>
                </div>

              </div>

              {/* AI Verdict Reason */}
              <div className="p-5 bg-dark-lighter border border-dark-border/80 rounded-2xl space-y-2">
                <h4 className="text-xs font-bold text-dark-lightText uppercase tracking-wider flex items-center gap-1.5">
                  <span>Verdict Context</span>
                </h4>
                <p className="text-xs leading-relaxed text-dark-text">
                  {result?.verdictReason}
                </p>
              </div>

              {/* Summary Bullet Points */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-dark-lightText uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Key takeaways</span>
                </h4>
                <ul className="space-y-2.5">
                  {result?.summary?.map((point, index) => (
                    <li key={index} className="flex gap-2.5 items-start text-xs text-dark-text leading-relaxed">
                      <span className="w-5 h-5 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-[10px] font-bold text-indigo-400 flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        {!loading && (
          <div className="p-6 bg-dark-lighter border-t border-dark-border/60 flex justify-end gap-3">
            <button 
              onClick={onClose}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 px-6 rounded-xl transition-all duration-200 cursor-pointer shadow-md hover:shadow-indigo-500/15"
            >
              Close Report
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default AnalysisModal;
