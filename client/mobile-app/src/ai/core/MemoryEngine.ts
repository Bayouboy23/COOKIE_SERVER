export class MemoryEngine {
  private history: { user: string; bot: string; emotion: string; time: number }[] = [];
  private maxMemory = 20; // keep recent memory tight for performance

  add(userText: string, botReply: string, emotion: string) {
    this.history.push({
      user: userText,
      bot: botReply,
      emotion,
      time: Date.now(),
    });

    if (this.history.length > this.maxMemory) {
      this.history.shift(); // remove oldest
    }
  }

  getRecent() {
    return this.history.slice(-10);
  }

  getLastUserMessage() {
    return this.history.length ? this.history[this.history.length - 1].user : null;
  }
}
