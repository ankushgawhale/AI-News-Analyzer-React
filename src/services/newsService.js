import axios from 'axios';
import { MOCK_NEWS } from './mockNews';

const BASE_URL = 'https://newsapi.org/v2/top-headlines';

const getApiKey = () => {
  const localKey = localStorage.getItem('VITE_NEWS_API');
  if (localKey && localKey.trim() !== '') return localKey;
  return import.meta.env.VITE_NEWS_API;
};

/**
 * Fetch top headlines from NewsAPI or fallback to Mock news
 * @param {string} category - News category filter
 * @param {string} query - Keyword search query
 * @returns {Promise<Array>} - List of articles
 */
export const fetchNews = async (category = '', query = '', page = 1) => {
  const apiKey = getApiKey();
  const hasApiKey = apiKey && apiKey.trim() !== '' && apiKey !== 'your_newsapi_key_here';
  
  if (!hasApiKey) {
    console.warn("NewsAPI key is missing or not configured. Using mock articles.");
    // Simulate slight network delay for premium feel
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      articles: getFilteredMockNews(category, query, page),
      hasMore: true // Mock paging supports infinite repeat
    };
  }

  try {
    let url = BASE_URL; // top-headlines endpoint
    const params = {
      apiKey: apiKey,
      page: page,
      pageSize: 12, // Load 12 articles per page
    };

    if (query) {
      // General keyword search - use everything endpoint
      url = 'https://newsapi.org/v2/everything';
      params.q = query;
      params.sortBy = 'publishedAt';
    } else {
      // Category or default headlines - use top-headlines endpoint
      params.country = 'us';
      if (category) {
        params.category = category.toLowerCase();
      }
    }

    const response = await axios.get(url, { params });
    
    if (response.data && response.data.articles) {
      const rawCount = response.data.articles.length;
      // Filter out deleted/removed articles and those lacking core details
      const filtered = response.data.articles.filter(
        article => article.title && article.title !== '[Removed]' && article.description
      );
      
      return {
        articles: filtered,
        hasMore: rawCount >= 12 // If API returned a full page, more pages exist
      };
    }
    
    throw new Error('Empty news payload.');
  } catch (error) {
    console.error("NewsAPI request failed. Falling back to local mock data.", error);
    // If request fails (CORS, 429, offline), fallback to mock data
    return {
      articles: getFilteredMockNews(category, query, page),
      hasMore: true
    };
  }
};

/**
 * Helper to filter and paginate mock news locally with infinite repeat support
 */
const getFilteredMockNews = (category, query, page = 1) => {
  let articles = [...MOCK_NEWS];
  
  if (category) {
    articles = articles.filter(
      article => article.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (query) {
    const term = query.toLowerCase();
    articles = articles.filter(
      article => 
        article.title.toLowerCase().includes(term) || 
        article.description.toLowerCase().includes(term) ||
        (article.content && article.content.toLowerCase().includes(term))
    );
  }

  if (articles.length === 0) return [];
  
  // Generate infinite paginated mock data by wrapping index counts.
  // Helps demo the "Load More" action infinitely without hitting limit bounds.
  const pageSize = 4;
  const startIndex = (page - 1) * pageSize;
  
  const paginatedList = [];
  for (let i = 0; i < pageSize; i++) {
    const itemIndex = (startIndex + i) % articles.length;
    const baseArticle = articles[itemIndex];
    
    // Shift timestamps back per page increment to simulate preceding days
    const dayMs = 24 * 60 * 60 * 1000;
    const shiftedTime = new Date(new Date(baseArticle.publishedAt).getTime() - (page - 1) * dayMs).toISOString();

    paginatedList.push({
      ...baseArticle,
      // Modify URL hash key to avoid unique key conflicts in React grids
      url: `${baseArticle.url}#page-${page}-${i}`,
      publishedAt: shiftedTime
    });
  }
  
  return paginatedList;
};
