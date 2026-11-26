

import { Image, Text, View } from "react-native";

export default function Section7() {
  return (
    <View style={{ padding: 15 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        Room Type
      </Text>

      <View style={{ flexDirection: "row" }}>
        <Image
          style={{ width: 80, height: 100, borderRadius: 10 }}
          source={require("../../../assets/week3/room-8.jpg")}
        />

        <View style={{ paddingLeft: 12, justifyContent: "space-between" }}>
          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
            Standard Twin Room
          </Text>

          <View>
            <Text style={{ fontSize: 18, fontWeight: "bold", color: "#e5634d" }}>
              $399.99
            </Text>

            <Text style={{ fontSize: 12, color: "#4a90e2" }}>
              Hurry Up! This is your last room!
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
