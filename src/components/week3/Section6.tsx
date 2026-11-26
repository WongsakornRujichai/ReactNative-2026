
import { Image, Text, View } from "react-native";

export default function Section6() {
  return (
    <View
      style={{
        padding: 15,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: "#e0e0e0",
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 5 }}>
        Locations
      </Text>

      <Text style={{ fontSize: 13, color: "#555", marginBottom: 10 }}>
        218 Austen Mountain, consectetur adipiscing, sed do eiusmod tempor
        incididunt ut labore et...
      </Text>

      <View style={{ flexDirection: "row" }}>
        <Image
          style={{
            flex: 1,
            width: "100%",
            resizeMode: "cover",
            aspectRatio: 16 / 6,
          }}
          source={require("../../../assets/week3/map.jpg")}
        />
      </View>
    </View>
  );
}
