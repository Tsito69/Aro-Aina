import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BoutonPharmaciesProches({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.title}>Pharmacies proches</Text>

      <View style={styles.row}>
        <Ionicons name="medkit-outline" size={36} color="#38b000" />
        <View style={styles.info}>
          <Text style={styles.nom}>Pharmacie St-Michel</Text>
          <Text style={styles.adresse}>Analakely</Text>
        </View>
      </View>

      <View style={styles.separator} />

      <View style={styles.row}>
        <Ionicons name="medkit-outline" size={36} color="#38b000" />
        <View style={styles.info}>
          <Text style={styles.nom}>Pharmacie Betongolo</Text>
          <Text style={styles.adresse}>Antananarivo</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  button: {
    backgroundColor: "#e9f5ec",
    padding: 18,
    borderRadius: 16,
    margin: 20,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1b4332",
    marginBottom: 12,
  },
  row: {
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
    color: "#1a1a1a",
  },
  adresse: {
    fontSize: 13,
    color: "#555",
  },
  separator: {
    height: 1,
    backgroundColor: "#c7e4c0",
    marginVertical: 8,
    borderRadius: 2,
  },
});
