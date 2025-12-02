import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useSystem } from "./contexts/SystemContext";
import SystemStatusBar from "./components/SystemStatusBar";

export default function Home() {
  const router = useRouter();
  const { initialized } = useSystem();

  // Boot screen while OS loads
  if (!initialized) {
    return (
      <View style={styles.bootContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.bootText}>BOOTING COOKIE OS…</Text>
        <Text style={styles.bootSub}>
          Initializing AI Core · UI Systems · Neural Veins · Shaders
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SystemStatusBar />

      <Text style={styles.title}>COOKIE OS</Text>
      <Text style={styles.subtitle}>AI System Online</Text>

      {/* 🔥 FIXED ROUTES (expo-router syntax) */}
<TouchableOpacity onPress={() => router.push("/Chat")}>
  <Text style={styles.buttonText}>Enter Chat</Text>
</TouchableOpacity>

<TouchableOpacity onPress={() => router.push("/SystemHome")}>
  <Text style={styles.buttonText}>System Home</Text>
</TouchableOpacity>


    </View>
  );
}

// ----------------------------------------------------------

const styles = StyleSheet.create({
  bootContainer: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  bootText: {
    color: "white",
    fontSize: 22,
    marginTop: 20,
    fontWeight: "600",
  },

  bootSub: {
    color: "#777",
    fontSize: 14,
    marginTop: 10,
    textAlign: "center",
  },

  container: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  title: {
    color: "white",
    fontSize: 36,
    fontWeight: "800",
  },

  subtitle: {
    color: "#777",
    fontSize: 18,
    marginTop: 6,
  },

  button: {
    marginTop: 40,
    backgroundColor: "#3A3AFF",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 14,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});



