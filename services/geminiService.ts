
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async getStudyTip(courseName: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide a quick, professional study tip for a student learning ${courseName}. Keep it under 150 characters.`,
      });
      return response.text || "Keep practicing and stay curious!";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Focus on fundamental concepts first.";
    }
  },

  async summarizeAnnouncement(text: string): Promise<string> {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize this announcement into one short sentence: ${text}`,
      });
      return response.text || text;
    } catch (error) {
      return text;
    }
  }
};
