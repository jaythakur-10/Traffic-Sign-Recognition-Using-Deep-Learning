import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface RecognitionResult {
  signName: string;
  category: string;
  confidence: number;
  description: string;
  action: string;
}

export async function recognizeTrafficSign(base64Image: string, mimeType: string): Promise<RecognitionResult> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze this image and identify the traffic sign present.
    Provide the result in JSON format with the following fields:
    - signName: The common name of the traffic sign.
    - category: The category (e.g., Regulatory, Warning, Information, Guide).
    - confidence: A number between 0 and 1 representing your confidence.
    - description: A brief description of what the sign means.
    - action: What a driver should do when seeing this sign.

    If no traffic sign is found, return an object with signName: "Unknown" and appropriate fields.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: base64Image.split(",")[1] || base64Image,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as RecognitionResult;
  } catch (error) {
    console.error("Recognition error:", error);
    throw error;
  }
}
