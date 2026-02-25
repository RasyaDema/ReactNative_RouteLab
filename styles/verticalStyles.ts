import { StyleSheet } from "react-native";
import { Colors } from "./colors";

export const verticalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  backBtn: {
    marginTop: 50,
    marginLeft: 20,
  },
  backText: {
    fontSize: 18,
    color: Colors.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: Colors.text,
  },
  scrollContent: {
    padding: 20,
  },
  card: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    marginBottom: 15,
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 80,
    height: 80,
  },
  info: {
    padding: 10,
    justifyContent: "center",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.text,
  },
  cardDesc: {
    color: Colors.gray,
  },
});
