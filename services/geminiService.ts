
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysis } from "../types";

export async function analyzeDiaryEntry(content: string): Promise<AIAnalysis> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: content,
      config: {
        systemInstruction: "You are a professional psychologist and mindful diary assistant. Analyze the user's diary entry and provide a JSON response with sentiment, a short summary, an empathetic reflection, and tags. Always respond in Korean.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.STRING,
              description: "A single word describing the overall mood (e.g., 감사함, 불안함, 행복함, 성찰적).",
            },
            summary: {
              type: Type.STRING,
              description: "A concise 1-sentence summary of the entry in Korean.",
            },
            reflection: {
              type: Type.STRING,
              description: "A warm, encouraging, and empathetic reflection in Korean.",
            },
            tags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "A few keywords related to themes in the entry.",
            },
          },
          required: ["sentiment", "summary", "reflection", "tags"],
        },
      },
    });

    const text = response.text.trim();
    return JSON.parse(text) as AIAnalysis;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("AI 분석 중 오류가 발생했습니다. API 키 설정을 확인해 주세요.");
  }
}
