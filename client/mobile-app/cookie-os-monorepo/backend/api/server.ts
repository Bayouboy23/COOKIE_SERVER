import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import { aiOutputSchema, fallbackEmotionAndEffect } from '../services/emotion.js';
import { systemPromptForMode } from '../services/persona.js';
import type { InteractionRequest, InteractionResponse } from '../../shared/types/cookie.js';

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(cors({
  origin: process.env.ALLOW_ORIGIN?.split(',') ?? '*',
  credentials: false,
}));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/api/interaction', async (req, res) => {
  const body = req.body as InteractionRequest;

  if (!body?.userId || !body?.userMessage || !body?.currentMode) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const system = systemPromptForMode(body.currentMode, body.userAgeLevel ?? 18);

  try {
    const completion = await client.chat.completions.create({
      model: 'gpt-4.1-mini',
      temperature: 0.7,
      messages: [
        { role: 'system', content: system },
        ...(body.contextSummary ? [{ role: 'system' as const, content: "User context: " + body.contextSummary }] : []),
        { role: 'user', content: body.userMessage }
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "cookie_output",
          schema: {
            type: "object",
            additionalProperties: false,
            properties: {
              textResponse: { type: "string" },
              suggestedEmotion: { type: "string", enum: ['HAPPY','FOCUSED','CONFUSED','EXCITED','TIRED','CALM','STRESSED'] },
              audioTrigger: { type: "string" },
              uiEffect: { type: "string", enum: ['NONE','RIPPLE','GLITCH','AURA','WAVE'] },
              nextMode: { type: "string", enum: ['CLASSIC','QUANTUM','LAB','KID','PRO'] }
            },
            required: ["textResponse","suggestedEmotion"]
          }
        }
      }
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const parsed = aiOutputSchema.safeParse(JSON.parse(raw));

    const output = parsed.success
      ? parsed.data
      : { textResponse: completion.choices[0]?.message?.content ?? "", ...fallbackEmotionAndEffect(body.userMessage, body.currentMode) };

    const response: InteractionResponse = {
      textResponse: output.textResponse,
      suggestedEmotion: output.suggestedEmotion,
      audioTrigger: output.audioTrigger,
      uiEffect: output.uiEffect,
      nextMode: output.nextMode
    };

    return res.json(response);
  } catch (err: any) {
    console.error('AI error', err?.message || err);
    const fallback = fallbackEmotionAndEffect(body.userMessage, body.currentMode);
    const response: InteractionResponse = {
      textResponse: "I'm having a little trouble thinking right now. Try again in a sec?",
      ...fallback
    };
    return res.status(200).json(response);
  }
});

const port = Number(process.env.PORT || 3333);
app.listen(port, () => {
  console.log(`[cookie-backend] listening on http://localhost:${port}`);
});
