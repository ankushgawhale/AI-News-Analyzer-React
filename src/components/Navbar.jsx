import React from 'react';
import { Newspaper, Sparkles } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-dark-border/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/20">
            <Newspaper className="w-5.5 h-5.5 text-white" />
            <div className="absolute -top-1 -right-1 bg-teal-400 w-3 h-3 rounded-full border-2 border-dark-card flex items-center justify-center animate-pulse">
              <Sparkles className="w-1.5 h-1.5 text-indigo-900" />
            </div>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold font-display tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent flex items-center gap-1.5">
              AI News Analyzer
            </h1>
            <p className="text-[10px] text-indigo-400 font-mono tracking-wider uppercase -mt-0.5 font-semibold">
              Credibility & Bias Engine
            </p>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
