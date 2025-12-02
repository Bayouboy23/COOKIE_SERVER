import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";
import { useSystem } from "../contexts/SystemContext";

export default function EyeLens() {
  const { emotion } = useSystem();

  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 300, useNativeDriver: false }),
      Animated.timing(pulse, { toValue: 0, duration: 300, useNativeDriver: false }),
    ]).start();
  }, [emotion]);

  const emotionColor = {
    happy: "#5cff84",
    sad: "#708cff",
    angry: "#ff3c3c",
    curious: "#ffe066",
    neutral: "#dbdbdb",
  }[emotion] || "#dbdbdb";

  return (
    <Animated.View
      style={[
        styles.lens,
        {
          backgroundColor: emotionColor,
          opacity: pulse.interpolate({
            inputRange: [0, 1],
            outputRange: [0.15, 0.35],
          }),
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  lens: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    alignSelf: "center",
    top: "20%",
  },
});
