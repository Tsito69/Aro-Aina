import React, { useState, useCallback, useEffect, useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback, // On importe SafeAreaView
} from "react-native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";
import { getAiResponse } from "../../services/api";
import styled from "../constantes/globalStyles";
import MessageBubble from "../components/MessageBulbe";
import ScreenHeader from "../components/ScreenHeader";
import { colors } from "../constantes/colors";
import { getConseilToday } from "../data/conseilDB";

import AsyncStorage from "@react-native-async-storage/async-storage";
import TypingIndicator from "../components/TypingIndicator";

const ChatScreen = ({ navigation }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [conseil, setConseil] = useState("");
  const [nom, setNom] = useState(null);

  useEffect(() => {
    setConseiJl(getConseilToday);
    async function loadUserData() {
      try {
        const userDataJSON = await AsyncStorage.getItem("userData");
        if (userDataJSON) {
          const userData = JSON.parse(userDataJSON);
          setNom(userData.nom || null);
        }
      } catch (e) {
        console.error("Erreur récupération userData", e);
      }
    }

    loadUserData();
  }, []);

  const handleSend = useCallback(async () => {
    if (inputText.trim().length === 0 || isLoading) return;

    const userMessage = {
      id: Date.now().toString(),
      text: inputText.trim(),
      from: "user",
    };
    setIsLoading(true);
    setMessages((prevMessages) => [userMessage, ...prevMessages]);
    setInputText("");
    setShowIntro(false);

    try {
      const aiText = await getAiResponse(userMessage.text);
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        from: "ai",
      };
      setMessages((prevMessages) => [aiMessage, ...prevMessages]);
    } catch (error) {
      console.error(
        "Erreur lors de la récupération de la réponse de l'IA :",
        error
      );
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: "Désolé, une erreur est survenue.",
        from: "ai",
      };
      setMessages((prevMessages) => [errorMessage, ...prevMessages]);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, isLoading]);

  const renderList = () => (
    <View style={styles.listContainer}>
      {showIntro && (
        <View>
          <Text
            style={{
              fontSize: 30,
              marginTop: "80%",
              marginBottom: 20,
              fontWeight: "700",
              marginHorizontal: "auto",
            }}
          >
            Bonjour{" "}
            <Text style={{ color: colors.vert, textTransform: "capitalize" }}>
              {nom}
            </Text>
          </Text>
          <View style={[styled.card, { paddingTop: 10, padding: 8 }]}>
            <Ionicons
              name="bulb"
              size={30}
              color={colors.jaune}
              style={{
                position: "absolute",
                left: 8,
                top: "50%",
                transform: [{ translateY: "-20%" }],
              }}
            />
            <Text style={[styled.title, { marginBottom: 5, paddingLeft: 40 }]}>
              Conseil du jour
            </Text>
            <Text
              style={[
                styled.text,
                {
                  margin: 0,
                  padding: 0,
                  paddingHorizontal: 40,
                },
              ]}
            >
              {conseil}
            </Text>
          </View>
        </View>
      )}
      <FlatList
        data={messages}
        renderItem={({ item }) => (
          <MessageBubble text={item.text} isUser={item.from === "user"} />
        )}
        keyExtractor={(item) => item.id}
        style={styles.messageList}
        contentContainerStyle={styles.messageListContent}
        inverted
      />
      {isLoading && <TypingIndicator />}
    </View>
  );

  return (
    <SafeAreaView style={[styles.safeArea, styles.body]}>
      <ScreenHeader
        title={"Aro Aina"}
        iconName={"chevron-back"}
        iconPressHandler={() => navigation.goBack()}
      />
      <KeyboardAvoidingView
        style={styles.keyboardAvoidingContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        {/* Le conteneur principal utilise maintenant flexbox pour positionner ses enfants */}

        {renderList()}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Écris ton message..."
            placeholderTextColor="#999"
            multiline
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              {
                backgroundColor: isLoading ? "#ccc" : colors.vert,
              },
            ]}
            onPress={handleSend}
            disabled={isLoading}
          >
            <Ionicons name="send" size={25} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  keyboardAvoidingContainer: {
    flex: 1,
  },
  mainContainer: {
    marginTop: 120,
    backgroundColor: "#f0f4f8",
    justifyContent: "space-between",
  },
  listContainer: {
    flex: 1,
  },
  messageList: {
    paddingHorizontal: 16,
    marginTop: 100,
  },
  messageListContent: {
    paddingTop: 10,
  },
  inputContainer: {
    marginBottom: 8,
    flexDirection: "row",
    marginHorizontal: 16,
    alignItems: "center",
    borderRadius: 16,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: colors.white,
    marginRight: 8,
    maxHeight: 120,
  },
  sendButton: {
    backgroundColor: colors.vert,
    borderRadius: 25,

    width: 45,
    height: 45,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default ChatScreen;
