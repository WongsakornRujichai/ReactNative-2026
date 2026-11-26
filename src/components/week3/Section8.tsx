
import { Button, Text, View } from "react-native";

export default function Section8() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 15,
        borderTopWidth: 1,
        borderColor: "#e0e0e0",
      }}
    >
      <View>
        <Text style={{ fontSize: 12, color: "gray" }}>Price</Text>
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "#e5634d" }}>
          $399.99
        </Text>
        <Text style={{ fontSize: 12, color: "gray" }}>AVG/Night</Text>
      </View>

      <View>
        <Button
          title="Book Now"
          color="#e5634d"
          onPress={() => {}}
        />
      </View>
    </View>
  );
}
