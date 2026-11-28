import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ScreenHeader from "../components/ScreenHeader";
import { colors } from "../constantes/colors";

const getInterpretation = (imc) => {
  if (imc < 18.5) return "Insuffisance pondérale";
  if (imc < 25) return "Poids normal";
  if (imc < 30) return "Surpoids";
  return "Obésité";
};

export default function IMCScreen({ navigation }) {
  const [poids, setPoids] = useState("");
  const [taille, setTaille] = useState("");
  const [result, setResult] = useState(null);

  const calculerIMC = () => {
    const t = parseFloat(taille) / 100;
    const p = parseFloat(poids);
    if (!t || !p) return;
    const imc = p / (t * t);
    setResult(imc.toFixed(2));
  };

  return (
    <>
      <ScreenHeader
        title={"Calcule IMC"}
        iconName={"chevron-back"}
        iconPressHandler={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Text style={styles.title}>Calcul de l'IMC</Text>

        <TextInput
          placeholder="Taille en cm"
          keyboardType="numeric"
          value={taille}
          onChangeText={setTaille}
          style={styles.input}
          maxLength={3}
          placeholderTextColor="#888"
        />

        <TextInput
          placeholder="Poids en kg"
          keyboardType="numeric"
          value={poids}
          onChangeText={setPoids}
          maxLength={3}
          style={styles.input}
          placeholderTextColor="#888"
        />

        <TouchableOpacity style={styles.button} onPress={calculerIMC}>
          <Ionicons name="calculator-outline" size={24} color="#fff" />
          <Text style={styles.buttonText}>Calculer</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>Ton IMC est : {result}</Text>
            <Text style={styles.interpretationText}>
              {getInterpretation(result)}
            </Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.vert,
    textAlign: "center",
    marginBottom: 32,
  },
  input: {
    backgroundColor: "#F2F2F2",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    fontSize: 16,
    color: "#333",
  },
  button: {
    flexDirection: "row",
    backgroundColor: colors.vert,
    padding: 16,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    marginLeft: 8,
    fontWeight: "600",
  },
  resultBox: {
    marginTop: 32,
    backgroundColor: "#E8F5E9",
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#A5D6A7",
  },
  resultText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2E7D32",
    textAlign: "center",
  },
  interpretationText: {
    marginTop: 10,
    textAlign: "center",
    color: "#388E3C",
    fontSize: 16,
  },
});
