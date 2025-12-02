import React, { createContext, useContext, useState, useEffect } from "react";
import { COOKIE_SystemCore } from "../../src/SystemCore";

// ---- Types ----
interface CookieState {
  mood: string;
  emotion: string;
  lastMessage: string;
  initialized: boolean;
}

// ---- Default Values ----
const defaultState: CookieState = {
  mood: "neutral",
  emotion: "neutral",
  lastMessage: "",
  initialized: false,
};

// ---- Context ----
const CookieContext = createContext({
  state: defaultState,
  sendToAI: async (text: string) => {},
});

// ---- Provider ----
export function CookieProvider({ children }) {
  const [state, setState] = useState(defaultState);

  // Boot system once when app loads
  useEffect(() => {
    async function boot() {
      await COOKIE_SystemCore.initialize();
      setState((prev) => ({ ...prev, initialized: true }));
    }
    boot();
  }, []);

  // Main function: send text → get AI response → update global state
  async function sendToAI(text: string) {
    const result = await COOKIE_SystemCore.updateState(text);

    setState({
      mood: COOKIE_SystemCore.personality.state.currentMood,
      emotion: COOKIE_SystemCore.personality.state.emotion,
      lastMessage: result.message,
      initialized: true,
    });

    return result.message;
  }

  return (
    <CookieContext.Provider value={{ state, sendToAI }}>
      {children}
    </CookieContext.Provider>
  );
}

// ---- Hook for easy usage ----
export function useCookie() {
  return useContext(CookieContext);
}
