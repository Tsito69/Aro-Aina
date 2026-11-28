import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BoutonDocteursProches({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.title}>Docteurs proches</Text>

      <View style={styles.doctorRow}>
        <Ionicons name="person-circle-outline" size={40} color="#4a90e2" />
        <View style={styles.info}>
          <Text style={styles.nom}>Dr Aina</Text>
          <Text style={styles.specialite}>Généraliste</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.doctorRow}>
        <Ionicons name="person-circle-outline" size={40} color="#4a90e2" />
        <View style={styles.info}>
          <Text style={styles.nom}>Dr Benja</Text>
          <Text style={styles.specialite}>Cardiologue</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  button: {
    backgroundColor: "#f2f4f7",
    padding: 18,
    borderRadius: 16,
    margin: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 12,
  },
  doctorRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  info: {
    marginLeft: 12,
  },
  nom: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  specialite: {
    fontSize: 13,
    color: "#666",
  },
  separator: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 8,
    borderRadius: 2,
  },
});
