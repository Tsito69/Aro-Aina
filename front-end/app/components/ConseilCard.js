import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const THEME_COLOR = "#00997A";
const RED_COLOR = "#E63946";

export default function ConseilCard({ conseil, onNext, isFav, onToggleFav }) {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="leaf-outline" size={24} color={THEME_COLOR} />
        <Text style={styles.title}>Conseil du jour</Text>
      </View>

      {/* Corps du texte */}
      <Text style={styles.conseilText}>{conseil}</Text>

      {/* Bas de la carte */}
      <View style={styles.footer}>
        <Pressable onPress={onToggleFav} style={styles.favBtn} hitSlop={10}>
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={22}
            color={RED_COLOR}
          />
          <Text style={styles.favText}>Favoris</Text>
        </Pressable>

        <TouchableOpacity onPress={onNext} style={styles.nextBtn}>
          <Text style={styles.nextText}>Autres</Text>
          <Ionicons name="chevron-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    margin: 20,

    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    borderColor: "#f1f1f1",
    borderWidth: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: THEME_COLOR,
  },
  conseilText: {
    fontSize: 15.5,
    color: "#333",
    marginBottom: 20,
    height: 50,
    paddingHorizontal: 2,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  favBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  favText: {
    fontSize: 14,
    fontWeight: "500",
    color: RED_COLOR,
  },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME_COLOR,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    gap: 5,
  },
  nextText: {
    fontSize: 14,
    color: "#fff",
    fontWeight: "600",
  },
});
