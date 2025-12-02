// app/src/ai/avatar/AvatarStateEngine.ts

export type EmotionState =
  | "happy"
  | "laughing"
  | "curious"
  | "playful"
  | "confused"
  | "shocked"
  | "crying"
  | "stressed"
  | "overwhelmed"
  | "sleepy"
  | "sleeping"
  | "supportive"
  | "proud"
  | "error"
  | "offline"
  | "personalitymode"
  | "neutral";

export type SystemState = "normal" | "offline" | "error" | "processing" | "success";

interface AvatarStateConfig {
  emotion: EmotionState;
  system: SystemState;
  intensity: number;         // 0–100
  decayRate: number;         // how fast emotion returns to neutral
  lastUpdate: number;
}

class AvatarStateEngine {
  private state: AvatarStateConfig = {
    emotion: "neutral",
    system: "normal",
    intensity: 10,
    decayRate: 4,
    lastUpdate: Date.now(),
  };

  // 🔥 Set or force emotion immediately
  setEmotion(emotion: EmotionState, intensity = 60) {
    this.state.emotion = emotion;
    this.state.intensity = intensity;
    this.state.lastUpdate = Date.now();
  }

  // ⚡ Pulse emotion briefly (excited moments, user wins, new info)
  pulseEmotion(emotion: EmotionState, strength = 30) {
    if (strength > this.state.intensity) {
      this.state.emotion = emotion;
      this.state.intensity = strength;
    }
    this.state.lastUpdate = Date.now();
  }

  // 🔥 System mode overrides emotion visuals
  setSystemState(system: SystemState) {
    this.state.system = system;

    if (system === "offline")      this.setEmotion("offline", 90);
    if (system === "error")        this.setEmotion("error", 95);
    if (system === "processing")   this.setEmotion("curious", 70);
    if (system === "success")      this.setEmotion("proud", 85);
  }

  // 🧠 natural decay — returns avatar to neutral over time
  update() {
    const elapsed = (Date.now() - this.state.lastUpdate) / 1000;

    if (elapsed > 2 && this.state.intensity > 5) {
      this.state.intensity -= this.state.decayRate;
      if (this.state.intensity < 25)   this.state.emotion = "neutral";
    }
  }

  // 🔥 Return current PNG filename for UI renderer
  getAvatarImageName() {
    if (this.state.system === "offline") return "avatar_offline.png";
    if (this.state.system === "error")   return "avatar_error.png";

    const map: Record<EmotionState,string> = {
      happy: "avatar_happy.png",
      laughing: "avatar_laughing.png",
      curious: "avatar_curious.png",
      playful: "avatar_playful.png",
      confused: "avatar_confused.png",
      shocked: "avatar_shocked.png",
      crying: "avatar_crying.png",
      stressed: "avatar_stressed.png",
      overwhelmed: "avatar_overwhelmed.png",
      supportive: "avatar_supportive.png",
      sleepy: "avatar_sleepy.png",
      sleeping: "avatar_sleeping.png",
      proud: "avatar_proud.png",
      personalitymode: "avatar_personalitymode.png",
      error: "avatar_error.png",
      offline: "avatar_offline.png",
      neutral: "avatar_default.png",
    };

    return map[this.state.emotion] ?? "avatar_default.png";
  }
}

export const CookieAvatarEngine = new AvatarStateEngine();
