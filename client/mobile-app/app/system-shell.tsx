// app/SystemShell.tsx
import React, { useEffect, useState } from "react";
import { View, StyleSheet, Animated } from "react-native";
import { COOKIE_SystemCore } from "../src/SystemCore";

export default function SystemShell({ children }) {
  const [veinsStyle, setVeinsStyle] = useState({});
  const [lensStyle, setLensStyle] = useState({});
  const holoOpacity = new Animated.Value(0.35);

  // Pull animated UI layers after boot
  useEffect(() => {
    if (COOKIE_SystemCore.ui.veins && COOKIE_SystemCore.ui.eyelens) {
      setVeinsStyle(COOKIE_SystemCore.ui.veins.getStyle());
      setLensStyle(COOKIE_SystemCore.ui.eyelens.getStyle());
    }

    // OS Holographic pulse loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(holoOpacity, { toValue: 0.55, duration: 1800, useNativeDriver: false }),
        Animated.timing(holoOpacity, { toValue: 0.25, duration: 1800, useNativeDriver: false })
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>

      {/* Global Holographic Glow */}
      <Animated.View
        style={[
          styles.holoLayer,
          { opacity: holoOpacity }
        ]}
      />

      {/* Neural Veins (global background) */}
      <Animated.View style={[styles.veinsLayer, veinsStyle]} />

      {/* EyeLens Aura */}
      <Animated.View style={[styles.lensLayer, lensStyle]} />

      {/* APP CONTENT */}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#05050a",
  },

  content: {
    flex: 1,
    zIndex: 10,
  },

  holoLayer: {
    position: "absolute",
    width: "160%",
    height: "160%",
    top: "-25%",
    left: "-20%",
    backgroundColor: "#4c39ff",
    borderRadius: 800,
    opacity: 0.35,
    filter: "blur(50px)",
  },

  veinsLayer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    opacity: 0.23,
  },

  lensLayer: {
    position: "absolute",
    alignSelf: "center",
    top: "20%",
    width: 380,
    height: 380,
    borderRadius: 190,
    opacity: 0.25,
  },
});
