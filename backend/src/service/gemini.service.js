import { GoogleGenAI } from "@google/genai";
import { ENV } from "../lib/env.js";

const ai = new GoogleGenAI({
  apiKey: ENV.GEMINI_API_KEY,
});

export const generateTripPlan = async ({
  place,
  day,
  budget,
  preference,
  notes,
}) => {
  const prompt = `
Kamu adalah travel planner profesional.

Buatkan rencana perjalanan (itinerary) detail untuk liburan ke ${place}.
Durasi: ${day} hari.
Budget: Rp${budget}.
Preferensi: ${preference}.
Catatan tambahan: ${notes}.

Aturan:
- Gunakan bahasa Indonesia
- Jawaban rapi dan mudah dibaca
- Sertakan:
  - Itinerary per hari
  - Rekomendasi tempat makan
  - Estimasi biaya per hari
  - Tips perjalanan singkat
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        thinkingConfig: {
          thinkingLevel: "low",
        },
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Gagal membuat itinerary");
  }
};
