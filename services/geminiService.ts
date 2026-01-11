import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Helper to get safe API key
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API Key not found in process.env");
    return "";
  }
  return key;
};

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: getApiKey() });

export const getAnimeRecommendations = async (
  query: string, 
  history: ChatMessage[]
): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    // Convert history to format appropriate for context, though for simple one-off chat 
    // we will mostly rely on the create chat structure if we were persisting session.
    // Here we treat it as a single generation with context for simplicity in this demo wrapper.

    const systemInstruction = `Você é o assistente virtual do "AniStream BR", um especialista em animes.
    Seu objetivo é recomendar animes DUBLADOS em português (PT-BR).
    Sempre responda em português do Brasil.
    Seja conciso, divertido e use formatação Markdown.
    Se o usuário pedir algo que não seja sobre animes ou cultura pop japonesa, traga a conversa de volta para animes.`;

    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: history.filter(h => !h.isLoading).map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: query });
    return result.text || "Desculpe, não consegui processar sua solicitação no momento.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ocorreu um erro ao conectar com o oráculo dos animes. Verifique sua chave API.";
  }
};
