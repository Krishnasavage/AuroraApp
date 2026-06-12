import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is missing.');
    }
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ai;
}

// API endpoint for script optimization and questions
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, scriptContext } = req.body;
    if (!message) {
       res.status(400).json({ error: 'Message is required.' });
       return;
    }

    const gemini = getGeminiClient();

    // Setup clear system instructions guiding custom script generation, explanation, or optimization
    const systemInstruction = 
      "You are an expert Roblox Lua developer and script performance engineer specializing in Blox Fruits exploits, executor environments (Delta, Wave, Solara, Codex, Fluxus, etc.), and Lua optimizing standard patterns. " +
      "You are helping users configure, understand, verify, and optimize their 'Aurora Hub' script. " +
      "Provide clean, syntactically correct Lua code snippets, explain specific execution APIs (e.g., sethiddenproperty, hookfunction, makefolder, writefile, getrawmetatable), and give smart recommendations on script usage. " +
      "Be concise, helpful, and technically accurate. Speak in Indonesian when addressed in Indonesian.";

    // Include script context (the customized script) so Gemini knows exactly what script settings the user is dealing with!
    let fullPrompt = '';
    if (scriptContext) {
      fullPrompt += `[CURRENT USER SETTINGS SCRIPT]:\n\`\`\`lua\n${scriptContext}\n\`\`\`\n\n`;
    }
    fullPrompt += `User Question: ${message}`;

    const contents = [];
    if (history && Array.isArray(history)) {
       for (const turn of history) {
          contents.push({
             role: turn.role,
             parts: [{ text: turn.text }]
          });
       }
    }
    contents.push({
       role: 'user',
       parts: [{ text: fullPrompt }]
    });

    const response = await gemini.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error in /api/chat:', error);
    res.status(500).json({ error: error.message || 'Internal server error occurred.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
