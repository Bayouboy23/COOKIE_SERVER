import { Audio } from "expo-av";

const soundFiles = {
  calm: require("../../app/assets/sounds/calm_hum.mp3"),
  focused: require("../../app/assets/sounds/focus_hum.mp3"),
  uplifted: require("../../app/assets/sounds/motivated_pulse.mp3"),
  tense: require("../../app/assets/sounds/stress_signal.mp3"),
  low: require("../../app/assets/sounds/overwhelm_low_rumble.mp3"),
};

export function useSoundEngine() {
  const sounds = {
    calm: null as Audio.Sound | null,
    focused: null as Audio.Sound | null,
    uplifted: null as Audio.Sound | null,
    tense: null as Audio.Sound | null,
    low: null as Audio.Sound | null,
  };

  async function loadSound(key: keyof typeof soundFiles) {
    try {
      const { sound } = await Audio.Sound.createAsync(soundFiles[key]);
      return sound;
    } catch (err) {
      console.warn(`Failed to load sound: ${key}`, err);
      return null;
    }
  }

  async function ensureLoaded() {
    for (const key of Object.keys(soundFiles) as Array<
      keyof typeof soundFiles
    >) {
      if (!sounds[key]) {
        sounds[key] = await loadSound(key);
      }
    }
  }

  async function playMood(mood: string) {
    await ensureLoaded();

    try {
      // Stop all currently playing sounds
      for (const key of Object.keys(sounds) as Array<
        keyof typeof sounds
      >) {
        const s = sounds[key];
        if (s) await s.stopAsync().catch(() => {});
      }

      // Play the correct sound
      switch (mood) {
        case "calm":
          return await sounds.calm?.playAsync();
        case "focused":
          return await sounds.focused?.playAsync();
        case "uplifted":
          return await sounds.uplifted?.playAsync();
        case "tense":
          return await sounds.tense?.playAsync();
        case "low":
          return await sounds.low?.playAsync();
        default:
          return;
      }
    } catch (err) {
      console.warn("playMood error", err);
    }
  }

  return { playMood };
}

