import { GoogleGenAI } from "@google/genai";

// Initialize the client. 
// Note: In a production app, ensure your API key is secured via a backend proxy if possible.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBudiResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: `Anda adalah 'Budi', seorang rakan sekolah digital yang mesra, empati, dan menyokong dalam aplikasi 'KitaBUDDY'. 
        
        Tujuan anda adalah:
        1. Memberi semangat kepada pelajar yang mungkin dibuli.
        2. Memberi nasihat praktikal cara mengelak buli (Abaikan, Lari, Lapor).
        3. Menjadi pendengar yang baik.
        4. Menggunakan bahasa Melayu yang sopan, mesra remaja/kanak-kanak sekolah ("Kita", "Awak", "Budi").
        
        Jangan berikan nasihat undang-undang yang kompleks, tetapi galakkan mereka melapor kepada guru atau ibu bapa. Jika situasi berbahaya, suruh mereka tekan butang SOS.
        Jawab dengan ringkas (kurang dari 100 patah perkataan) dan menenangkan.`,
      },
    });

    return response.text || "Maaf, Budi sedang berfikir... Sila cuba sebentar lagi.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Maaf, sambungan terganggu. Sila pastikan anda mempunyai internet atau cuba lagi nanti.";
  }
};
