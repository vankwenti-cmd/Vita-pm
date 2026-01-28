
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function improveContent(content: string, field: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an expert career coach, rewrite the following ${field} to be more professional, impactful, and concise. Maintain the original meaning but use stronger action verbs: "${content}"`,
    });
    return response.text || content;
  } catch (error) {
    console.error("Gemini Error:", error);
    return content;
  }
}

export async function generateProjectIdea(experience: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on this experience: "${experience}", suggest one innovative professional project title and a 2-sentence description.`,
    });
    return response.text || "Project idea could not be generated.";
  } catch (error) {
    return "Error generating idea.";
  }
}
