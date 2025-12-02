import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function PersonalityCard({ item, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.card,
        { borderColor: item.color },
        selected && { backgroundColor: item.color + "22" },
      ]}
    >
      <Text style={[styles.title, { color: item.color }]}>{item.name}</Text>
      <Text style={styles.desc}>{item.description}</Text>

      {selected && <Text style={[styles.selected]}>SELECTED</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "90%",
    padding: 16,
    backgroundColor: "#101015",
    borderRadius: 14,
    borderWidth: 2,
    marginBottom: 20,
    alignSelf: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  desc: {
    marginTop: 6,
    color: "#ccc",
  },
  selected: {
    marginTop: 10,
    color: "white",
    fontSize: 14,
    fontWeight: "700",
  },
});
