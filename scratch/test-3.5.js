import { GoogleGenerativeAI } from '@google/generative-ai';

const key = "AIzaSyCnhSgFiPdPC-zQ-avl1tAk4-Sz7enNTOo";

async function test35() {
  console.log("Testing gemini-3.5-flash...");
  try {
    const genAI = new GoogleGenerativeAI(key);
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
    const response = await model.generateContent("Hello! Verify if you are online. Respond briefly.");
    console.log("SUCCESS! Output:", response.response.text().trim());
  } catch (err) {
    console.error("FAILED! Error:", err.message);
  }
}

test35();
