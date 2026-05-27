import { GoogleGenerativeAI } from '@google/generative-ai';

const key = "AIzaSyCnhSgFiPdPC-zQ-avl1tAk4-Sz7enNTOo";

async function testModels() {
  const genAI = new GoogleGenerativeAI(key);
  const candidateModels = ['gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-3.5-flash', 'gemini-flash-latest'];
  
  for (const modelName of candidateModels) {
    try {
      console.log(`Attempting with: ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const response = await model.generateContent("Respond with the word 'Success'");
      console.log(`[OK] Model ${modelName} worked! Output: ${response.response.text().trim()}`);
      break; // Exit on first success
    } catch (err) {
      console.error(`[FAIL] Model ${modelName} failed:`, err.message);
    }
  }
}

testModels();
