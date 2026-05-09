import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    
    // Convert previous messages to Gemini format (user/model)
    const formattedMessages = messages.map((m: any) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }]
    }));

    // SIMULATED MOCK MODE IF NO API KEY IS SET
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_gemini_api_key_here") {
      await new Promise(resolve => setTimeout(resolve, 1500));
      return NextResponse.json({ 
        role: "assistant", 
        content: "[SIMULATED] That looks highly suspicious. I strongly recommend avoiding that link and reporting it to your IT department. (Note: Add a Gemini API key in .env.local for live AI responses)." 
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: formattedMessages,
      config: {
        systemInstruction: "You are SentinelAI's interactive security assistant. Answer user questions about cybersecurity, whether a specific email/URL is safe, and provide general advice. Keep answers concise, professional, and slightly futuristic/technical in tone.",
      }
    });

    return NextResponse.json({ 
      role: "assistant", 
      content: response.text 
    });

  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
