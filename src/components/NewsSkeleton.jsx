import React from 'react';

export const NewsSkeleton = () => {
  return (
    <div className="bg-dark-card border border-dark-border/80 rounded-2xl overflow-hidden flex flex-col animate-pulse">
      {/* Image Block */}
      <div className="aspect-video w-full bg-dark-border/60" />

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col gap-3">
        {/* Meta Info */}
        <div className="h-3.5 bg-dark-border/65 rounded w-1/4" />
        
        {/* Title Header */}
        <div className="h-5 bg-dark-border/75 rounded w-11/12 mt-1" />
        <div className="h-5 bg-dark-border/75 rounded w-3/4" />

        {/* Paragraph Blocks */}
        <div className="space-y-2 mt-2">
          <div className="h-3 bg-dark-border/50 rounded w-full" />
          <div className="h-3 bg-dark-border/50 rounded w-11/12" />
          <div className="h-3 bg-dark-border/50 rounded w-4/5" />
        </div>

        {/* Button Row */}
        <div className="flex gap-2 pt-4 border-t border-dark-border/30 mt-auto">
          <div className="h-10 bg-dark-border/80 rounded-xl flex-1" />
          <div className="h-10 bg-dark-border/80 rounded-xl w-10" />
        </div>
      </div>
    </div>
  );
};

export default NewsSkeleton;
