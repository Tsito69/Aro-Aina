import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  Button,
} from "react-native";
import React, { useEffect, useState } from "react";
import { colors } from "../constantes/colors";
import styles from "../constantes/globalStyles";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ScreenHeader from "../components/ScreenHeader";
import { Ionicons } from "@expo/vector-icons";

function calculerAge(dateNaissance) {
  const aujourdHui = new Date();
  const naissance = new Date(dateNaissance);

  let age = aujourdHui.getFullYear() - naissance.getFullYear();

  const moisDiff = aujourdHui.getMonth() - naissance.getMonth();
  const jourDiff = aujourdHui.getDate() - naissance.getDate();

  if (moisDiff < 0 || (moisDiff === 0 && jourDiff < 0)) {
    age--;
  }
  console.log(dateNaissance);

  return age;
}

function AccountScreen({ navigation }) {
  const [nom, setNom] = useState(null);
  const [poids, setPoids] = useState(null);
  const [anniversaire, setAnniversaire] = useState(null);
  const [genre, setGenre] = useState(null);
  const [taille, setTaille] = useState(null);

  useEffect(() => {
    async function loadUserData() {
      try {
        const userDataJSON = await AsyncStorage.getItem("userData");
        if (userDataJSON) {
          const userData = JSON.parse(userDataJSON);
          setNom(userData.nom || null);
          setGenre(userData.sexe || null);
          setAnniversaire(userData.dateNaissance || null);
          const poidsInt = userData.poids ? parseInt(userData.poids, 10) : null;
          const tailleFloat = userData.taille
            ? parseFloat(userData.taille) / 100
            : null;
          setPoids(poidsInt);
          setTaille(tailleFloat);
        }
      } catch (e) {
        console.error("Erreur récupération userData", e);
      }
    }

    loadUserData();
  }, []);
  return (
    <View>
      <ScreenHeader
        title={"Information sur moi"}
        iconName={"chevron-back"}
        iconPressHandler={() => navigation.goBack()}
      />
      <ScrollView style={styles.container}>
        {/* Tableau de bord */}

        <View style={[styles.card, { marginTop: "15%" }]}>
          <Ionicons name="person" size={36} style={styled.personIcon} />
          <Text style={styled.name}>{nom}</Text>
          <Text style={styled.age}>
            {`${genre} | ${calculerAge(anniversaire)} ans`}
          </Text>

          <View style={{ marginVertical: 10, marginBottom: 2 }}>
            <Line label={"Poids"} value={poids} />
            <Line label={"Taille"} value={taille} />
            <Line label={"IMC actuelle"} value={(poids / taille).toFixed(2)} />
          </View>
        </View>

        <View style={styled.row}>
          <ButtonOption
            btnColor={colors.vert}
            iconName={"person"}
            title={"Information de base"}
            description={"Modifier vos info de base"}
            pressHandler={() => navigation.navigate("InfoBase")}
          />
          <ButtonOption
            btnColor={colors.red}
            iconName={"medkit"}
            title={"Urgence medical"}
            description={"Ajouter ou modifier vos antecedant medical"}
            pressHandler={() => {
              navigation.navigate("IndisponiblePage"),
                console.log(calculerAge("2000-06-15")); // Résultat attendu : 25 (en juin 2025)
            }}
          />
        </View>
        <Button
          title="Réinitialiser  Aro Aina"
          onPress={async () => {
            await AsyncStorage.clear();
            alert("Donnee effacee !");
          }}
        />
      </ScrollView>
    </View>
  );
}

function ButtonOption({
  btnColor,
  iconName,
  title,
  description,
  pressHandler,
}) {
  return (
    <Pressable
      style={[styled.option, { backgroundColor: btnColor }]}
      android_ripple={{ color: colors.gray }}
      onPress={pressHandler}
    >
      <Ionicons
        name={iconName}
        color={colors.white}
        size={30}
        style={{ marginVertical: 8 }}
      />
      <Text style={styled.bTitle}>{title}</Text>
      <Text style={styled.description}>{description}</Text>
    </Pressable>
  );
}

function Line({ label, value }) {
  return (
    <View style={styled.line}>
      <Text style={styled.label}>{label}</Text>
      <Text style={styled.text}>{value}</Text>
    </View>
  );
}

const styled = StyleSheet.create({
  listText: {
    padding: 5,
    borderRadius: 16,
    backgroundColor: colors.bleu,
    zIndex: 1,
    color: colors.white,
  },
  personIcon: {
    position: "absolute",
    right: 16,
    top: 16,
    padding: 12,
    backgroundColor: colors.gray,
    color: colors.white,
    borderRadius: 64,
  },
  bTitle: {
    color: colors.white,
    marginVertical: 4,
    fontWeight: "800",
  },
  description: {
    color: "#d9d9d9",
  },
  row: {
    marginVertical: 16,
    flexDirection: "row",
  },
  option: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    margin: 4,
    backgroundColor: colors.white,
  },
  name: {
    textTransform: "capitalize",
    fontSize: 35,
  },
  age: {
    color: colors.gray,
  },
  line: {
    marginVertical: 8,
  },
  label: {
    fontSize: 13,
    color: colors.fullGray,
  },
  text: {
    fontSize: 16.5,
    paddingLeft: 2,
  },
});

export default AccountScreen;
