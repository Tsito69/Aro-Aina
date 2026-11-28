import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../constantes/colors";

const MessageBubble = ({ text, isUser }) => {
  return (
    <View
      style={[
        styles.bubbleContainer,
        isUser ? styles.userBubble : styles.aiBubble,
      ]}
    >
      <Text style={isUser ? styles.userText : styles.aiText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  bubbleContainer: {
    maxWidth: "80%",
    padding: 15,
    borderRadius: 20,
    marginVertical: 5,
  },
  userBubble: {
    backgroundColor: colors.vert,
    alignSelf: "flex-end",
    borderBottomRightRadius: 5,
  },
  aiBubble: {
    backgroundColor: colors.white,
    alignSelf: "flex-start",
    elevation: 2,
    borderBottomLeftRadius: 5,
  },
  userText: {
    color: colors.white,
    fontSize: 16,
  },
  aiText: {
    color: colors.black,
    fontSize: 16,
  },
});

export default MessageBubble;
