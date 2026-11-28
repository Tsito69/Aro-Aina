import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { colors } from "../constantes/colors";

function Ligne({ label, value }) {
  return (
    <Pressable style={styled.ligne} android_ripple={{ color: colors.gray }}>
      <Text style={styled.label}>{label}</Text>
      <View style={styled.property}>
        <Text style={{ color: colors.fullGray }}>{value}</Text>
        <Ionicons name={"chevron-forward"} size={25} color={colors.gray} />
      </View>
    </Pressable>
  );
}

const styled = StyleSheet.create({
  ligne: {
    padding: 16,
    paddingHorizontal: 22,
    marginVertical: 4,
  },
  property: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    right: 16,
    flexDirection: "row",
    top: "50%",
  },
  label: {
    fontSize: 18,
    textAlignVertical: "center",
    textTransform: "capitalize",
  },
});
export default Ligne;
