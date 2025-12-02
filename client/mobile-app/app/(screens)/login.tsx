import { View, Text, StyleSheet } from "react-native";

export default function Login() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Screen</Text>
      <Text style={styles.subtitle}>Rebuilt + Ready for logic later.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", backgroundColor: "black", padding: 20 },
  title: { color: "white", fontSize: 28, fontWeight: "600" },
  subtitle: { color: "#999", marginTop: 10 },
});
