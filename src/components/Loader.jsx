import React from 'react';
import { Brain } from 'lucide-react';

export const Loader = ({ text = 'Processing data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
      
      {/* Animated Spinner Icon */}
      <div className="relative w-16 h-16 flex items-center justify-center mb-4">
        {/* Outer glowing orbital ring */}
        <div className="absolute inset-0 rounded-full border-2 border-indigo-500/10 border-t-indigo-500 border-r-purple-500 animate-spin" />
        
        {/* Inner reverse-orbital ring */}
        <div className="absolute inset-2 rounded-full border border-dashed border-indigo-400/20 border-b-indigo-400 animate-spin [animation-duration:1.5s]" />
        
        {/* Core brain icon */}
        <div className="relative w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 animate-pulse">
          <Brain className="w-5 h-5" />
        </div>
      </div>

      {/* Progress text */}
      <p className="text-xs md:text-sm font-semibold text-indigo-400 font-mono tracking-wider uppercase animate-pulse-slow">
        {text}
      </p>
    </div>
  );
};

export default Loader;
