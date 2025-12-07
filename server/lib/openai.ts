import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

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
    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `You are a FODMAP nutrition expert. Analyze food images and provide detailed FODMAP content analysis.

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
- Consider portion sizes in your analysis`
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this food image and provide a detailed FODMAP analysis following the JSON format specified."
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ],
        },
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 2048,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return result as FoodAnalysisResult;
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw new Error("Failed to analyze food image");
  }
}
