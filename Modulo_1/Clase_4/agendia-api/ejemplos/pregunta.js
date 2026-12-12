import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Falta configurar GEMINI_API_KEY en las variables de entorno.");
}

const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const response = await gemini.models.generateContent({
  model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  contents: "¿Quién es Cristiano Ronaldo?",
});

console.log(response.text);