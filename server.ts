import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  app.post("/api/generate", async (req, res) => {
    const { resume, job } = req.body;
    console.log(">>> Generation request received");

    if (!resume || !job) {
      return res.status(400).json({ error: "Missing data" });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.error(">>> API KEY MISSING");
      return res.status(500).json({ error: "Configuration error" });
    }

    try {
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error("TIMEOUT")), 30000)
      );

      const generationPromise = ai.models.generateContent({
        model: "gemini-flash-latest",
        contents: `
          You are a professional HR assistant. 
          Task: Rewrite the resume to match the job description.
          
          RESUME:
          ${resume}
          
          JOB:
          ${job}
          
          Output MUST be valid JSON with keys: "adapted_resume" and "cover_letter".
        `,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              adapted_resume: { type: Type.STRING },
              cover_letter: { type: Type.STRING },
            },
            required: ["adapted_resume", "cover_letter"],
          },
        },
      });

      const response = await Promise.race([generationPromise, timeoutPromise]) as any;
      
      if (!response || !response.text) {
        throw new Error("EMPTY_RESPONSE");
      }

      console.log(">>> Generation successful");
      res.json(JSON.parse(response.text));
    } catch (error: any) {
      console.error(">>> Generation error:", error.message);
      const isTimeout = error.message === "TIMEOUT";
      res.status(isTimeout ? 504 : 500).json({ 
        error: isTimeout ? "Timeout (30s)" : "AI Error: " + error.message 
      });
    }
  });

  app.post("/api/create-invoice", (req, res) => {
    res.json({ success: true });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(3000, "0.0.0.0");
}

startServer();
