import { View, Text, StyleSheet } from "react-native";

export default function SettingsOS() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>
        COOKIE OS settings screen — ready for rebuild.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "black", padding: 20 },
  title: { color: "white", fontSize: 28, fontWeight: "600" },
  subtitle: { color: "#999", marginTop: 10 },
});
