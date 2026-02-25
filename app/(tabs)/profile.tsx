import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { profileStyles } from "../../styles/profileStyles";

export default function ProfileScreen() {
  const router = useRouter();
  const [name, setName] = useState("Rasya");
  const [isEditing, setIsEditing] = useState(false);

  return (
    <View style={profileStyles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={profileStyles.backBtn}
      >
        <Text style={profileStyles.backText}>← Back</Text>
      </TouchableOpacity>

      <Image
        source={{ uri: "https://avatar.iran.liara.run/public/30" }}
        style={profileStyles.avatar}
      />

      {isEditing ? (
        <TextInput
          style={profileStyles.input}
          value={name}
          onChangeText={setName}
          autoFocus
          onBlur={() => setIsEditing(false)}
        />
      ) : (
        <Text style={profileStyles.name}>{name}</Text>
      )}

      <Text style={profileStyles.bio}>
        React Native Developer | Coffee Lover
      </Text>

      <TouchableOpacity
        style={profileStyles.editBtn}
        onPress={() => setIsEditing(!isEditing)}
      >
        <Text style={profileStyles.editBtnText}>
          {isEditing ? "Save Name" : "Edit Name"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
