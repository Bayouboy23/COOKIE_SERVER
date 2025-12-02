import { z } from "zod";
import type { CookieMode, EmotionalState, UIEffect } from '../../shared/types/cookie.js';

export const aiOutputSchema = z.object({
  textResponse: z.string(),
  suggestedEmotion: z.enum(['HAPPY','FOCUSED','CONFUSED','EXCITED','TIRED','CALM','STRESSED']),
  audioTrigger: z.string().optional(),
  uiEffect: z.enum(['NONE','RIPPLE','GLITCH','AURA','WAVE']).optional(),
  nextMode: z.enum(['CLASSIC','QUANTUM','LAB','KID','PRO']).optional()
});
export type AIOutput = z.infer<typeof aiOutputSchema>;

export function fallbackEmotionAndEffect(userMessage: string, currentMode: CookieMode): Pick<AIOutput,'suggestedEmotion'|'uiEffect'|'audioTrigger'> {
  const msg = userMessage.toLowerCase();
  let suggestedEmotion: EmotionalState = 'FOCUSED';
  if (msg.includes("sad") || msg.includes("down") || msg.includes("depressed")) suggestedEmotion = 'CALM';
  if (msg.includes("lol") || msg.includes("haha") || msg.includes("excited")) suggestedEmotion = 'HAPPY';
  if (msg.includes("?") || msg.includes("confused") || msg.includes("dont get")) suggestedEmotion = 'CONFUSED';

  let uiEffect: UIEffect = 'NONE';
  if (currentMode === 'QUANTUM') uiEffect = 'RIPPLE';
  if (currentMode === 'LAB') uiEffect = 'AURA';

  return { suggestedEmotion, uiEffect, audioTrigger: uiEffect === 'RIPPLE' ? 'thinking_ripple' : undefined };
}
