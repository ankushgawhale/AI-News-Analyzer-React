import React from 'react';
import { Shield, AlertCircle } from 'lucide-react';

export const CredibilityBadge = ({ trustScore, fakeProbability }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-emerald-400';
    if (score >= 45) return 'text-amber-400';
    return 'text-rose-400';
  };

  return (
    <div className="flex items-center gap-2 bg-dark-card/90 backdrop-blur-md border border-dark-border px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold shadow-lg">
      <div className="flex items-center gap-1" title="Credibility Score">
        <Shield className="w-3 h-3 text-emerald-400" />
        <span className={getScoreColor(trustScore)}>{trustScore}%</span>
      </div>
      <div className="h-3 w-[1px] bg-dark-border" />
      <div className="flex items-center gap-1" title="Fake News Probability">
        <AlertCircle className="w-3 h-3 text-rose-400" />
        <span className="text-dark-lightText">{fakeProbability}%</span>
      </div>
    </div>
  );
};

export default CredibilityBadge;
