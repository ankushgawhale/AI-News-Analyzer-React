import React, { useState } from 'react';
import { useNews } from '../hooks/useNews';
import { analyzeNews } from '../services/aiService';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import CategoryFilters from '../components/CategoryFilters';
import NewsCard from '../components/NewsCard';
import NewsSkeleton from '../components/NewsSkeleton';
import AnalysisModal from '../components/AnalysisModal';
import { Newspaper, Info, HelpCircle } from 'lucide-react';

export const Dashboard = () => {
  const {
    articles,
    loading,
    loadingMore,
    error,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
    hasMore,
    loadMore,
    refetch,
  } = useNews();

  // State management for Analysis Flow
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  const [activeArticle, setActiveArticle] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisStage, setAnalysisStage] = useState('');



  // Trigger analysis sequence
  const handleAnalyzeArticle = async (article) => {
    setActiveArticle(article);
    setAnalysisResult(null);
    setIsAnalysisOpen(true);
    setAnalysisLoading(true);
    setAnalysisStage('Extracting article content using Jina Reader...');

    try {
      // Step 1: Start extraction (we simulate or call real Jina reader in service)
      setTimeout(() => {
        setAnalysisStage('Connecting to Gemini AI and compiling intelligence profile...');
      }, 3000);

      const result = await analyzeNews(article);
      setAnalysisResult(result);
    } catch (err) {
      console.error('Analysis failed: ', err);
      // Fallback result if everything completely crashes
      setAnalysisResult({
        trustScore: 50,
        fakeProbability: 50,
        politicalBias: 'Undetermined',
        emotionalTone: 'Neutral',
        summary: ['Failed to scrape the full article body.', 'Ensure API keys are valid and active.', 'Original source links are accessible.'],
        verdict: 'SUSPICIOUS',
        verdictReason: 'The automated scraping pipeline failed to parse the host site. Manual fact checking is recommended.',
        isSimulated: true,
        errorOccurred: true
      });
    } finally {
      setLoadingStageWithDelay('Reviewing results...', 0);
    }
  };

  const setLoadingStageWithDelay = (text, delay) => {
    setTimeout(() => {
      setAnalysisLoading(false);
    }, delay);
  };



  return (
    <div className="min-h-screen bg-dark flex flex-col selection:bg-indigo-600/30 selection:text-indigo-200">
      
      {/* Top sticky navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 animate-fadeIn">
        
        {/* Simplified Header */}
        <div className="text-center py-6 max-w-2xl mx-auto space-y-2">
          <h2 className="text-xl md:text-3xl font-extrabold font-display tracking-tight text-white">
            AI News Credibility Engine
          </h2>
          <p className="text-xs md:text-sm text-dark-text leading-relaxed font-medium">
            Analyze global news articles in real-time. Scan text content to run Gemini AI audits for political bias, emotional tone, and truthfulness.
          </p>
        </div>

        {/* Centered Search and Filters Hub */}
        <div className="flex flex-col items-center gap-6 py-6 border-b border-dark-border/40 max-w-2xl mx-auto w-full">
          <div className="w-full">
            <SearchBar onSearch={setSearchQuery} initialValue={searchQuery} />
          </div>
          <div className="w-full flex justify-center">
            <CategoryFilters activeCategory={category} onSelectCategory={setCategory} />
          </div>
        </div>

        {/* News Catalog Grid */}
        <div>
          {loading ? (
            // Skeleton display while fetching news list
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, idx) => (
                <NewsSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            // Error panel
            <div className="p-8 bg-rose-500/5 border border-rose-500/20 rounded-2xl text-center space-y-4 max-w-md mx-auto">
              <p className="text-sm font-bold text-rose-400">Error retrieving news headlines.</p>
              <p className="text-xs text-dark-text leading-relaxed">{error}</p>
              <button 
                onClick={() => refetch()} 
                className="bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                Retry Request
              </button>
            </div>
          ) : articles.length === 0 ? (
            // Empty State
            <div className="py-16 text-center space-y-4 max-w-md mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-dark-card border border-dark-border flex items-center justify-center text-dark-text/40 mx-auto">
                <Newspaper className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-dark-lightText">No headlines found</h4>
                <p className="text-xs text-dark-text leading-relaxed">
                  No headlines match "{searchQuery}" in this category. Try adjusting keywords or browsing all categories.
                </p>
              </div>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                >
                  Clear Search Term
                </button>
              )}
            </div>
          ) : (
            // News list grid and Load More
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {articles.map((article, index) => (
                  <NewsCard
                    key={`${article.url}-${index}`}
                    article={article}
                    onAnalyze={handleAnalyzeArticle}
                  />
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div className="flex justify-center pt-4">
                  <button
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 text-white font-semibold text-xs py-3 px-8 rounded-xl transition-all duration-200 cursor-pointer shadow-md hover:shadow-indigo-500/10 flex items-center gap-2"
                  >
                    {loadingMore ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        <span>Loading more...</span>
                      </>
                    ) : (
                      <span>Load More News</span>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

      </main>

      {/* Verification Results Modal */}
      <AnalysisModal
        isOpen={isAnalysisOpen}
        onClose={() => setIsAnalysisOpen(false)}
        article={activeArticle}
        result={analysisResult}
        loading={analysisLoading}
        loadingStage={analysisStage}
      />



      {/* Simple Footer */}
      <footer className="py-8 border-t border-dark-border/40 mt-12 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-dark-text/70 space-y-2">
          <p>© 2026 AI News Analyzer. Crafted for Portfolio Showcase.</p>
          <p className="flex items-center justify-center gap-1.5 font-mono text-[10px]">
            <span>Stack: React + Vite + TailwindCSS</span>
            <span>•</span>
            <span>LLM: Gemini-2.5-Flash</span>
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Dashboard;
