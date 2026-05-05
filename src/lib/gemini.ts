import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.warn("GEMINI_API_KEY is not defined in the environment.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export interface AuditResult {
  violationType: string;
  amendment: string;
  precedent: string;
  severity: 'high' | 'medium' | 'low';
  explanation: string;
}

export async function auditText(text: string): Promise<AuditResult | null> {
  if (!apiKey) return null;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the CaseWise Audit Engine. Analyze the legal text for:
      1. Constitutional Violations (4th, 5th, 6th, 7th, 8th, 2nd Amendments)
      2. Administrative Overreach (Unauthorized agency action, Chevron-style deference, exhaustion of remedies traps)
      3. Procedural Integrity (Judicial fact-weighing, lack of confrontation)
      
      Text to Audit: "${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            violationType: { type: Type.STRING, description: "Type of violation found (e.g. Judicial Fact-Weighing)" },
            amendment: { type: Type.STRING, description: "The Amendment involved (e.g. 7th Amendment)" },
            precedent: { type: Type.STRING, description: "Relevant case law precedent (e.g. Anderson v. Liberty)" },
            severity: { type: Type.STRING, enum: ["high", "medium", "low"] },
            explanation: { type: Type.STRING, description: "Short explanation of the conflict" },
          },
          required: ["violationType", "amendment", "precedent", "severity", "explanation"]
        }
      }
    });

    if (!response.text) return null;
    return JSON.parse(response.text.trim()) as AuditResult;
  } catch (error) {
    console.error("Gemini Audit Error:", error);
    return null;
  }
}
