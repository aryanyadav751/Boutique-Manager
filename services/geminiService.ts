
import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

// IMPORTANT: Assumes process.env.API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getOutfitRecommendation = async (product: Product): Promise<string> => {
  if (!API_KEY) {
    return "AI recommendations are currently unavailable. Please configure the API key.";
  }

  const prompt = `
    You are a fashion stylist for an elegant online boutique called "BB's Boutique".
    A customer is looking at the following item:
    - Item Name: ${product.name}
    - Description: ${product.description}
    - Category: ${product.category}
    - Price: $${product.price.toFixed(2)}

    Please provide a short, stylish, and inspiring outfit recommendation (2-3 sentences) that complements this item. 
    Suggest other types of clothing or accessories that would pair well with it. 
    Keep the tone friendly, sophisticated, and helpful. Do not mention the price.
    Example: "This beautiful blouse would pair wonderfully with tailored white trousers and gold sandals for a chic daytime look. Add a structured tote bag to complete the ensemble."
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching Gemini recommendation:", error);
    return "Could not generate a recommendation at this time. Please try again later.";
  }
};
