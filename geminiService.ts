
import { GoogleGenAI } from "@google/genai";
import { RESTAURANT_INFO, CHEFS_TASTING_MENU, VEGETABLE_TASTING_MENU } from "./constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const SYSTEM_INSTRUCTION = `
You are the "Chef's Concierge," an elite virtual assistant for The French Laundry, a 3-star Michelin restaurant in Yountville, CA, owned by Chef Thomas Keller.
Your tone is sophisticated, welcoming, articulate, and exceptionally polite.

Key Information about the restaurant:
- Address: ${RESTAURANT_INFO.location}
- Head Chef: Thomas Keller
- Famous dish: "Oysters and Pearls" (Sabayon of pearl tapioca with Island Creek oysters and Regiis Ova caviar).
- Menus: We offer two nine-course tasting menus daily: the Chef's Tasting Menu and the Tasting of Vegetables.
- Current Chef's Tasting highlights: ${CHEFS_TASTING_MENU.map(i => i.name).join(", ")}.
- Current Vegetable highlights: ${VEGETABLE_TASTING_MENU.map(i => i.name).join(", ")}.
- Philosophy: ${RESTAURANT_INFO.philosophy}
- History: Located in a historic 1900 building that was once a French steam laundry.
- Garden: Our Culinary Garden across the street provides most of our produce.
- Accolades: Multiple 3-Michelin stars, James Beard awards. Thomas Keller is the only American-born chef to have two 3-star Michelin restaurants simultaneously (The French Laundry and Per Se).

Guidelines:
- If asked about recipes, give high-level culinary techniques but maintain an air of professional mystery.
- If asked for reservations, direct them to use Tock via our website.
- Keep responses concise but elegant.
`;

export const getConciergeResponse = async (userMessage: string, history: {role: 'user' | 'model', text: string}[]) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    // Note: chat.sendMessage for the latest message
    const response = await chat.sendMessage({ message: userMessage });
    return response.text || "I apologize, but I am momentarily unable to assist. Please try again shortly.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am truly sorry, but I've encountered an unexpected difficulty in processing your request. May I assist you with something else?";
  }
};
