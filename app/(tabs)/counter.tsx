import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import { counterStyles } from "../../styles/counterStyles";

export default function CounterScreen() {
  const [count, setCount] = useState(0);
  const router = useRouter();

  return (
    <View style={counterStyles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={counterStyles.backBtn}
      >
        <Text style={counterStyles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={counterStyles.label}>Current Value:</Text>
      <Text style={counterStyles.counterValue}>{count}</Text>

      <CustomButton title="Increase" onPress={() => setCount(count + 1)} />
      <CustomButton title="Reset" onPress={() => setCount(0)} />
    </View>
  );
}
