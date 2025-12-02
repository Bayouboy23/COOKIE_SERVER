import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";
import { useSystem } from "../contexts/SystemContext";

export default function NeuralVeins() {
  const { mood } = useSystem();

  // Animated pulse
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1800, useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0, duration: 1800, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  // Color palette by mood
  const moodColor = {
    calm: "#3A3AFF",
    happy: "#42ff87",
    sad: "#4c6cff",
    angry: "#ff4d4d",
    curious: "#ffdd55",
    neutral: "#7f7f9c",
  }[mood] || "#3A3AFF";

  return (
    <Animated.View
      style={[
        styles.veins,
        {
          backgroundColor: moodColor,
          opacity: pulse.interpolate({
            inputRange: [0, 1],
            outputRange: [0.08, 0.25],
          }),
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  veins: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },
});
