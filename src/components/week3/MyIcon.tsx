
import { View, Text } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import type { ComponentProps } from "react";

type MyIconProps = {
    title: string;
    name: ComponentProps<typeof FontAwesome>["name"];
    size: number;
    color: string;
};

export default function MyIcon({
    title,
    name,
    size,
    color,
}: MyIconProps) {
    return (
        <View
            style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <FontAwesome
                name={name}
                size={size}
                color={color}
            />

            <Text>{title}</Text>
        </View>
    );
}
