# AI News Analyzer

AI News Analyzer is a modern React-based web application that fetches real-time news articles and analyzes them using Google Gemini AI to determine whether the news is trustworthy, suspicious, biased, emotional, or possibly fake.

This project was built as a frontend portfolio project to showcase:
- React.js skills
- API integration
- AI integration
- Modern UI/UX
- Real-world problem solving

---

## Features

- Fetch real-time news articles
- AI-powered news analysis
- Trust score detection
- Fake news probability
- Bias detection
- Emotional tone analysis
- AI-generated summary
- Search functionality
- News category filters
- Responsive UI
- Dark theme
- Loading animations
- Clean and modern design

---

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- Axios
- Google Gemini API
- NewsAPI
- Jina AI Reader

---

## Folder Structure

```bash
src/
 ├── components/
 ├── pages/
 ├── services/
 ├── hooks/
 ├── utils/
 ├── App.jsx



## Installation

Clone the repository:

git clone https://github.com/YOUR_USERNAME/ai-news-analyzer.git

Go to project folder:

cd ai-news-analyzer

Install dependencies:

npm install

Run development server:

npm run dev
Environment Variables

Create a .env file in the root folder.

VITE_GEMINI_API=your_gemini_api_key
VITE_NEWS_API=your_news_api_key
APIs Used
NewsAPI

Used to fetch latest news articles.

https://newsapi.org/

Google Gemini API

Used for AI-powered news analysis.

https://ai.google.dev/

Jina AI Reader

Used to extract full article content from article URLs.

https://r.jina.ai/

How It Works
Fetch news articles from NewsAPI
Display articles in responsive cards
User clicks "Analyze News"
App extracts article content using Jina AI Reader
Content is sent to Gemini AI
Gemini AI analyzes the article and returns:
Trust Score
Fake Probability
Political Bias
Emotional Tone
Summary
Final Verdict
AI Analysis Example
{
  "trustScore": "82%",
  "fakeProbability": "Low",
  "bias": "Neutral",
  "tone": "Informative",
  "summary": "This article discusses...",
  "verdict": "TRUE"
}
Categories
Technology
Business
Sports
Health
Science
Entertainment
Future Improvements
Save analyzed news
AI chatbot
Voice assistant
Trending topic analysis
Multi-language support
User authentication
News comparison feature
Deployment

Frontend deployed using Vercel.

Learning Outcomes

This project helped me learn:

React Hooks
API integration
AI integration
State management
Responsive UI design
Component architecture
Real-world frontend workflows
Author

Ankush Gawhale

License

This project is for educational and portfolio purposes.
