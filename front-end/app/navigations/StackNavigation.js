import React, { useEffect, useState } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Écrans
import HomeScreen from "../screens/HomeScreen";
import ChatScreen from "../screens/ChatScreen";
import AccountScreen from "../screens/AccountScreen";
import InfoDeBase from "../screens/InfodeBase";
import IMCScreen from "../screens/IMCScreen";
import RegisterScreen from "../screens/RegisterScreen";
import IndisponiblePage from "../screens/IndisponiblePage";

const Stack = createStackNavigator();

function forSlideWithGreenCurtain({ current, layouts }) {
  return {
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
    overlayStyle: {
      // overlay vert qui glisse en même temps
      backgroundColor: "rgba(67, 160, 71, 0.8)", // vert semi-transparent
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
  };
}

function StackNavigation() {
  const [isRegistered, setIsRegistered] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem("isRegistered").then((value) => {
      setIsRegistered(value === "true");
    });
  }, []);

  if (isRegistered === null) return null;

  return (
    <Stack.Navigator
      screenOptions={{
        header: () => null,
        animation: "slide_from_right",
        cardStyleInterpolator: forSlideWithGreenCurtain,
        cardOverlayEnabled: true,
      }}
      initialRouteName={isRegistered ? "Home" : "Register"}
      // important pour overlayStyle
    >
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={{ animation: "fade" }}
      />
      <Stack.Screen name="Account" component={AccountScreen} />
      <Stack.Screen name="InfoBase" component={InfoDeBase} />
      <Stack.Screen name="IMCScreen" component={IMCScreen} />
      <Stack.Screen name="IndisponiblePage" component={IndisponiblePage} />
    </Stack.Navigator>
  );
}

export default StackNavigation;
