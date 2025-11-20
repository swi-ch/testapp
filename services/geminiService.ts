import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:audio/mp3;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const analyzeSalesCall = async (audioFile: File): Promise<AnalysisResult> => {
  try {
    const base64Audio = await fileToBase64(audioFile);

    // Schema for structured output
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        transcript: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              speaker: { type: Type.STRING, description: "Identify as 'Salesperson' or 'Prospect'" },
              text: { type: Type.STRING, description: "The spoken text" },
              timestamp: { type: Type.STRING, description: "Time offset in MM:SS format" }
            },
            required: ["speaker", "text", "timestamp"]
          },
          description: "A chronological transcript of the conversation."
        },
        sentimentGraph: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              timePoint: { type: Type.STRING, description: "Time offset (e.g. 00:30)" },
              engagementScore: { type: Type.INTEGER, description: "Engagement level from 0 to 100" },
              notes: { type: Type.STRING, description: "Brief reason for the score change" }
            },
            required: ["timePoint", "engagementScore"]
          },
          description: "Data points representing the engagement level throughout the call, sampled roughly every 15-30 seconds or at key moments."
        },
        coachingCard: {
          type: Type.OBJECT,
          properties: {
            strengths: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of 3 specific things the salesperson did well."
            },
            missedOpportunities: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of 3 specific missed opportunities or areas for improvement."
            },
            summary: { type: Type.STRING, description: "A concise executive summary of the call performance." }
          },
          required: ["strengths", "missedOpportunities", "summary"]
        }
      },
      required: ["transcript", "sentimentGraph", "coachingCard"]
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: audioFile.type || 'audio/mp3', // Fallback if type is empty, though browser usually supplies it
              data: base64Audio
            }
          },
          {
            text: `You are an expert sales coach AI. Analyze this audio recording of a sales call. 
            1. Generate a diarized transcript separating the Salesperson and the Prospect.
            2. Create a sentiment/engagement graph data set that tracks how well the call was going over time (0-100).
            3. Create a Coaching Card with exactly 3 key strengths and 3 missed opportunities.
            
            Provide the output in strict JSON format matching the requested schema.`
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    } else {
      throw new Error("No response text generated");
    }

  } catch (error) {
    console.error("Error analyzing sales call:", error);
    throw error;
  }
};