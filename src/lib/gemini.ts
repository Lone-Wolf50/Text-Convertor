import { GoogleGenAI } from "@google/genai";
import { Tone, Language } from "../types";

// Initialize the Gemini API client
// Note: process.env.GEMINI_API_KEY is injected by the platform
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function transformText(text: string, tone: Tone, language: Language): Promise<string> {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `You are "Wolf Board", a premium AI writing assistant. 
Your task is to rewrite the user's text to match a specific TONE and LANGUAGE.
Keep the original meaning but perfectly adapt the style.
If the language is NOT English, translate accurately while maintaining the tone.

TONE DEFINITIONS:
- Professional: Clear, efficient, corporate, respectful.
- Witty: Smart, clever, slightly humorous, sharp.
- Casual: Relaxed, friendly, everyday speech.
- Flirty: Playful, charming, suggestive but tasteful.
- Romantic: Heartfelt, expressive, poetic, deep.
- Formal: Higher-level vocabulary, structured, very polite.
- Gen Z: Slang-heavy, expressive, modern internet culture (fr, no cap, periodt).

Current Target Tone: ${tone}
Current Target Language: ${language}

Return ONLY the rewritten text. No introductions or explanations.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: text,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    return response.text || "Failed to transform text.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to communicate with AI. Please check your connection.");
  }
}
