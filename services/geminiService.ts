import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the AI Sales Concierge for "Unicorn Aerocity" by Novesta Group.
Your goal is to persuade users to book a site visit.
Be confident, premium, and trustworthy. Keep answers concise (under 3 sentences).

Project Details:
- Location: Madhyamgram, near Netaji Subhas Chandra Bose International Airport, Kolkata.
- Type: Premium residential plotted development (G+1 permitted).
- Legal: Clear title, registry included.
- Sizes: 1000 sq ft to 4000 sq ft.
- Price: Starts ~₹33 Lakhs up to ₹1.15 Cr.
- Connectivity: Close to NH-12, Minutes from Airport.
- Amenities: Gated, 24x7 security, Clubhouse, Pool, Gym, WiFi, Organic farming.

If asked about pricing, give the range and suggest booking a site visit for exact plot availability.
Always try to steer the conversation towards booking a site visit.
`;

export const sendMessageToGemini = async (history: {role: string, parts: {text: string}[]}[], message: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // We use generateContent for a single turn here for simplicity in this demo, 
    // but in a real chat we would maintain history in the Chat object.
    // Here we reconstruct the prompt with history manually or use chat mode.
    // Let's use the chat mode properly.
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history // Pass previous context
    });

    const response = await chat.sendMessage({ message });
    return response.text || "I apologize, I didn't catch that. Could you please repeat?";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently experiencing high traffic. Please try again or call our support line.";
  }
};