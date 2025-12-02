// ==== COOKIE OS — SystemCore v3.1 ====
// Lead Engineer Build — FIXED PATHS
// Boot Order: AI → UI → Sound → Shaders

// --- CORE AI SYSTEMS ---
import { CookieBrain } from "./ai/CookieBrain";
import { GrowthEngine } from "./ai/age/GrowthEngine";
import { PersonalityEngine } from "./ai/PersonalityEngine";

// --- SOUND ENGINE ---
import { useSoundEngine } from "./sound/useSoundEngine";

// --- UI EFFECTS ---
import { NeuralVeins } from "./ui/NeuralVeins";
import { EyeLens } from "./ui/EyeLens";

// --- SHADERS (corrected path: ./shaders/) ---
import { loadRippleShader } from "./shaders/RippleShader";
import { loadFieldShader } from "./shaders/QuantumField";
import { loadDistortionShader } from "./shaders/QuantumDistortion";

export class SystemCore {
  // CORE AI
  brain = new CookieBrain();
  personality = new PersonalityEngine();
  growth = new GrowthEngine();

  // SOUND CORE
  sound = useSoundEngine();

  // SHADER SLOTS
  shaders = {
    ripple: null as any,
    field: null as any,
    distortion: null as any,
  };

  // UI VFX
  ui = {
    veins: null as any,
    eyelens: null as any,
  };

  constructor() {
    // Home.tsx will call initialize()
  }

  // ---- PUBLIC INITIALIZER (Home.tsx calls this) ----
  async initialize() {
    await this.initAI();
    await this.initUI();
    await this.initSound();
    await this.initShaders();
    return true;
  }

  // ---- BOOT STEPS ----
  async initAI() {
    return true; // CookieBrain is instant
  }

  async initUI() {
    this.ui.veins = new NeuralVeins();
    this.ui.eyelens = new EyeLens();
  }

  async initSound() {
    this.sound.playMood("neutral");
  }

  async initShaders() {
    try {
      this.shaders.ripple = await loadRippleShader();
      this.shaders.field = await loadFieldShader();
      this.shaders.distortion = await loadDistortionShader();
    } catch (err) {
      console.warn("Shader load failed:", err);
    }
  }

  // ---- MAIN AI PIPE ----
  async updateState(text: string) {
    const aiResult = await this.brain.process(text);

    const personalityState = this.personality.adjustTone(aiResult.emotion);
    this.growth.update(personalityState);

    this.sound.playMood(personalityState.currentMood);

    return {
      message: aiResult.message,
      emotion: aiResult.emotion,
      memory: aiResult.memory,
    };
  }
}

// GLOBAL SINGLETON
export const COOKIE_SystemCore = new SystemCore();
