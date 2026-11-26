

import { View } from "react-native";
import MyIcon from "./MyIcon";

export default function Section5() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-around",
        paddingVertical: 15,
      }}
    >
      <MyIcon title="wifi" name="wifi" size={26} color="#4a90e2" />
      <MyIcon title="coffee" name="coffee" size={26} color="#4a90e2" />
      <MyIcon title="bath" name="bath" size={26} color="#4a90e2" />
      <MyIcon title="car" name="car" size={26} color="#4a90e2" />
      <MyIcon title="paw" name="paw" size={26} color="#4a90e2" />
    </View>
  );
}
