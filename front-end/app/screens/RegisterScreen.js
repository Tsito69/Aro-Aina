import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";
import { colors } from "../constantes/colors";

export default function RegisterScreen({ navigation }) {
  const [nom, setNom] = useState("");
  const [taille, setTaille] = useState("");
  const [poids, setPoids] = useState("");
  const [sexe, setSexe] = useState("Homme");
  const [dateNaissance, setDateNaissance] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Ne montrer l’écran qu'une seule fois
  useEffect(() => {
    AsyncStorage.getItem("isRegistered").then((value) => {
      if (value === "true") {
        navigation.replace("Home"); // ou autre écran principal
      }
    });
  }, []);

  const handleSubmit = async () => {
    if (!nom || !taille || !poids) {
      Alert.alert("Erreur", "Veuillez fournir tous les champ svp", [
        { text: "OK", onPress: () => {} },
      ]);
      return;
    }
    if (taille < 140 || taille > 250) {
      Alert.alert("Taille non valide", "Veuillez corrige votre taille", [
        { text: "OK", onPress: () => {} },
      ]);
      return;
    }

    if (poids < 30 || poids > 200) {
      Alert.alert("Poids non valide", "Veuillez corrige votre poids", [
        { text: "OK", onPress: () => {} },
      ]);
      return;
    }

    const data = {
      nom,
      taille,
      poids,
      sexe,
      dateNaissance: dateNaissance.toISOString(),
    };

    await AsyncStorage.setItem("userData", JSON.stringify(data));
    await AsyncStorage.setItem("isRegistered", "true");

    navigation.replace("Home");
  };

  return (
    <View style={styles.container2}>
      <Text style={[styles.title, { color: colors.white }]}>
        Bienvenue sur AroAina
      </Text>
      <View style={styles.container}>
        <Text style={[styles.title, { fontSize: 20, textAlign: "left" }]}>
          {" "}
          Veuillez fournir ces infos :
        </Text>

        <TextInput
          placeholder="Nom"
          style={styles.input}
          value={nom}
          onChangeText={setNom}
        />

        <TextInput
          placeholder="Taille (cm)"
          keyboardType="numeric"
          style={styles.input}
          value={taille}
          onChangeText={setTaille}
          maxLength={3}
        />

        <TextInput
          placeholder="Poids (kg)"
          keyboardType="numeric"
          style={styles.input}
          value={poids}
          onChangeText={setPoids}
          maxLength={3}
        />

        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={styles.dateBtn}
        >
          <Text style={styles.dateText}>
            Date de naissance : {dateNaissance.toLocaleDateString()}
          </Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dateNaissance}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) setDateNaissance(selectedDate);
            }}
            maximumDate={new Date(2008, 11, 31)}
          />
        )}

        <View style={styles.pickerBox}>
          <Picker
            selectedValue={sexe}
            onValueChange={(item) => setSexe(item)}
            mode="dropdown"
          >
            <Picker.Item label="Homme" value="Homme" />
            <Picker.Item label="Femme" value="Femme" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Enregistrer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container2: {
    padding: 20,

    flex: 1,
    paddingTop: 50,
    backgroundColor: colors.vert,
    justifyContent: "center",
  },
  container: {
    borderRadius: 20,
    padding: 26,
    paddingVertical: 30,
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.vert,
    textAlign: "center",
    marginBottom: 24,
  },

  input: {
    backgroundColor: "#F2F2F2",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
    fontSize: 16,
  },
  dateBtn: {
    padding: 14,
    backgroundColor: "#E0F2F1",
    borderRadius: 10,
    marginBottom: 16,
  },
  dateText: {
    fontSize: 16,
    color: "#004D40",
  },
  pickerBox: {
    backgroundColor: "#F1F8E9",
    borderRadius: 10,
    marginBottom: 24,
  },
  button: {
    backgroundColor: colors.vert,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
});
