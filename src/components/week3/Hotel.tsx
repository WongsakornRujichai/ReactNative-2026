
import { Image, Text, View } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export default function Hotel() {
  return (
    <View style={{ flex: 1, padding: 15 }}>

      {/* รูปภาพโรงแรม */}
      <View style={{ flexDirection: "row" }}>
        <Image
          source={require("../../assets/week3/room-1.jpg")}
          style={{
            flex: 1,
            width: "100%",
            aspectRatio: 16 / 9,
            borderRadius: 15,
          }}
          resizeMode="cover"
        />
      </View>

      {/* Location */}
      <View
        style={{
          flexDirection: "row",
          marginTop: 10,
          alignItems: "center",
        }}
      >
        <FontAwesome
          name="map-marker"
          size={20}
          color="#e5634d"
        />
        <Text
          style={{
            fontSize: 16,
            color: "#999",
            marginLeft: 10,
          }}
        >
          553 Cislason Radial
        </Text>
      </View>

      {/* Hotel Name */}
      <View style={{ marginTop: 10 }}>
        <Text style={{ fontSize: 24, fontWeight: "bold" }}>
          Boston Hotel
        </Text>
      </View>

      {/* Rating and Reviews */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginTop: 15,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <FontAwesome name="star" size={18} color="#ffc107" />
          <FontAwesome name="star" size={18} color="#ffc107" />
          <FontAwesome name="star" size={18} color="#ffc107" />
          <FontAwesome name="star" size={18} color="#ffc107" />
          <FontAwesome name="star-half" size={18} color="#ffc107" />
        </View>

        <View>
          <Text style={{ color: "#999", fontSize: 14 }}>
            100 Reviews
          </Text>
        </View>
      </View>

      {/* Price */}
      <View style={{ marginTop: 15 }}>
        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#e5634d",
          }}
        >
          $125
        </Text>
      </View>

    </View>
  );
}
