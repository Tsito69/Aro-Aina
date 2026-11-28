import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { colors } from "../constantes/colors";

function TypingIndicator() {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animatedDot = (dot, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot, {
            toValue: -5,
            duration: 300,
            useNativeDriver: true,
            delay,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };
    animatedDot(dot1, 0);
    animatedDot(dot2, 150);
    animatedDot(dot1, 300);
  }, []);

  return (
    <View style={styled.cont}>
      <Animated.View
        style={[styled.dot, { transform: [{ translateY: dot1 }] }]}
      />
      <Animated.View
        style={[styled.dot, { transform: [{ translateY: dot2 }] }]}
      />
      <Animated.View
        style={[styled.dot, { transform: [{ translateY: dot3 }] }]}
      />
    </View>
  );
}

const styled = StyleSheet.create({
  cont: {
    flexDirection: "row",
    gap: 5,
    padding: 16,
    alignItems: "center",
    backgroundColor: colors.gray,
    borderRadius: 16,
    alignSelf: "flex-start",
    marginLeft: 16,
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.fullGray,
  },
});

export default TypingIndicator;
