import { View, Text, StyleSheet } from "react-native";

export default function AvatarBuilder() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Avatar Builder</Text>
      <Text style={styles.subtitle}>We'll restore moods + afro cookie style.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "black", padding: 20 },
  title: { color: "white", fontSize: 28, fontWeight: "600" },
  subtitle: { color: "#999", marginTop: 10 },
});
