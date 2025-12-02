import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSystem } from "./contexts/SystemContext";
import SystemStatusBar from "./components/SystemStatusBar";
import NeuralVeins from "./components/NeuralVeins";
import EyeLens from "./components/EyeLens";

export default function SystemHome() {
  const router = useRouter();
  const { mood, emotion } = useSystem();

  return (
    <View style={styles.container}>

      {/* BACKGROUND ANIMATED LAYERS */}
      <NeuralVeins />
      <EyeLens />

      {/* TOP STATUS BAR */}
      <SystemStatusBar />

      {/* OS MAIN PANEL */}
      <View style={styles.circle}>
        <Text style={styles.title}>COOKIE OS</Text>

        <Text style={styles.info}>Mood: {mood}</Text>
        <Text style={styles.info}>Emotion: {emotion}</Text>

        <TouchableOpacity
          style={styles.chatButton}
          onPress={() => router.push("/screens/Chat")}
        >
          <Text style={styles.chatText}>Open AI Chat</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000009",
    justifyContent: "flex-start",
    alignItems: "center",
  },

  circle: {
    marginTop: 90,
    width: 330,
    height: 330,
    borderRadius: 165,
    backgroundColor: "rgba(50,40,130,0.55)",
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(5px)",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 15,
  },

  info: {
    color: "#ddd",
    fontSize: 18,
    marginBottom: 6,
  },

  chatButton: {
    marginTop: 30,
    backgroundColor: "#5533ff",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },

  chatText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});










