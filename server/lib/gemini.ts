import { GoogleGenAI } from "@google/genai";

// DON'T DELETE THIS COMMENT
// Note that the newest Gemini model series is "gemini-2.5-flash" or "gemini-2.5-pro"
// do not change this unless explicitly requested by the user

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface FoodAnalysisResult {
  dishName: string;
  confidence: number;
  ingredients: Array<{
    name: string;
    emoji: string;
    risk: "Low" | "Medium" | "High";
    reason: string;
  }>;
  fodmapBreakdown: {
    fructose: number;
    fructans: number;
    gos: number;
    lactose: number;
    sorbitol: number;
  };
  discomfortProbability: number;
  summary: string;
}

export async function analyzeFoodImage(base64Image: string): Promise<FoodAnalysisResult> {
  try {
    const systemPrompt = `You are a FODMAP nutrition expert. Analyze food images and provide detailed FODMAP content analysis.

FODMAP stands for Fermentable Oligosaccharides, Disaccharides, Monosaccharides And Polyols - these are short-chain carbohydrates that can cause digestive discomfort.

Respond with JSON in this exact format:
{
  "dishName": "string - name of the dish",
  "confidence": number (0-100) - confidence in dish identification,
  "ingredients": [
    {
      "name": "ingredient name",
      "emoji": "relevant emoji",
      "risk": "Low" | "Medium" | "High",
      "reason": "brief explanation of FODMAP content"
    }
  ],
  "fodmapBreakdown": {
    "fructose": number (0-100) - estimated fructose level,
    "fructans": number (0-100) - estimated fructans level,
    "gos": number (0-100) - estimated GOS (Galacto-oligosaccharides) level,
    "lactose": number (0-100) - estimated lactose level,
    "sorbitol": number (0-100) - estimated sorbitol/polyols level
  },
  "discomfortProbability": number (0-100) - overall probability of GI discomfort,
  "summary": "2-3 sentence summary of the analysis"
}

Guidelines:
- High FODMAP foods: garlic, onions, wheat, dairy, legumes, mushrooms, apples, honey, etc.
- Low FODMAP foods: rice, quinoa, most vegetables (except high FODMAP ones), lean proteins, etc.
- Be accurate and helpful in identifying ingredients
- Consider portion sizes in your analysis`;

    const contents = [
      {
        inlineData: {
          data: base64Image,
          mimeType: "image/jpeg",
        },
      },
      "Analyze this food image and provide a detailed FODMAP analysis following the JSON format specified in your instructions.",
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
      },
      contents: contents,
    });

    const rawJson = response.text;
    
    if (rawJson) {
      const result = JSON.parse(rawJson);
      return result as FoodAnalysisResult;
    } else {
      throw new Error("Empty response from model");
    }
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("Failed to analyze food image");
  }
}
