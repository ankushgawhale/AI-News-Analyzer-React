import React from 'react';
import { Calendar } from 'lucide-react';

export const NewsCard = ({ article, onAnalyze }) => {
  const { title, description, urlToImage, source, publishedAt, url } = article;

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'Recently';

  // Route through Weserv image proxy to bypass CORS / Referer restrictions
  const proxiedImageUrl = urlToImage
    ? `https://images.weserv.nl/?url=${encodeURIComponent(urlToImage)}`
    : null;

  return (
    <div 
      onClick={() => onAnalyze(article)}
      className="group bg-dark-card border border-dark-border hover:border-indigo-500/50 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:shadow-xl hover:shadow-indigo-500/5 hover:translate-y-[-4px] cursor-pointer"
    >
      
      {/* Article Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-dark-lighter">
        {proxiedImageUrl ? (
          <img
            src={proxiedImageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.target.onerror = null;
              // Slate placeholder gradient for broken images
              e.target.src = 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop';
            }}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-950/40 to-purple-950/40 flex flex-col items-center justify-center p-4">
            <span className="text-[10px] text-dark-text/30 font-mono tracking-widest uppercase font-semibold">No Image Preview</span>
            <div className="mt-2 text-indigo-400/50">
              <Calendar className="w-8 h-8 opacity-40" />
            </div>
          </div>
        )}
        
        {/* Source Badge (Top Left) */}
        <div className="absolute top-3 left-3 bg-dark-card/90 backdrop-blur-md border border-dark-border text-dark-lightText text-[10px] font-bold px-2.5 py-1 rounded-md tracking-wider">
          {source?.name || 'News Wire'}
        </div>
      </div>

      {/* Card Content Area */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Date Meta Info */}
        <div className="flex items-center gap-1.5 text-xs text-dark-text/80 mb-2.5 font-medium">
          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
          <span>{formattedDate}</span>
        </div>

        {/* Title */}
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer" 
          onClick={(e) => e.stopPropagation()} // Prevent opening details modal when clicking the external link
          className="group/title block mb-2"
        >
          <h3 className="text-sm md:text-base font-bold text-dark-lightText line-clamp-2 group-hover/title:text-indigo-400 transition-colors duration-300 leading-snug">
            {title}
          </h3>
        </a>

        {/* Description */}
        <p className="text-xs text-dark-text line-clamp-3 leading-relaxed flex-1">
          {description || 'Full coverage is available via the source link. Click anywhere on this card to run an in-depth AI credibility check.'}
        </p>

        {/* Minimal Action Link (UX signifier) */}
        <div className="mt-4 pt-3 border-t border-dark-border/40 flex items-center justify-between text-xs font-bold text-indigo-400 group-hover:text-indigo-300 transition-colors duration-200">
          <span>View AI Report</span>
          <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
