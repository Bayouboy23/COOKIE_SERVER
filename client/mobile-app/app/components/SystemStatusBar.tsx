import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { useSystem } from "../contexts/SystemContext";

export default function SystemStatusBar() {
  const { mood, emotion, system } = useSystem();

  // Animated pulse for mood
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0, duration: 900, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  const moodColor = {
    calm: "#6C63FF",
    happy: "#4CFF6A",
    sad: "#5A6EFF",
    angry: "#FF4C4C",
    curious: "#FFD94C",
    neutral: "#888888",
  }[mood] || "#6C63FF";

  return (
    <Animated.View
      style={[
        styles.container,
        {
          borderColor: moodColor,
          shadowColor: moodColor,
          opacity: pulse.interpolate({
            inputRange: [0, 1],
            outputRange: [0.7, 1],
          }),
        },
      ]}
    >
      {/* LEFT SIDE: Mood + Emotion */}
      <View style={styles.left}>
        <Text style={styles.label}>Mood:</Text>
        <Text style={[styles.value, { color: moodColor }]}>{mood}</Text>

        <Text style={styles.label}>Emotion:</Text>
        <Text style={[styles.value, { color: "#fff" }]}>{emotion}</Text>
      </View>

      {/* RIGHT SIDE: System Core Status */}
      <View style={styles.right}>
        <Text style={styles.small}>AI Core: Online</Text>
        <Text style={styles.small}>
          Sound: {system.sound ? "Active" : "Off"}
        </Text>
        <Text style={styles.small}>
          Shaders: {system.shaders ? "Ready" : "Loading"}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "92%",
    height: 70,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: "#111",
    alignSelf: "center",
    marginTop: 40,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    alignItems: "center",
  },

  left: {
    flexDirection: "column",
  },

  right: {
    flexDirection: "column",
    alignItems: "flex-end",
  },

  label: {
    color: "#bbb",
    fontSize: 12,
  },

  value: {
    fontSize: 16,
    fontWeight: "700",
  },

  small: {
    color: "#999",
    fontSize: 12,
  },
});
