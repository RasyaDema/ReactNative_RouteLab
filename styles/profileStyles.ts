import { StyleSheet } from "react-native";
import { Colors } from "./colors";

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: "center",
    paddingTop: 100,
  },
  backBtn: {
    position: "absolute",
    top: 50,
    left: 20,
  },
  backText: {
    fontSize: 18,
    color: Colors.primary,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 4,
    borderColor: Colors.primary,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
  },
  bio: {
    fontSize: 16,
    color: Colors.gray,
    marginTop: 10,
    paddingHorizontal: 40,
    textAlign: "center",
    lineHeight: 22,
  },
  input: {
    fontSize: 24,
    fontWeight: "bold",
    borderBottomWidth: 2,
    borderColor: Colors.primary,
    width: "80%",
    textAlign: "center",
    color: Colors.text,
  },
  editBtn: {
    marginTop: 30,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: Colors.background,
  },
  editBtnText: {
    color: Colors.primary,
    fontWeight: "600",
  },
});
