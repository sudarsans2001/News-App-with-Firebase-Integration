const NEWS_API_KEY = '5f98e9c3a54f480e94f0afb423145676';
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines';

export const getNews = async () => {
  try {
    const response = await fetch(`${NEWS_API_URL}?apiKey=${NEWS_API_KEY}`);
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error('Error fetching news', error);
    return [];
  }
};