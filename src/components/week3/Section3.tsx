
import { Text, View } from "react-native";

export default function Section3() {
    return (
        <View style={{ flexDirection: "row", alignItems: "center", padding: 15 }}>
            <View
                style={{
                    height: 50,
                    width: 50,
                    borderRadius: 25,
                    backgroundColor: "#e5634d",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <Text style={{ fontSize: 18, color: "white", fontWeight: "bold" }}>9.5</Text>
            </View>

            <View style={{ paddingLeft: 12 }}>
                <Text style={{ fontSize: 18, color: "#e5634d", fontWeight: "bold" }}>
                    Excellent
                </Text>
                <Text style={{ color: "gray", fontSize: 13 }}>
                    See 801 reviews
                </Text>
            </View>
        </View>
    );
}
