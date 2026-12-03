
import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet
} from "react-native";

export default function Bmi() {

    const [weight, setWeight] = useState("70");
    const [height, setHeight] = useState("170");
    const [bmi, setBmi] = useState("24.22");
    const [status, setStatus] = useState("Normal");

    const calculateBMI = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height);

        if (!w || !h || w <= 0 || h <= 0) {
            setBmi("--");
            setStatus("Invalid input");
            return;
        }

        const result = w / ((h / 100) ** 2);

        setBmi(result.toFixed(2));

        if (result < 18.5) {
            setStatus("UNDERWEIGHT");
        } else if (result < 25) {
            setStatus("NORMAL");
        } else if (result < 30) {
            setStatus("OVERWEIGHT");
        } else if (result < 35) {
            setStatus("OBESE");
        } else {
            setStatus("EXTREMELY OBESE");
        }
    };

    return (
        <View style={styles.container}>

            {/* ชื่อและรหัสนักศึกษา */}
            <Text style={styles.name}>
                Wongsakorn Rujichai
            </Text>

            <Text style={styles.id}>
                67122420017
            </Text>

            {/* Weight */}
            <View style={styles.box}>
                <Text>Weight (kg.)</Text>
                <TextInput
                    placeholder="Input your Weight ..."
                    keyboardType="decimal-pad"
                    value={weight}
                    onChangeText={setWeight}
                />
            </View>

            {/* Height */}
            <View style={styles.box}>
                <Text>Height (cm.)</Text>
                <TextInput
                    placeholder="Input your Height ..."
                    keyboardType="decimal-pad"
                    value={height}
                    onChangeText={setHeight}
                />
            </View>

            {/* BMI และ Status */}
            <View style={styles.row}>
                <View style={styles.result}>
                    <Text style={styles.resultText}>
                        {bmi}
                    </Text>
                </View>

                <View style={styles.result}>
                    <Text style={styles.resultText}>
                        {status}
                    </Text>
                </View>
            </View>

            {/* Calculate Button */}
            <TouchableOpacity
                style={styles.button}
                onPress={calculateBMI}
            >
                <Text style={{ color: "white" }}>
                    CALCULATE
                </Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    name: {
        fontSize: 20,
        color: "#555",
        marginBottom: 2,
    },
    id: {
        fontSize: 20,
        color: "#555",
        marginBottom: 8,
    },
    box: {
        backgroundColor: "white",
        padding: 15,
        borderRadius: 8,
        height: 95,
        justifyContent: "center",
    },
    row: {
        flexDirection: "row",
        gap: 12,
    },
    result: {
        flex: 1,
        height: 95,
        backgroundColor: "white",
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },
    resultText: {
        fontSize: 18,
        textAlign: "center",
    },
    button: {
        backgroundColor: "#2196F3",
        padding: 12,
        alignItems: "center",
        borderRadius: 5,
    },
});
