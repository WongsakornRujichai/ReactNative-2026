
import { Text, View } from "react-native";

export default function Section4() {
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
        Hotel Description
      </Text>

      <Text style={{ fontSize: 13, color: "#555" }}>
        218 Austen Mountain, consectetur adipiscing, sed eiusmod tempor
        incididunt ut labore et dolore
      </Text>
    </View>
  );
}
