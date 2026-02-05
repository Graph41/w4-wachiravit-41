import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useState, useEffect } from "react";

export default function Home() {
  const [text, setText] = useState("")
  const [fruit, setFruit] = useState("")

  useEffect(() => {
    loadFruit()
  }, [])

  async function saveFruit() {
    await AsyncStorage.setItem("fruit", text)
    setFruit(text)
    setText("")
  }

  async function loadFruit() {
    const data = await AsyncStorage.getItem("fruit")
    if (data != "") {
      setFruit(data!.toString())
    }
  }

  async function removeFruit() {
    await AsyncStorage.removeItem("fruit")
    setFruit("")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍓 Fruit Storage</Text>

      <Text style={styles.result}>Fruit : {fruit || "-"}</Text>

      <TextInput
        style={styles.input}
        placeholder="กรอกชื่อผลไม้"
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveFruit}>
        <Text style={styles.btnText}>บันทึก</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteBtn} onPress={removeFruit}>
        <Text style={styles.btnText}>ลบ</Text>
      </TouchableOpacity>
    </View>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0F172A",
  },

  result: {
    fontSize: 18,
    marginBottom: 15,
    color: "#334155",
  },

  input: {
    width: "100%",
    height: 50,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    marginBottom: 15,
  },

  saveBtn: {
    width: "100%",
    height: 50,
    backgroundColor: "#22C55E",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  deleteBtn: {
    width: "100%",
    height: 50,
    backgroundColor: "#EF4444",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  btnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
