
import { GoogleGenAI, Type } from "@google/genai";
import { MathSolution } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function solveMathProblem(base64Image: string): Promise<MathSolution> {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Identify the math problem in this image and solve it step-by-step. 
  The problem could be arithmetic, algebra, calculus (integration, differentiation), fractions, or quadratic equations.
  Provide a structured response.`;

  const response = await ai.models.generateContent({
    model: model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image,
          },
        },
        { text: prompt },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          problemType: { type: Type.STRING, description: 'Type of math problem (e.g. Calculus, Algebra)' },
          difficulty: { type: Type.STRING, description: 'Difficulty level: Easy, Medium, or Hard' },
          summary: { type: Type.STRING, description: 'Brief summary of what the problem is' },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                explanation: { type: Type.STRING },
                expression: { type: Type.STRING, description: 'Mathematical expression for this step' }
              },
              required: ['title', 'explanation']
            }
          },
          finalAnswer: { type: Type.STRING, description: 'The final concise answer' }
        },
        required: ['problemType', 'difficulty', 'summary', 'steps', 'finalAnswer']
      },
      thinkingConfig: { thinkingBudget: 0 } // Flash is fast enough for standard math
    },
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as MathSolution;
}
