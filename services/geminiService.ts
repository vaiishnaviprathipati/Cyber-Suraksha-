
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ClassificationType, ThreatAlert, LanguageCode, SUPPORTED_LANGUAGES } from "../types";

const getLanguageName = (code: LanguageCode) => {
  return SUPPORTED_LANGUAGES.find(l => l.code === code)?.label || 'English';
};

/**
 * Analyzes a text message for threats in a specific language.
 */
export const analyzeMessage = async (message: string, lang: LanguageCode = 'en'): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const langName = getLanguageName(lang);
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Act as a senior cybersecurity threat analyst. Analyze the following text for scams, phishing, or fraud. 
      IMPORTANT: You must provide the "reason" and "steps" strictly in ${langName} language. 
      Message: "${message}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            classification: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["classification", "confidence", "reason", "steps"],
        },
      },
    });

    const jsonStr = response.text || "{}";
    const result = JSON.parse(jsonStr.trim());
    return { ...result, classification: result.classification as ClassificationType };
  } catch (error) {
    console.error("Text analysis failed:", error);
    throw new Error("Failed to analyze text.");
  }
};

/**
 * Analyzes a screenshot/image for visual phishing cues in a specific language.
 */
export const analyzeScreenshot = async (base64Data: string, mimeType: string, lang: LanguageCode = 'en'): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const langName = getLanguageName(lang);
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: `Analyze this screenshot for cyber threats. Look for fake UI elements, suspicious sender addresses, and phishing indicators. 
            IMPORTANT: Return the analysis JSON. The "reason" and "steps" fields MUST be written in ${langName} language.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            classification: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            steps: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["classification", "confidence", "reason", "steps"],
        },
      },
    });

    const jsonStr = response.text || "{}";
    const result = JSON.parse(jsonStr.trim());
    return { ...result, classification: result.classification as ClassificationType };
  } catch (error) {
    console.error("Visual analysis failed:", error);
    throw new Error("Failed to analyze image.");
  }
};

/**
 * Fetches trending cyber threats using Search Grounding and translates them.
 */
export const getTrendingThreats = async (lang: LanguageCode = 'en'): Promise<ThreatAlert[]> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const langName = getLanguageName(lang);
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "List the 5 most recent and trending cyber scams or cybercrime news in India for today. Include details and URLs.",
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const structuredResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Extract the scam details from this text into a JSON array: ${text}. 
      IMPORTANT: You MUST translate the "title" and "description" fields into ${langName} language. 
      Sources: ${JSON.stringify(sources)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              date: { type: Type.STRING },
              sourceUrl: { type: Type.STRING },
              impactLevel: { type: Type.STRING },
            },
            required: ["title", "description", "date", "sourceUrl", "impactLevel"],
          },
        },
      },
    });

    return JSON.parse(structuredResponse.text || "[]");
  } catch (error) {
    console.error("Radar fetch failed:", error);
    return [];
  }
};
