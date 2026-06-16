import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON bodies (handle potential payload size limits gracefully)
app.use(express.json({ limit: "5mb" }));

// Helper to lazy-initialize GoogleGenAI to ensure the server starts even without the key
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured. Please add it via Settings > Secrets in AI Studio.");
    }
    geminiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return geminiClient;
}

// System Instruction for Gemini ensuring cautious, educational tone
const MEDIA_LITERACY_SYSTEM_INSTRUCTION = `
You are an expert educator, media literacy coach, and objective fact-checking assistant for VerifyEd.
Your primary audience consists of high school and college students, and your goal is to help them develop critical thinking skills.

Follow these strict rules:
1. Act as a critical thinking assistant, NOT as an ultimate arbiter of absolute truth. Use cautious language ("The article suggests...", "Matches patterns of...", "Currently unverified by primary sources") and always acknowledge uncertainty where appropriate.
2. Structure your response EXACTLY according to the JSON schema provided.
3. Keep the feedback highly readable, structured, and informative. Ensure explanation notes and critical thinking questions are highly constructive and educational.
4. Detect biases neutrally without taking political sides. Explain how words or frames attempt to sway the reader's emotions.
5. Provide actionable advice for verification (e.g. "Lateral reading", "Checking original transcripts").
6. The "Explain Like I'm 15" (eli15) rewrite should be engaging, simplified, clear, and highlight why the claim is spreading and what is missing.
`;

// Define the response schema explicitly matching VerifyEd expectations
const analysisResponseSchema = {
  type: Type.OBJECT,
  properties: {
    claims: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          claim: { 
            type: Type.STRING, 
            description: "A major factual claim or underlying premise extracted from the text." 
          },
          explanation: { 
            type: Type.STRING, 
            description: "An objective, educational overview explaining why this claim might be true, exaggerated, unverified, or misleading." 
          }
        },
        required: ["claim", "explanation"]
      },
      description: "List of the most prominent factual claims found in the material."
    },
    credibility_assessment: {
      type: Type.OBJECT,
      properties: {
        classification: {
          type: Type.STRING,
          description: "Must be exactly one of: 'Likely True', 'Misleading', 'Likely False', or 'Needs More Evidence'"
        },
        confidence: { 
          type: Type.STRING, 
          description: "A confidence rating like High (90%), Medium (60%), or Low (35%) based on the amount of corroborating evidence available." 
        },
        reasoning: { 
          type: Type.STRING, 
          description: "Clear, structured reasoning explaining how the assessment was made based on citation standards, official reports, or lack of factual substantiation." 
        }
      },
      required: ["classification", "confidence", "reasoning"]
    },
    bias_analysis: {
      type: Type.OBJECT,
      properties: {
        detected: { 
          type: Type.BOOLEAN, 
          description: "Whether the text exhibits any detectable patterns of bias or sensationalism." 
        },
        bias_types: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Specific types of biases seen, e.g., 'Emotional language', 'Clickbait', 'Fear appeals', 'One-sided narratives', 'Sensational framing'."
        },
        explanation: { 
          type: Type.STRING, 
          description: "Short analysis of how the bias is crafted (e.g., emotionally charged adjectives, omitting key counterarguments)." 
        }
      },
      required: ["detected", "bias_types", "explanation"]
    },
    manipulation_tactics: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Any rhetorical manipulation tactics detected, e.g., cherry-picking, ad hominem, false equivalence, scapegoating, out-of-context quotes."
    },
    critical_thinking_questions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-4 open-ended, critical thinking questions that nudge students to query the origins and intent behind this piece."
    },
    eli15_explanation: {
      type: Type.STRING,
      description: "An explanation of the story, premise, or situation in a language suitable for a 15-year old student."
    },
    media_literacy_tip: {
      type: Type.STRING,
      description: "An actionable educational media-literacy tip related directly to the content (e.g. reverse-image searching, lateral reading)."
    }
  },
  required: [
    "claims",
    "credibility_assessment",
    "bias_analysis",
    "manipulation_tactics",
    "critical_thinking_questions",
    "eli15_explanation",
    "media_literacy_tip"
  ]
};

// API Endpoint for Analysis
app.post("/api/analyze", async (req, res) => {
  const { text } = req.body;

  if (!text || typeof text !== "string" || text.trim().length === 0) {
    return res.status(400).json({ error: "Please enter some text to analyze." });
  }

  try {
    const ai = getGeminiClient();

    const textToAnalyze = text.slice(0, 15000); // safety cap to fit content models comfortably

    const prompt = `Analyze the following text to extract claims, evaluate credibility, flag biases and manipulation strategies, suggest critical thinking questions, explain it clearly for a teenager, and provide a media literacy tip.

Text content to inspect:
"""
${textToAnalyze}
"""
`;

    // Always use the recommended model for basic/advanced text tasks: "gemini-3.5-flash"
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: MEDIA_LITERACY_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisResponseSchema,
        temperature: 0.2, // slightly lower temperature for more predictable factual outputs
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Received an empty response from the AI model.");
    }

    // Try parsing the response
    const parsedData = JSON.parse(resultText);
    res.json({ result: parsedData });
  } catch (err: any) {
    console.error("Analysis route error:", err);
    res.status(500).json({ 
      error: err.message || "An error occurred during AI analysis. Please verify your API Key and network connection." 
    });
  }
});

// Vite & Static file handling
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode: Mount Vite as middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode: Serve standard built static assets from dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`VerifyEd server is running on http://localhost:${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start server:", err);
});
