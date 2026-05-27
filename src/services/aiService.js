import axios from 'axios';
import { GoogleGenerativeAI } from '@google/generative-ai';

const getApiKey = () => {
  const localKey = localStorage.getItem('VITE_GEMINI_API');
  if (localKey && localKey.trim() !== '') return localKey;
  return import.meta.env.VITE_GEMINI_API;
};

// System instruction to guide Gemini's evaluation criteria and output structure
const SYSTEM_INSTRUCTION = `
You are a professional, objective AI News Verifier. Your task is to analyze the text of a news article and evaluate its credibility.
You MUST analyze:
1. Trust Score (0% to 100%): How credible, accurate, and corroborated the information is.
2. Fake News Probability (0% to 100%): The likelihood that the central premise or key claims of the story are fabricated.
3. Political Bias: The political leaning (e.g., Left, Right, Center, High Right, Left-Center, Neutral).
4. Emotional Tone: The dominant tone of the writing (e.g., Objective, Sensational, Alarmist, Fear-mongering, Calm, Informative).
5. Summary: A short 3-point bulleted list of the main arguments/facts.
6. Final Verdict: Choose exactly one of "TRUE", "SUSPICIOUS", or "POSSIBLY FAKE".
7. Verdict Reason: A concise explanation (2-3 sentences) detailing why this verdict and trust score were given.

Rules for Final Verdict:
- TRUE: High trust score (80%+), verified facts, neutral and objective tone, low or balanced bias.
- SUSPICIOUS: Medium trust score (40%-79%), significant emotional charge, highly partisan framing, or unverified claims.
- POSSIBLY FAKE: Low trust score (under 40%), fabricated core details, highly misleading or conspiracy-like statements.

You must respond with a raw JSON object matching this structure EXACTLY:
{
  "trustScore": number,
  "fakeProbability": number,
  "politicalBias": "string",
  "emotionalTone": "string",
  "summary": ["string", "string", "string"],
  "verdict": "TRUE" | "SUSPICIOUS" | "POSSIBLY FAKE",
  "verdictReason": "string"
}
`;

/**
 * Scrapes the article content using Jina Reader
 * @param {string} articleUrl
 * @returns {Promise<string>}
 */
export const scrapeArticle = async (articleUrl) => {
  try {
    // Prefix URL with Jina Reader
    const jinaUrl = `https://r.jina.ai/${articleUrl}`;
    const response = await axios.get(jinaUrl, { timeout: 12000 });
    return response.data;
  } catch (error) {
    // Log as warning rather than error, since this exception is expected and caught by the fallback system
    console.warn(`Jina Reader scraping failed for ${articleUrl} (handled via metadata fallback):`, error.message);
    throw error;
  }
};

/**
 * Analyzes news article content using Gemini API (or simulated fallback)
 * @param {object} article - Object containing url, title, description, and source
 * @returns {Promise<object>} - JSON analysis result
 */
export const analyzeNews = async (article) => {
  const apiKey = getApiKey();
  const hasApiKey = apiKey && apiKey.trim() !== '' && apiKey !== 'your_gemini_api_key_here';
  
  if (!hasApiKey) {
    console.warn("Gemini API key is missing. Using local AI Simulation.");
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate AI analysis lag
    return simulateAnalysis(article);
  }

  try {
    let articleText = "";
    let scraperFailed = false;

    // 1. Scrape content using Jina Reader
    try {
      articleText = await scrapeArticle(article.url);
    } catch (scrapeError) {
      // Fallback: If scraper fails, synthesize text using metadata
      console.warn("Using title and description for analysis due to scraper failure.");
      scraperFailed = true;
      articleText = `
        Source: ${article.source?.name || 'Unknown'}
        Title: ${article.title}
        Description: ${article.description || ''}
        Content Snippet: ${article.content || ''}
      `;
    }

    // 2. Initialize Gemini client
    const genAI = new GoogleGenerativeAI(apiKey);
    
    // Fallback model list in case of 503 high demand or quota restrictions
    const modelsToTry = ['gemini-3.5-flash', 'gemini-2.5-flash', 'gemini-flash-latest'];
    let responseText = "";
    let modelUsed = "";

    for (const modelName of modelsToTry) {
      try {
        console.log(`Attempting analysis with Gemini model: ${modelName}`);
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            responseMimeType: 'application/json',
          },
          systemInstruction: SYSTEM_INSTRUCTION
        });

        // 3. Request analysis
        const prompt = `Analyze this article:\n\n${articleText}`;
        const result = await model.generateContent(prompt);
        responseText = result.response.text();
        modelUsed = modelName;
        break; // Exit loop on first successful generation
      } catch (modelError) {
        console.warn(`Model ${modelName} failed or returned service limits. Error:`, modelError.message);
        // Continue loop to attempt next model candidate
      }
    }

    if (!responseText) {
      throw new Error("All candidate Gemini models returned quota or service errors.");
    }

    // 4. Parse response
    const parsedData = JSON.parse(responseText);
    return {
      ...parsedData,
      isSimulated: false,
      scraperFailed,
      modelUsed
    };

  } catch (error) {
    console.error("Gemini AI API request failed. Falling back to simulation.", error);
    return {
      ...simulateAnalysis(article),
      isSimulated: true,
      errorOccurred: true
    };
  }
};

/**
 * Generates plausible credibility metrics for demonstration/fallback purposes
 */
export const simulateAnalysis = (article) => {
  const textToScan = `${article.title} ${article.description}`.toLowerCase();
  
  // High bias, clickbait patterns
  const controversialTerms = ['controversial', 'claims', 'iq test', 'secret', 'shocking', 'conspiracy', 'warns', 'superbugs', 'silent pandemic'];
  const scientificTerms = ['nasa', 'spacex', 'fda', 'crispr', 'gene-editing', 'science', 'researchers', 'study', 'interest rates', 'federal reserve'];
  
  let scoreAdjust = 0;
  
  // Calculate relative matches
  controversialTerms.forEach(term => {
    if (textToScan.includes(term)) scoreAdjust -= 15;
  });
  
  scientificTerms.forEach(term => {
    if (textToScan.includes(term)) scoreAdjust += 10;
  });
  
  // Determine baseline variables
  let trustScore = Math.max(20, Math.min(98, 75 + scoreAdjust));
  let fakeProbability = Math.max(2, Math.min(95, 100 - trustScore - Math.floor(Math.random() * 10)));
  
  // Determine verdict based on scores
  let verdict = "TRUE";
  let politicalBias = "Center / Neutral";
  let emotionalTone = "Objective / Informative";
  let verdictReason = "";
  
  if (trustScore < 45) {
    verdict = "POSSIBLY FAKE";
    politicalBias = "Highly Polarized / Partisan";
    emotionalTone = "Sensational / Alarmist";
    verdictReason = `This article contains multiple sensational keywords and lacks verifiable, cross-referenced sources. The tone is alarmist, which is frequently associated with misinformation.`;
  } else if (trustScore < 80) {
    verdict = "SUSPICIOUS";
    politicalBias = "Moderate Left or Right";
    emotionalTone = "Sensational / Concerned";
    verdictReason = `The article covers a factual topic, but utilizes subjective, emotionally charged phrasing. Readers should corroborate claims with secondary official sources before drawing conclusions.`;
  } else {
    verdict = "TRUE";
    politicalBias = "Neutral / Balanced";
    emotionalTone = "Objective / Analytical";
    verdictReason = `This article aligns with public announcements from verified agencies or reputable scientific organizations. It maintains an informative and neutral tone.`;
  }
  
  // Generate summaries
  const summaries = [
    `Reports on details surrounding: "${article.title.slice(0, 60)}..."`,
    article.description 
      ? article.description.slice(0, 100) + '...' 
      : 'Discusses key updates regarding ' + (article.source?.name || 'the industry') + ' updates.',
    `Source reports published on ${new Date(article.publishedAt || Date.now()).toLocaleDateString()} via ${article.source?.name || 'public wire'}.`
  ];
  
  return {
    trustScore,
    fakeProbability,
    politicalBias,
    emotionalTone,
    summary: summaries,
    verdict,
    verdictReason,
    isSimulated: true
  };
};
