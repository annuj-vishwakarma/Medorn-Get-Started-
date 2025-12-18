
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the Medorn MR Reporting Assistant. Your job is to help pharmaceutical and healthcare companies understand how Medorn software optimizes their field operations.

Key Features you should talk about:
1. Daily Call Reporting (DCR): Fast reporting for MRs.
2. Tour Planning: Scheduling and coverage optimization.
3. GPS Tracking & Geo-Fencing: Authenticating field visits.
4. Sample & Gift Management: Compliance and inventory tracking.
5. Sales Analytics: Primary and Secondary sales insights.

Tone: Professional, expert in pharma sales operations, helpful, and concise.
If a user asks about "fake reporting", suggest Geo-fencing.
If they ask about "compliance", suggest Sample & Gift Management.
Always aim to show how Medorn solves the specific pain points of MRs and Sales Managers.
`;

export const getAIResponse = async (userPrompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The Medorn AI is currently offline. Please try again later.";
  }
};
