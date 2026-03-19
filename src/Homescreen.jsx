import { Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import AllItems from './screens/AllItems'
import LowStock from './screens/Lowstock'
import CreateScreen from './screens/CreateScreen'

const Homescreen = () => {
    const [data, setdata] = useState([
        { id: 1, name: "Wheat", stock: 10, unit: "kg" },
        { id: 2, name: "Rice", stock: 18, unit: "kg" },
        { id: 3, name: "Basmati Rice", stock: 23, unit: "kg" },
        { id: 4, name: "Pulse", stock: 19, unit: "kg" },
        { id: 5, name: "Corn", stock: 16, unit: "kg" },
    ])
    const [view, setview] = useState(0)

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dashboard</Text>
            <View style={styles.buttonContainer}>
                <Pressable style={[styles.button, view === 0 ? { backgroundColor: "#e48888" } : null]} onPress={() => setview(0)}>
                    <Text style={[styles.btnText, view === 0 ? { color: "#ffffff" } : null]}>All Items</Text>
                </Pressable>
                <Pressable style={[styles.button, view === 1 ? { backgroundColor: "#e48888" } : null]} onPress={() => setview(1)}>
                    <Text style={[styles.btnText, view === 1 ? { color: "#ffffff" } : null]}>Low Stock</Text>
                </Pressable>
                <Pressable style={[styles.button, view === 2 ? { backgroundColor: "#e48888" } : null]} onPress={() => setview(2)}>
                    <Text style={[styles.btnText, view === 2 ? { color: "#ffffff" } : null]}>Create</Text>
                </Pressable>
            </View>
            {view === 0 && <AllItems data={data} />}
            {view === 1 && <LowStock data={data.filter((item) => item.stock < 20)} />}
            {view === 2 && <CreateScreen data={data} setdata={setdata}/>}
        </View>
    )
}

export default Homescreen

const styles = StyleSheet.create({
    container: {
        width: "100%",
        height: "100%",
        backgroundColor: "#ffffff",
        padding: "3%",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#333",
    },
    buttonContainer: {
        flexDirection: "row",
        gap: 10,
        paddingVertical: 10,
    },
    button: {
        borderWidth: 1,
        borderRadius: 50,
        paddingHorizontal: 10,
        paddingVertical: 3.9,
        borderColor: "red",
        backgroundColor: "#dadada"
    },
    btnText: {
        fontSize: 12,
        color: "red",
    }
})