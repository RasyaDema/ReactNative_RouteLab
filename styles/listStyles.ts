import { StyleSheet } from "react-native";
import { Colors } from "./colors";

export const listStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginLeft: 20,
    marginBottom: 20,
    color: Colors.text,
  },
  backButton: {
    fontSize: 18,
    color: Colors.primary,
    marginLeft: 20,
    marginBottom: 10,
  },
  // Horizontal Styles
  cardHorizontal: {
    width: 260,
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginLeft: 20,
    marginRight: 0,
    overflow: "hidden",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  imageHorizontal: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  cardText: {
    fontSize: 18,
    fontWeight: "600",
    padding: 10,
    color: Colors.text,
  },
});
