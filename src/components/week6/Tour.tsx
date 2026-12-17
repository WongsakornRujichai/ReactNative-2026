
import React from "react";
import {
    ScrollView,
    Text,
    View,
    Image,
    ViewStyle,
} from "react-native";

type TourProps = {
    style?: ViewStyle;
};

export default function Tour(props: TourProps) {
    return (
        <View style={props.style}>

            <Text style={{ fontSize: 20 }}>
                Tour
            </Text>

            <Text style={{ color: "grey", marginVertical: 10 }}>
                Let find out what most interesting things
            </Text>

            <ScrollView horizontal={true}>

                <View style={{ flexDirection: "row" }}>

                    {/* ลบ TourItem ออก เพราะจะนำไปใช้ในงานถัดไป
                    <TourItem />
                    <TourItem />
                    <TourItem />
                    */}

                    {/* รายการที่ 1 */}
                    <View style={{ marginRight: 10 }}>
                        <Image
                            style={{
                                width: 200,
                                height: 150,
                                borderRadius: 10,
                            }}
                            source={{
                                uri: "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/all/trip-1.jpg",
                            }}
                        />

                        <View style={{
                            marginTop: -30,
                            height: 30,
                            width: 200,
                            paddingHorizontal: 10,
                            backgroundColor: "black",
                            opacity: 0.5,
                            borderBottomLeftRadius: 10,
                            borderBottomRightRadius: 10,
                        }}>
                            <Text style={{ fontSize: 20, color: "white" }}>
                                Tour in Somewhere
                            </Text>
                        </View>
                    </View>

                    {/* รายการที่ 2 */}
                    <View style={{ marginRight: 10 }}>
                        <Image
                            style={{
                                width: 200,
                                height: 150,
                                borderRadius: 10,
                            }}
                            source={{
                                uri: "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/all/trip-1.jpg",
                            }}
                        />

                        <View style={{
                            marginTop: -30,
                            height: 30,
                            width: 200,
                            paddingHorizontal: 10,
                            backgroundColor: "black",
                            opacity: 0.5,
                            borderBottomLeftRadius: 10,
                            borderBottomRightRadius: 10,
                        }}>
                            <Text style={{ fontSize: 20, color: "white" }}>
                                Tour in Somewhere
                            </Text>
                        </View>
                    </View>

                    {/* รายการที่ 3 */}
                    <View style={{ marginRight: 10 }}>
                        <Image
                            style={{
                                width: 200,
                                height: 150,
                                borderRadius: 10,
                            }}
                            source={{
                                uri: "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/all/trip-1.jpg",
                            }}
                        />

                        <View style={{
                            marginTop: -30,
                            height: 30,
                            width: 200,
                            paddingHorizontal: 10,
                            backgroundColor: "black",
                            opacity: 0.5,
                            borderBottomLeftRadius: 10,
                            borderBottomRightRadius: 10,
                        }}>
                            <Text style={{ fontSize: 20, color: "white" }}>
                                Tour in Somewhere
                            </Text>
                        </View>
                    </View>

                </View>
            </ScrollView>
        </View>
    );
}
