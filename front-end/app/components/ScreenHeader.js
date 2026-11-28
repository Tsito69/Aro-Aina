import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import styles from "../constantes/globalStyles";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../constantes/colors";
function ScreenHeader({
  title,
  bgc,
  iconName,
  iconPressHandler,
  withAccount,
  secondIconPressHandler,
}) {
  return (
    <View
      style={[
        styles.header,
        { alignItems: "flex-end", backgroundColor: bgc ?? colors.vert },
      ]}
    >
      {withAccount === true ? (
        <Image
          source={require("../../assets/ispm.jpg")}
          style={{
            width: 50,
            height: 50,
            borderRadius: 30,
            position: "absolute",
            bottom: 8,
            left: 16,
          }}
          resizeMode="stretch"
        />
      ) : (
        <TouchableOpacity
          onPress={iconPressHandler}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ position: "absolute", bottom: 14, left: 13 }}
        >
          <Ionicons name={iconName} size={30} style={{ color: colors.white }} />
        </TouchableOpacity>
      )}
      <Text style={[styles.screenTitle, { marginHorizontal: "auto" }]}>
        {title}
      </Text>

      {withAccount === true ? (
        <Account onPressHandler={secondIconPressHandler} />
      ) : (
        <View />
      )}
    </View>
  );
}

function Account({ onPressHandler }) {
  return (
    <TouchableOpacity
      onPress={onPressHandler}
      activeOpacity={0.7}
      style={styled.account}
    >
      {/* Modifier au input image de l'user*/}
      <Ionicons name="person-outline" size={15} color={colors.white} />
      <Text style={{ color: colors.white }}>Moi</Text>
    </TouchableOpacity>
  );
}

const styled = StyleSheet.create({
  img: {
    height: 30,
    borderRadius: 13,
    width: 30,
    borderWidth: 1,
  },

  account: {
    flexDirection: "row",
    padding: 5,
    borderWidth: 1,
    borderColor: colors.white,
    borderRadius: 3,
    alignItems: "center",
    gap: 5,
    position: "absolute",
    right: 13,
    bottom: 14,
  },
});

export default ScreenHeader;
