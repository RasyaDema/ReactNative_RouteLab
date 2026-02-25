import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { verticalStyles } from "../../styles/verticalStyles";

export default function VerticalScreen() {
  const router = useRouter();
  const data = Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    title: `Item Ke-${i + 1}`,
    desc: "Deskripsi singkat item ini.",
    img: `https://picsum.photos/200/200?sig=${i}`,
  }));

  return (
    <View style={verticalStyles.container}>
      <TouchableOpacity
        onPress={() => router.back()}
        style={verticalStyles.backBtn}
      >
        <Text style={verticalStyles.backText}>← Back</Text>
      </TouchableOpacity>
      <Text style={verticalStyles.title}>Vertical List</Text>

      <ScrollView contentContainerStyle={verticalStyles.scrollContent}>
        {data.map((item) => (
          <View key={item.id} style={verticalStyles.card}>
            <Image source={{ uri: item.img }} style={verticalStyles.image} />
            <View style={verticalStyles.info}>
              <Text style={verticalStyles.cardTitle}>{item.title}</Text>
              <Text style={verticalStyles.cardDesc}>{item.desc}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
