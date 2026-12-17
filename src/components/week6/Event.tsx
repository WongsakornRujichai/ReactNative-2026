
import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    Image,
    FlatList,
} from "react-native";

export default function Event(props: any) {

    const [events, setEvents] = useState<any[]>([]);

    // Networking
    useEffect(() => {
        fetch("https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json")
            .then(response => response.json())
            .then(data => setEvents(data))
            .catch(error => console.log(error));
    }, []);

    return (
        <View style={props.style}>

            <Text style={{ fontSize: 20 }}>
                Up Coming Events
            </Text>

            <Text style={{
                color: "grey",
                marginVertical: 10
            }}>
                What's the Worst That Could Happen
            </Text>

            <FlatList
                horizontal={true}
                data={events}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}

                renderItem={({ item, index }) => {

                    console.log(item, index, item.uri);

                    return (
                        <View style={{
                            marginRight: 10,
                            width: 220
                        }}>

                            <Image
                                style={{
                                    width: 220,
                                    height: 110,
                                    borderTopLeftRadius: 10,
                                    borderTopRightRadius: 10,
                                }}
                                source={{ uri: item.uri }}
                            />

                            <View style={{
                                flexDirection: "row",
                                borderBottomLeftRadius: 10,
                                borderBottomRightRadius: 10,
                                borderWidth: 1,
                                borderColor: "#cccccc",
                            }}>

                                <View style={{ padding: 8 }}>

                                    <Text style={{
                                        fontSize: 12,
                                        color: "red",
                                        textAlign: "center"
                                    }}>
                                        {item.month}
                                    </Text>

                                    <Text style={{
                                        fontSize: 12,
                                        color: "grey",
                                        textAlign: "center"
                                    }}>
                                        {item.date}
                                    </Text>

                                </View>

                                <View style={{
                                    padding: 8,
                                    flex: 1
                                }}>

                                    <Text style={{
                                        fontSize: 12,
                                        color: "black"
                                    }}>
                                        {item.title}
                                    </Text>

                                    <Text style={{
                                        fontSize: 9,
                                        color: "grey"
                                    }}>
                                        {item.datetime}
                                    </Text>

                                    <Text style={{
                                        fontSize: 10,
                                        color: "grey"
                                    }}>
                                        {item.place}
                                    </Text>

                                </View>

                            </View>

                        </View>
                    );
                }}
            />

        </View>
    );
}
