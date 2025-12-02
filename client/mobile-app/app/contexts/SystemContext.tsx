import React, { createContext, useContext, useEffect, useState } from "react";
import { COOKIE_SystemCore } from "../../src/SystemCore";

// -------------------------------
// SYSTEM CONTEXT SHAPE
// -------------------------------
type SystemContextType = {
  initialized: boolean;
  mood: string;
  emotion: string;
  sendToAI: (text: string) => Promise<any>;
  system: any; // exposes SystemCore object if needed
};

// -------------------------------
// CREATE CONTEXT
// -------------------------------
const SystemContext = createContext<SystemContextType | undefined>(undefined);

// -------------------------------
// PROVIDER COMPONENT
// -------------------------------
export function SystemProvider({ children }: { children: React.ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  const [mood, setMood] = useState("calm");
  const [emotion, setEmotion] = useState("neutral");

  useEffect(() => {
    bootSystem();
  }, []);

  async function bootSystem() {
    try {
      await COOKIE_SystemCore.initialize();
      setInitialized(true);
    } catch (err) {
      console.warn("COOKIE OS Boot Error:", err);
    }
  }

  // Main AI interaction
  async function sendToAI(text: string) {
    const response = await COOKIE_SystemCore.updateState(text);

    // Update global emotional state
    setEmotion(response.emotion);
    setMood(COOKIE_SystemCore?.personality?.state?.currentMood || "calm");

    return response;
  }

  return (
    <SystemContext.Provider
      value={{
        initialized,
        mood,
        emotion,
        sendToAI,
        system: COOKIE_SystemCore,
      }}
    >
      {children}
    </SystemContext.Provider>
  );
}

// -------------------------------
// HOOK FOR EASY ACCESS
// -------------------------------
export function useSystem() {
  const ctx = useContext(SystemContext);
  if (!ctx) {
    throw new Error("useSystem must be used inside a <SystemProvider>");
  }
  return ctx;
}

