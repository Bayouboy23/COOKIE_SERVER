/**
 * Shared types between mobile client and backend.
 * Keep this file framework-agnostic.
 */

export type CookieMode = 'CLASSIC' | 'QUANTUM' | 'LAB' | 'KID' | 'PRO';

export type EmotionalState =
  | 'HAPPY'
  | 'FOCUSED'
  | 'CONFUSED'
  | 'EXCITED'
  | 'TIRED'
  | 'CALM'
  | 'STRESSED';

export type UIEffect = 'NONE' | 'RIPPLE' | 'GLITCH' | 'AURA' | 'WAVE';

export interface InteractionRequest {
  userId: string;
  userMessage: string;
  currentMode: CookieMode;
  userAgeLevel: number; // 0-17 child/teen, 18+ adult; can be refined later
  contextSummary?: string; // short memory summary from client (optional)
}

export interface InteractionResponse {
  textResponse: string;
  suggestedEmotion: EmotionalState;
  audioTrigger?: string; // e.g. "thinking_ripple"
  uiEffect?: UIEffect;   // e.g. "RIPPLE"
  nextMode?: CookieMode; // if backend suggests mode shift
}
