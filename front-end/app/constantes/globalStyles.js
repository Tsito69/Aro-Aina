import { StyleSheet } from "react-native";
import { colors } from "./colors";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    paddingBottom: 80,
    marginTop: 100,
    margin: 3,
    backgroundColor: "#f0f4f8",
  },
  sectionTitle: {
    textTransform: "uppercase",
    fontWeight: "bold",
    color: colors.fullGray,
    margin: 16,
    marginBottom: 0,
  },
  header: {
    elevation: 2,
    alignItems: "center",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
    flexDirection: "row",
    width: "100%",
    backgroundColor: colors.vert,
    height: 100,
    paddingBottom: 16,
    paddingHorizontal: 15,
    justifyContent: "space-between",
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.white,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    margin: 20,
    position: "relative",
  },
  cardButton: {
    backgroundColor: "#d0f0e8",
    borderRadius: 16,
    padding: 20,
    margin: 12,
    marginTop: 8,
  },
  flexed: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: colors.vert,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  linkText: {
    fontSize: 16,
    color: "#00695c",
    fontStyle: "italic",
  },
  body: {
    backgroundColor: colors.vert,
  },
});

export default styles;
