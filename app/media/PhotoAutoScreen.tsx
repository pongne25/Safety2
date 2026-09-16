import { View, Text, StyleSheet } from "react-native";

export default function PhotoAutoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Photo automatique</Text>
      <Text style={styles.text}>
        Ici la caméra s'ouvrira après le choix d'un contact.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },
  text: {
    color: "#CBD5E1",
    textAlign: "center",
    fontSize: 16,
  },
});