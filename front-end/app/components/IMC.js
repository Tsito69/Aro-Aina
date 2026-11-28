import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";

import { FontAwesome } from "@expo/vector-icons";
import { colors } from "../constantes/colors";
import caracteristiques from "../data/dataIMC";

const getIMCStatus = (imc) => {
  if (imc < 18.5)
    return {
      label: "Maigreur",
      color: "#3498db",
      icon: "frown-o",
    };
  if (imc < 25)
    return {
      label: "Corpulence Normal",
      color: "#2ecc71",
      icon: "smile-o",
    };
  if (imc < 30)
    return {
      label: "Surpoids",
      color: "#f1c40f",
      icon: "meh-o",
    };
  return { label: "Obésité", color: "#e74c3c", icon: "frown-o" };
};

function IMC({ poids, taille, navigation }) {
  const [showModal, setShowModal] = useState(false);
  let imc = poids / taille ** 2;
  const { label, color, icon } = getIMCStatus(imc);

  return (
    <Pressable
      style={[
        styles.card,
        {
          shadowColor: color,
        },
      ]}
      onPress={() => navigation.navigate("IMCScreen")}
    >
      <TouchableOpacity
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        style={styles.information}
        onPress={() => setShowModal(true)}
      >
        <Text style={{ fontSize: 14, color: colors.fullGray }}>info</Text>
      </TouchableOpacity>
      <FontAwesome
        name={icon}
        size={30}
        color={color}
        style={{ marginBottom: 8 }}
      />
      <Text style={styles.title}>Indice IMC</Text>
      <View style={styles.row}>
        <Text style={[styles.imcValue, { color }]}>{Math.round(imc, 0)}</Text>

        <Text style={styles.info}>
          {"  "}
          Poids : {poids} kg {"\n"}Taille : {taille} m
        </Text>
      </View>
      <Text style={[styles.statusLabel, { color: color }]}>{label}</Text>
      <View style={styles.barContainer}>
        <View
          style={[
            styles.bar,
            { width: `${(imc / 40) * 100}%`, backgroundColor: color },
          ]}
        />
      </View>

      {/* info modal */}
      <Modal
        animationType="slide"
        visible={showModal}
        transparent
        onRequestClose={() => setShowModal(false)}
        style={styles.modal}
      >
        <View style={styles.centered}>
          <View style={styles.modalCard}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
                margin: "auto",
                paddingBottom: 2,
                borderBottomWidth: 2,
              }}
            >
              Infos :
            </Text>
            <View style={styles.caracteristiques}>
              <View style={[styles.row, { marginTop: 2 }]}>
                <FontAwesome
                  name={caracteristiques[0].icon}
                  size={30}
                  color={caracteristiques[0].color}
                />
                <Text>{`IMC < 18`}</Text>
                <Text
                  style={{
                    color: colors.white,
                    padding: 10,

                    borderRadius: 8,
                    backgroundColor: caracteristiques[0].color,
                    fontWeight: "bold",
                    width: 80,
                    textAlign: "center",
                  }}
                >
                  {caracteristiques[0].label}
                </Text>
              </View>
              <View style={[styles.row, { marginTop: 2 }]}>
                <FontAwesome
                  name={caracteristiques[1].icon}
                  size={30}
                  color={caracteristiques[1].color}
                />
                <Text>{`IMC < 25`}</Text>
                <Text
                  style={{
                    color: colors.white,
                    fontWeight: "bold",
                    width: 80,
                    textAlign: "center",

                    borderRadius: 8,
                    padding: 10,
                    backgroundColor: caracteristiques[1].color,
                  }}
                >
                  {caracteristiques[1].label}
                </Text>
              </View>
              <View style={[styles.row, { marginTop: 2 }]}>
                <FontAwesome
                  name={caracteristiques[2].icon}
                  size={30}
                  color={caracteristiques[2].color}
                />
                <Text>{`IMC < 30`}</Text>
                <Text
                  style={{
                    color: colors.white,
                    borderRadius: 8,
                    padding: 10,
                    fontWeight: "bold",
                    width: 80,
                    textAlign: "center",
                    backgroundColor: caracteristiques[2].color,
                  }}
                >
                  {caracteristiques[2].label}
                </Text>
              </View>
              <View style={[styles.row, { marginTop: 2 }]}>
                <FontAwesome
                  name={caracteristiques[3].icon}
                  size={30}
                  color={caracteristiques[3].color}
                />
                <Text>{`IMC > 30`}</Text>
                <Text
                  style={{
                    borderRadius: 8,
                    color: colors.white,
                    padding: 10,
                    backgroundColor: caracteristiques[3].color,
                    fontWeight: "bold",
                    width: 80,
                    textAlign: "center",
                  }}
                >
                  {caracteristiques[3].label}
                </Text>
              </View>
            </View>
            <Pressable
              style={{
                padding: 9,
                borderWidth: 2,
                margin: "auto",
                borderColor: colors.fullGray,
              }}
              onPress={() => setShowModal(false)}
            >
              <Text
                style={{
                  textTransform: "uppercase",
                  fontSize: 12,
                  color: colors.fullGray,
                }}
              >
                Fermer
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  caracteristiques: {
    margin: 16,
    marginVertical: 24,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000c7",
    zIndex: 1,
  },
  modalCard: {
    width: 300,
    height: "auto",
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    margin: 20,
    position: "relative",
    shadowRadius: 8,
    elevation: 7,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    position: "absolute",
    right: "25%",
    top: 20,
    transform: "translateX(-50%)",
  },
  imcValue: {
    fontSize: 48,
    fontWeight: "bold",
    paddingLeft: 16,
  },
  statusLabel: {
    fontSize: 16,
    marginVertical: 4,
    marginHorizontal: "auto",
    fontWeight: "600",
    color: "#333",
  },
  barContainer: {
    height: 10,
    width: "100%",
    backgroundColor: "#eee",
    borderRadius: 5,
    overflow: "hidden",
    marginVertical: 8,
  },
  bar: {
    height: "100%",
    borderRadius: 5,
  },
  info: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
    textAlign: "center",
    zIndex: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
  },
  information: {
    position: "absolute",
    right: 20,
    top: 20,
    zIndex: 1,
  },
});

export default IMC;
