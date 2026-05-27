import { useState, useEffect, useCallback } from 'react';
import { fetchNews } from '../services/newsService';

/**
 * Custom React Hook to manage news articles state, categories, and searching with pagination.
 */
export const useNews = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  // Load articles for a specific page
  const loadArticles = useCallback(async (activeCategory, activeQuery, activePage, isLoadMore = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }

    try {
      const { articles: data, hasMore: apiHasMore } = await fetchNews(activeCategory, activeQuery, activePage);
      
      setHasMore(apiHasMore);

      if (isLoadMore) {
        setArticles(prev => [...prev, ...data]);
      } else {
        setArticles(data);
      }
    } catch (err) {
      setError(err.message || 'Failed to retrieve news headlines.');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  // Effect to handle category or search query changes: reset page and list
  useEffect(() => {
    setPage(1);
    loadArticles(category, searchQuery, 1, false);
  }, [category, searchQuery, loadArticles]);

  // Request next page
  const fetchNextPage = useCallback(() => {
    if (loading || loadingMore || !hasMore) return;
    const nextPage = page + 1;
    setPage(nextPage);
    loadArticles(category, searchQuery, nextPage, true);
  }, [page, category, searchQuery, loading, loadingMore, hasMore, loadArticles]);

  return {
    articles,
    loading,
    loadingMore,
    error,
    category,
    setCategory,
    searchQuery,
    setSearchQuery,
    hasMore,
    loadMore: fetchNextPage,
    refetch: () => loadArticles(category, searchQuery, 1, false),
  };
};
export default useNews;
