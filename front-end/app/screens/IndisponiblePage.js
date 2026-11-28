import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
export default function IndisponiblePage({ navigation }) {
  return (
    <View style={styles.container}>
      <Ionicons name="cube-outline" size={100} color="#4A90E2" />
      <Text style={styles.title}>{"Page non disponible  "}</Text>
      <Text style={styles.message}>
        Vous verriez une verion plus complete et ameliorer en 2.0
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f7ff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#2c3e50",
    textAlign: "center",
    marginTop: 20,
  },
  message: {
    fontSize: 16,
    color: "#7f8c8d",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },
  button: {
    marginTop: 30,
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    shadowColor: "#4A90E2",
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 18,
  },
});
