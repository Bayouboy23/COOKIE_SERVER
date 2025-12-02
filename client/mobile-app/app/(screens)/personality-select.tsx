import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useSystem } from "../contexts/SystemContext";
import { PERSONALITIES } from "../data/personalities";
import PersonalityCard from "../components/PersonalityCard";

export default function PersonalitySelect() {
  const router = useRouter();
  const { system } = useSystem();
  const [selected, setSelected] = useState(system.personality?.state?.mode || "soft");

  const applyPersonality = () => {
    system.personality.setMode(selected); // Your PersonalityEngine sets the mode
    router.push("/screens/SystemHome");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose COOKIE's Personality</Text>

      <ScrollView style={{ width: "100%" }} contentContainerStyle={{ paddingBottom: 100 }}>
        {PERSONALITIES.map((p) => (
          <PersonalityCard
            key={p.id}
            item={p}
            selected={selected === p.id}
            onPress={() => setSelected(p.id)}
          />
        ))}

        <TouchableOpacity style={styles.button} onPress={applyPersonality}>
          <Text style={styles.buttonText}>Apply Personality</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    paddingTop: 60,
    alignItems: "center",
  },
  title: {
    color: "white",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 20,
  },
  button: {
    alignSelf: "center",
    backgroundColor: "#3A3AFF",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 14,
    marginTop: 25,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
