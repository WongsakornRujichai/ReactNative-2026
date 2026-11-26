
import { FontAwesome } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function Section2() {
    return (
        <View
            style={{
                marginTop: -25,
                marginHorizontal: 20,
                padding: 15,
                borderRadius: 10,
                backgroundColor: "#f5f5f5",
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                shadowRadius: 4,
                elevation: 4,
            }}
        >
            <Text style={{ fontSize: 20, fontWeight: "bold", textAlign: "center" }}>
                Hilton San Francisco
            </Text>

            <View style={{ flexDirection: "row", justifyContent: "center", marginVertical: 8 }}>
                <FontAwesome name="star" size={16} color="orange" />
                <FontAwesome name="star" size={16} color="orange" />
                <FontAwesome name="star" size={16} color="orange" />
                <FontAwesome name="star" size={16} color="orange" />
                <FontAwesome name="star-half-empty" size={16} color="orange" />
            </View>

            <Text style={{ fontSize: 12, color: "gray", textAlign: "center" }}>
                Facilities provided may range from a modest quality mattress in a small room to large sites
            </Text>
        </View>
    );
}
