import { useRouter } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import { indexStyles } from "../../styles/indexStyles";

export default function Home() {
  const router = useRouter();

  return (
    <View style={indexStyles.container}>
      <Text style={indexStyles.title}>main menu</Text>

      <CustomButton
        title="Go to Counter"
        onPress={() => router.push("/counter")}
      />

      <CustomButton
        title="Go to Profile"
        onPress={() => router.push("/profile")}
      />

      <CustomButton
        title="Go to Vertical List"
        onPress={() => router.push("/vertical")}
      />

      <CustomButton
        title="Go to Horizontal List"
        onPress={() => router.push("/horizontal")}
      />
    </View>
  );
}
