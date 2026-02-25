import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { listStyles } from "../../styles/listStyles";

export default function HorizontalScreen() {
  const router = useRouter();

  const items = [
    { id: 1, title: "Beach", image: "https://picsum.photos/600/400?1" },
    { id: 2, title: "Mountain", image: "https://picsum.photos/600/400?2" },
    { id: 3, title: "City", image: "https://picsum.photos/600/400?3" },
    { id: 4, title: "Forest", image: "https://picsum.photos/600/400?4" },
    { id: 5, title: "Desert", image: "https://picsum.photos/600/400?5" },
    { id: 6, title: "Ocean", image: "https://picsum.photos/600/400?6" },
  ];

  return (
    <View style={listStyles.container}>
      {/* Back Button */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={listStyles.backButton}>← Back</Text>
      </TouchableOpacity>

      <Text style={listStyles.title}>Horizontal Gallery</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        snapToInterval={280}
        decelerationRate="fast"
        contentContainerStyle={{ paddingRight: 20 }}
      >
        {items.map((item) => (
          <View key={item.id} style={listStyles.cardHorizontal}>
            <Image
              source={{ uri: item.image }}
              style={listStyles.imageHorizontal}
            />
            <Text style={listStyles.cardText}>{item.title}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
