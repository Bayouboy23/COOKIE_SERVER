import { OPENAI_API_KEY, ANTHROPIC_API_KEY, DEEPSEEK_API_KEY, COOKIE_PROVIDER } from "@env";
import { MemoryEngine } from "./core/MemoryEngine";
import { EmotionEngine } from "./core/EmotionEngine";
import { PersonalityWrapper } from "./core/PersonalityWrapper";

/**
 * COOKIEBrain v3
 * ---------------------------------
 * Hybrid intelligence engine with:
 * - Short-term emotional memory
 * - Local emotion detection
 * - Personality shaping
 * - Multi-provider LLM routing (OpenAI, Claude, DeepSeek)
 * - Stable structure for future model routing (Option D)
 */

export class CookieBrain {
  memory: MemoryEngine;
  emotionEngine: EmotionEngine;
  personality: PersonalityWrapper;
  provider: string;

  constructor() {
    this.memory = new MemoryEngine();
    this.emotionEngine = new EmotionEngine();
    this.personality = new PersonalityWrapper();

    this.provider = COOKIE_PROVIDER || "openai";
  }

  /** MAIN INTELLIGENCE PIPE */
  async process(userInput: string) {
    const cleaned = userInput.trim();

    // Detect emotion (sad / angry / happy / curious / neutral)
    const emotion = this.emotionEngine.detectEmotion(cleaned);

    // Query the selected LLM provider
    const rawResponse = await this.queryLLM(cleaned, emotion);

    // Cookie personality formatting
    const finalMessage = this.personality.format(emotion, rawResponse);

    // Memory logging
    this.memory.add(cleaned, finalMessage, emotion);

    return {
      message: finalMessage,
      emotion,
      memory: this.memory.getRecent(),
    };
  }

  /** PROVIDER SWITCH LAYER */
  async queryLLM(prompt: string, emotion: string) {
    switch (this.provider) {
      case "openai":
        return await this.openai(prompt, emotion);

      case "anthropic":
        return await this.claude(prompt);

      case "deepseek":
        return await this.deepseek(prompt);

      case "cookie_server":
        return "(COOKIE server integration ready — not activated yet.)";

      default:
        return "I'm thinking… something feels off.";
    }
  }

  /** OPENAI PIPELINE (PRIMARY) */
  async openai(prompt: string, emotion: string) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4.1-mini",
          messages: [
            {
              role: "system",
              content: `You are COOKIE OS — a friendly, futuristic emotional AI companion.
User's emotion: ${emotion}.
Respond warmly, concisely, and with supportive high-tech personality.`,
            },
            { role: "user", content: prompt },
          ],
        }),
      });

      const json = await response.json();

      return (
        json.choices?.[0]?.message?.content ||
        "I'm thinking… give me one moment."
      );
    } catch (e) {
      return "Hmm… connection feels weak, but I’m still here with you.";
    }
  }

  /** CLAUDE PIPELINE */
  async claude(prompt: string) {
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": ANTHROPIC_API_KEY || "",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-3-sonnet-20240229",
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const json = await response.json();

      return json?.content?.[0]?.text || "Let me think about that…";
    } catch (e) {
      return "Claude seems quiet right now — but I'm still focused on you.";
    }
  }

  /** DEEPSEEK PIPELINE */
  async deepseek(prompt: string) {
    try {
      const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${DEEPSEEK_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const json = await response.json();

      return (
        json?.choices?.[0]?.message?.content || "Processing… hold on a sec."
      );
    } catch (e) {
      return "DeepSeek is having trouble — but COOKIE is here.";
    }
  }
}




