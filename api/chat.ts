import Groq from "groq-sdk";
import { SYSTEM_INSTRUCTION } from "./_systemInstruction.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const message = req.body?.message;
  if (typeof message !== "string" || !message.trim() || message.length > 2000) {
    return res.status(400).json({ error: "Invalid message" });
  }
  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: SYSTEM_INSTRUCTION },
        { role: "user", content: message },
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 1024,
    });
    return res.status(200).json({ reply: completion.choices[0]?.message?.content || "" });
  
  } catch (e: any) {
    console.error("Groq error:", e?.status, e?.message);
    return res.status(500).json({ error: "Server error" });
  }

}

