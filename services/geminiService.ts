
import { GoogleGenAI } from "@google/genai";
import { FormatType } from "../types";

const PROMPTS: Record<FormatType, string> = {
  [FormatType.FB_PROFILE]: "Transform this logo into a Facebook profile picture. Ensure the central icon is perfectly centered and the background colors extend gracefully. Provide a 1-2 sentence professional design rationale explaining why this composition is ideal for a circular crop.",
  [FormatType.FB_COVER]: "Reshape this logo into a Facebook Cover photo (wide landscape). Maintain the visual style but extend the background horizontally. Provide a 1-2 sentence rationale explaining how you balanced the logo to accommodate the profile picture overlay on the left.",
  [FormatType.APP_ICON]: "Redesign this logo as a high-end mobile app icon. Add subtle depth and premium finish. Provide a 1-2 sentence rationale explaining the use of 'safe zones' and visual hierarchy for mobile screens.",
  [FormatType.IG_POST]: "Create a high-quality Instagram post based on this logo. Enhance the visual appeal with artistic background elements. Provide a 1-2 sentence rationale on how the composition draws the viewer's eye to the center.",
  [FormatType.TWITTER_BANNER]: "Transform this logo into a wide Twitter/X banner. Preserves the brand identity in a 3:1 ratio. Provide a 1-2 sentence rationale on how the negative space was used to create a cinematic feel."
};

const ASPECT_RATIOS: Record<FormatType, "1:1" | "16:9" | "3:4" | "4:3" | "9:16"> = {
  [FormatType.FB_PROFILE]: "1:1",
  [FormatType.FB_COVER]: "16:9",
  [FormatType.APP_ICON]: "1:1",
  [FormatType.IG_POST]: "1:1",
  [FormatType.TWITTER_BANNER]: "16:9"
};

export async function reshapeIcon(
  base64Image: string,
  mimeType: string,
  format: FormatType
): Promise<{ imageUrl: string; rationale: string }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = PROMPTS[format];
  const aspectRatio = ASPECT_RATIOS[format];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
        }
      }
    });

    let imageUrl = '';
    let rationale = 'Analysis generated based on platform-specific design standards.';

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        imageUrl = `data:image/png;base64,${part.inlineData.data}`;
      } else if (part.text) {
        rationale = part.text.trim();
      }
    }

    if (!imageUrl) throw new Error("No image was returned by the AI.");

    return { imageUrl, rationale };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
