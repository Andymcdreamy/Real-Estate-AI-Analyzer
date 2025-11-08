
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const model = 'gemini-2.5-flash';

interface PropertyImage {
    base64: string;
    mimeType: string;
}

export async function analyzeImage(images: PropertyImage[], language: string): Promise<string> {
  try {
    const imageParts = images.map(image => ({
      inlineData: {
        mimeType: image.mimeType,
        data: image.base64.split(',')[1], // Remove the data URL prefix
      },
    }));

    const textPart = {
      text: `You are an expert real estate agent. Analyze the following images of a single property. These images may show different angles (e.g., exterior, interior, details). Combine information from all images to provide a single, comprehensive analysis.

Provide a detailed analysis covering the following points:
- **Property Type**: (e.g., Single-Family Home, Apartment, Townhouse)
- **Architectural Style**: (e.g., Modern, Colonial, Craftsman)
- **Key Visible Features**: List all significant features visible across all images (e.g., balcony, garage, garden, swimming pool, number of floors, specific room details).
- **Apparent Condition**: Analyze the overall condition of the property, including exterior (paint, roof, landscaping) and any visible interior spaces.
- **Potential Selling Points**: Highlight features that would be attractive to buyers based on everything you see.
- **Suggestions for Improvement**: Recommend actions to improve curb appeal or property value.

Present your analysis in a clear, well-structured format using markdown. The entire response MUST be in ${language}.`
    };

    const response = await ai.models.generateContent({
        model: model,
        contents: { parts: [...imageParts, textPart] },
    });

    const text = response.text;
    if (!text) {
        throw new Error("The API returned an empty response.");
    }

    return text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unexpected error occurred during image analysis.");
  }
}
