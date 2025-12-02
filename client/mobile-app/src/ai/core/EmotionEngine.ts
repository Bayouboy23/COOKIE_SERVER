export class EmotionEngine {
  detectEmotion(text: string) {
    const cleaned = text.toLowerCase();

    if (cleaned.includes("sad") || cleaned.includes("down") || cleaned.includes("depressed"))
      return "sad";

    if (cleaned.includes("angry") || cleaned.includes("mad") || cleaned.includes("upset"))
      return "angry";

    if (cleaned.includes("happy") || cleaned.includes("good") || cleaned.includes("great"))
      return "happy";

    if (cleaned.includes("why") || cleaned.includes("how") || cleaned.includes("what"))
      return "curious";

    return "neutral";
  }
}
