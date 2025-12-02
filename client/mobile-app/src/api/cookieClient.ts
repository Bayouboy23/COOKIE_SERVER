import type { InteractionRequest, InteractionResponse } from "../../../shared/types/cookie";

// 🔥 Auto-detect correct LAN IP for physical devices
// Expo provides Constants.manifest2 OR expo-constants fallback
import Constants from "expo-constants";

function getBaseUrl() {
  // Expo on device must use LAN IP, not localhost
  const debuggerHost = Constants.expoConfig?.hostUri;

  if (!debuggerHost) {
    // fallback if Expo metadata unavailable
    return "http://localhost:4000";
  }

  const lanIP = debuggerHost.split(":")[0];
  return `http://${lanIP}:4000`;
}

const BASE_URL = getBaseUrl();

export async function sendInteraction(
  payload: InteractionRequest
): Promise<InteractionResponse> {
  try {
    const res = await fetch(`${BASE_URL}/api/interaction`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Backend error: ${res.status}`);
    }

    return res.json();
  } catch (err) {
    console.log("❌ Interaction Error:", err);
    throw err;
  }
}

