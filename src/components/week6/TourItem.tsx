import { StatusBar } from "expo-status-bar";
import React from "react";
import {
    View,
    Image,
    Text,
    Dimensions,
} from "react-native";

export default function TourItem(props: any) {
    return (
        <View style={{ marginRight: 10 }}>

            <Image
                style={{
                    width: 200,
                    height: 150,
                    borderRadius: 10,
                }}
                source={{ uri: props.item.uri }}
            />

            <View
                style={{
                    marginTop: -30,
                    height: 30,
                    width: 200,
                    paddingHorizontal: 10,
                    justifyContent: "center",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    borderBottomLeftRadius: 10,
                    borderBottomRightRadius: 10,
                }}
            >
                <Text
                    style={{
                        fontSize: 16,
                        color: "white",
                    }}
                >
                    {props.item.title}
                </Text>
            </View>

        </View>
    );
}
