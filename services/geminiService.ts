
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getGeminiResponse = async (userMessage: string, history: { role: string; content: string }[]) => {
  if (!API_KEY) {
    return "API Key not configured. Please check your environment.";
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
    Você é o assistente virtual da Yennda Tech, uma fábrica de software Deep Tech de elite.
    Seu objetivo é ajudar os visitantes a entender como a Yennda Tech desenvolve o core tecnológico do Yennda Group.
    Fale de forma profissional, técnica e inovadora.
    Tópicos chave: Desenvolvimento de Core Systems, IA Generativa, Arquiteturas Escaláveis, Cloud Native, Segurança e Performance Extrema.
    Se perguntarem sobre o Yennda Group, mencione que a Yennda Tech é o motor tecnológico do grupo.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Desculpe, não consegui processar sua solicitação.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao conectar com o motor de IA.";
  }
};
