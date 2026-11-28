import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Pressable,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import styles from "../constantes/globalStyles";
import ScreenHeader from "../components/ScreenHeader";
import { colors } from "../constantes/colors";
import { Ionicons } from "@expo/vector-icons";
import IMC from "../components/IMC";
import { nextConseil, getConseilToday } from "../data/conseilDB";
import BoutonDocteursProches from "../components/BouttonProche";
import BoutonPharmaciesProches from "../components/BouttonPharmacie";
import ConseilCard from "../components/ConseilCard";

export default function HomeScreen({ navigation }) {
  const [fav, setFav] = useState(false);
  const [currentConseil, setCurrentConseil] = useState(getConseilToday);
  const [poids, setPoids] = useState(null);
  const [taille, setTaille] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const userDataJSON = await AsyncStorage.getItem("userData");
        if (userDataJSON) {
          const userData = JSON.parse(userDataJSON);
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
    loadData();
  }, []);

  return (
    <SafeAreaView>
      <ScreenHeader
        title={"Aro Aina"}
        iconName={"menu"}
        withAccount={true}
        secondIconPressHandler={() => navigation.navigate("Account")}
      />
      <ScrollView style={styles.body}>
        <View style={[styles.container, { borderRadius: 8 }]}>
          {/*----------- Section1 --------------*/}
          <Text style={styles.sectionTitle}>principal</Text>
          {/* Conseil du jour */}

          <ConseilCard
            conseil={currentConseil}
            onNext={() => {
              let nouvConseil = nextConseil;
              currentConseil == nouvConseil
                ? setCurrentConseil(nextConseil)
                : setCurrentConseil(nouvConseil);
              setFav(false);
            }}
            onToggleFav={() => setFav(!fav)}
            isFav={fav}
          />

          {/* Rappel Médicament */}
          <TouchableOpacity
            style={styles.cardButton}
            onPress={() => navigation.navigate("IndisponiblePage")}
          >
            <Text style={styles.title}>
              <Ionicons name="alarm-outline" size={20} /> Rappel Médicament
            </Text>
            <Text style={styles.linkText}>
              Ajouter ou consulter vos rappels
            </Text>
          </TouchableOpacity>
          {/*----------- IMC --------------*/}
          <Text style={styles.sectionTitle}>Indice de masse corporelle</Text>
          <IMC poids={poids} taille={taille} navigation={navigation} />
          {/*----------- Section2 --------------*/}
          <Text style={styles.sectionTitle}>renseignement</Text>
          <BoutonPharmaciesProches
            onPress={() => navigation.navigate("IndisponiblePage")}
          />
          <BoutonDocteursProches
            onPress={() => navigation.navigate("IndisponiblePage")}
          />
        </View>
      </ScrollView>

      {/* Chat message */}
      <TouchableOpacity
        style={styled.chat}
        activeOpacity={0.6}
        onPress={() => {
          navigation.navigate("Chat");
        }}
      >
        <Ionicons
          name="chatbubble-ellipses-outline"
          size={40}
          color={colors.white}
        />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styled = StyleSheet.create({
  rbButton: {
    position: "absolute",
    bottom: 8,
    borderRadius: 5,
    right: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  fav: {
    position: "absolute",
    justifyContent: "center",
    bottom: 10,
    left: 30,
  },
  chat: {
    position: "absolute",
    padding: 10,
    bottom: 50,
    right: 30,
    backgroundColor: colors.vert,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: colors.black,
    borderRadius: 30,
  },
});
