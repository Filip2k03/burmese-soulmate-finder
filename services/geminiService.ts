
import { GoogleGenAI, Modality } from "@google/genai";
import type { SoulmatePrediction } from '../types';

// Initialize the Gemini AI model
// The API key is expected to be set in the environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface ImageData {
  data: string; // base64 encoded string
  mimeType: string;
}

export const generateCompatibilityAdvice = async (partner1Name: string, partner2Name: string, analysis: string): Promise<string> => {
  try {
    const prompt = `Based on this Burmese astrological compatibility analysis for a couple named ${partner1Name} and ${partner2Name}, write a short, warm, and encouraging paragraph of advice for them. The analysis is: "${analysis}". Focus on their strengths and how they can support each other. Keep it positive.`;
    
    // Use ai.models.generateContent for text generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    // Extract text directly from the response object
    return response.text;
  } catch (error) {
    console.error("Error generating compatibility advice:", error);
    throw new Error("Failed to generate AI-powered advice.");
  }
};

export const generatePoem = async (partner1Name: string, partner2Name: string): Promise<string> => {
  try {
    const prompt = `Write a romantic, four-stanza poem about two people named ${partner1Name} and ${partner2Name} finding each other, like destined soulmates. Use imagery related to Burmese culture, like pagodas, jasmine, or the Irrawaddy river.`;
    
    // Use ai.models.generateContent for text generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    // Extract text directly from the response object
    return response.text;
  } catch (error) {
    console.error("Error generating poem:", error);
    throw new Error("Failed to generate poem.");
  }
};

export const generateAvatar = async (image1: ImageData, image2: ImageData, description: string, style: string): Promise<string> => {
  try {
    const prompt = `Create a single, beautiful portrait of a couple based on the two images provided and this description: "${description}". The final art style should be "${style}". Merge their features and setting into one cohesive image.`;

    // Use ai.models.generateContent for image editing/generation with image inputs
    // This uses the model specified for image editing tasks.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          { inlineData: { data: image1.data, mimeType: image1.mimeType } },
          { inlineData: { data: image2.data, mimeType: image2.mimeType } },
          { text: prompt },
        ],
      },
      config: {
        // Must include both IMAGE and TEXT as per guidelines for this model
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // Find the image part in the response
    const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);
    if (imagePart && imagePart.inlineData) {
      const base64Image = imagePart.inlineData.data;
      // Return a data URL to be used in an <img> tag
      return `data:${imagePart.inlineData.mimeType};base64,${base64Image}`;
    }

    throw new Error("The AI did not return an image. It might have refused the request.");
  } catch (error) {
    console.error("Error generating avatar:", error);
    throw new Error("Failed to generate avatar.");
  }
};

export const generateSoulmatePrediction = async (name: string, birthday: string, preferences: string): Promise<SoulmatePrediction> => {
    try {
        // Step 1: Generate a detailed description with a visual component
        const descriptionPrompt = `I am ${name}, born on ${birthday}. I am looking for a romantic partner. My preferences are: "${preferences}".
        
        Based on this, and using principles of Burmese astrology (like matching birth weekdays), do two things:
        1. Write a warm and hopeful description of my ideal partner's personality, what they might enjoy, and what makes them a good match for me.
        2. In a new paragraph starting with "VISUAL:", provide a detailed physical description of their face and appearance. Be specific about hair style and color, eye color, face shape, and their likely expression (e.g., a kind smile). This will be used by an AI artist.
        
        Example for the visual part: "VISUAL: They have gentle, dark brown eyes and shoulder-length, wavy black hair. They have a warm smile and a slightly rounded, kind face."`;

        const descriptionResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: descriptionPrompt,
        });
        
        const fullDescription = descriptionResponse.text;

        // Step 2: Extract the visual part and use it to generate an image
        const visualDescriptionMatch = fullDescription.match(/VISUAL:(.*)/s);
        const visualPromptText = visualDescriptionMatch ? visualDescriptionMatch[1].trim() : fullDescription;

        const imagePrompt = `A beautiful, artistic sketch portrait of a person. ${visualPromptText}. Style: romantic, soft-focus, photorealistic portrait.`;
        
        const imageResponse = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: imagePrompt,
            config: {
              numberOfImages: 1,
              outputMimeType: 'image/jpeg',
              aspectRatio: '1:1',
            },
        });

        const base64ImageBytes = imageResponse.generatedImages[0].image.imageBytes;
        const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;

        // Return both the full text description (cleaned) and the image URL
        return {
            description: fullDescription.replace(/VISUAL:.*$/s, '').trim(), // Remove the visual prompt part for cleaner display
            imageUrl: imageUrl,
        };

    } catch (error) {
        console.error("Error generating soulmate prediction:", error);
        throw new Error("Failed to generate soulmate prediction.");
    }
};