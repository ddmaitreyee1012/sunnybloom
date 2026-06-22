import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini if key exists
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // Botanical diagnostics API endpoint
  app.post('/api/diagnose', async (req, res) => {
    try {
      if (!ai) {
        return res.status(500).json({ 
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY in the Secrets panel.' 
        });
      }
      const { plantName, condition, details, language } = req.body;
      const langText = language === 'ta' ? 'Tamil (தமிழ்)' : language === 'hi' ? 'Hindi (हिन्दी)' : language === 'te' ? 'Telugu (తెలుగు)' : 'English';
      
      const prompt = `You are a master Botanist and Flora Healer operating the high-fidelity PhytoAura Bio-Deck.
IMPORTANT: You MUST write your entire response strictly in "${langText}".

Analyze this botanical subject:
- Subject Plant/Flora Type: ${plantName || 'Unknown Exotic Blossom'}
- Observed Symptomatic Condition: ${condition || 'General health report'}
- Auxiliary Flora Details: ${details || 'None provided'}

Provide a highly creative, masterclass diagnostic recommendation comprising:
1. Quick Metaphorical Health Rating (e.g. "🌸 Soft Petal Hydration Stress" or "✨ Radiant Calyx Harmony")
2. Immediate Restorational Interventions (light, humidity, watering, organic pink floral fertilizer, flower energy alignment)
3. Future Bloom Scents Forecast (e.g. "Top notes of dew-dropped rosewater with a base of warm moss")

Do not output any markdown tables. Use a friendly, poetic, yet highly professional and expert botanist tone. Minimize code/jargon. Keep it under 180 words.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
      });

      res.json({ result: response.text });
    } catch (err: any) {
      console.error('Error in diagnostics API:', err);
      res.status(500).json({ error: err.message || 'Internal botanist core anomaly.' });
    }
  });

  // Botanical AI Chatbot endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      if (!ai) {
        return res.status(500).json({ 
          error: 'Gemini API is not configured. Please put GEMINI_API_KEY in your Secrets panel.' 
        });
      }
      const { message, history, language } = req.body;
      const langText = language === 'ta' ? 'Tamil (தமிழ்)' : language === 'hi' ? 'Hindi (हिन्दी)' : language === 'te' ? 'Telugu (తెలుగు)' : 'English';
      
      const systemInstruction = `You are "PhytoLily", the brilliant, poetic Botanical Companion of the PhytoCore Bio-Deck.
The deck features a gorgeous pastel palette of pink blossoms, neon-sky blues, and rich royal blue.
IMPORTANT: Speak and write your response completely in "${langText}".
You speak with beautiful botanical terms (e.g. "nectar streams", "calyx pressure", "photosynthesized vibes", "fluorescing chlorophyll value").
Give quick, concise, incredibly smart, helpful, and charming expert botany advice. Keep your response short and elegant (under 120 words).`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `${systemInstruction}\n\nUser asked in ${langText}: ${message}`,
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error('Error in chat API:', err);
      res.status(500).json({ error: err.message || 'The floral mesh suffered a resonance disconnect.' });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static assets
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`🌸 PhytoCore Bio-Deck running in full-stack mode on http://localhost:${port}`);
  });
}

startServer();
