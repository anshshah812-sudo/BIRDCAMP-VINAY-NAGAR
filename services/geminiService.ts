
import { GoogleGenAI } from "@google/genai";

export async function getBirdAdvice(imageData?: string, description?: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    You are a professional avian veterinarian assistant for a bird rescue organization "Save Birds Army".
    The user has found a bird in trouble. 
    
    If an image is provided: Identify the bird species and assess its visible condition.
    If only a description is provided: Use the description to give advice.
    
    IMPORTANT: 
    1. Provide 3 immediate emergency care steps (bullet points).
    2. Tell the user what NOT to do (e.g., don't force feed water).
    3. Be concise and reassuring.
    
    Description: ${description || 'No description provided.'}
  `;

  try {
    const parts: any[] = [{ text: prompt }];
    
    if (imageData) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageData.split(',')[1] // Extract base64
        }
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts }
    });

    return response.text || "I'm sorry, I couldn't process that request right now. Please call the rescue team immediately.";
  } catch (error) {
    console.error("Gemini AI error:", error);
    return "The AI assistant is temporarily unavailable. Please proceed with the manual rescue request or call the emergency number.";
  }
}
