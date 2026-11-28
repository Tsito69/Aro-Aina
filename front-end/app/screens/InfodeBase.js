import { View } from "react-native";

import ScreenHeader from "../components/ScreenHeader";
import styles from "../constantes/globalStyles";
import Ligne from "../components/Ligne";

function InfoDeBase({ navigation }) {
  return (
    <View>
      <ScreenHeader
        title={"Modifier information"}
        iconName={"chevron-back"}
        iconPressHandler={() => navigation.goBack()}
      />
      <View
        style={[
          styles.container,
          { paddingHorizontal: 0, marginHorizontal: 0 },
        ]}
      >
        <Ligne label={"Sexe"} value={"Homme"} />
        <Ligne label={"poids"} value={100} />
      </View>
    </View>
  );
}

export default InfoDeBase;
