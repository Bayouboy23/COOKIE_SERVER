export class PersonalityWrapper {
  private baseTone = {
    neutral: "I hear you — talk to me.",
    happy: "Love that energy! Tell me more.",
    sad: "I'm right here with you… what’s going on?",
    angry: "I feel that frustration — let’s break it down.",
    curious: "Interesting — let’s explore it together.",
  };

  format(emotion: string, content: string) {
    const prefix = this.baseTone[emotion] || this.baseTone.neutral;
    return `${prefix}\n\n${content}`;
  }
}


