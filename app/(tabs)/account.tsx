import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { View, Button, Text, TextInput, StyleSheet } from 'react-native'

export default function Account() {
  const [username, setUsername] = useState("")
  const [savedUsername, setSavedUsername] = useState("")

  useEffect(() => {
    loadUsername()
  }, [])

  async function saveUsername() {
    if (!username.trim()) return   
    await AsyncStorage.setItem('username', username)
    setSavedUsername(username)
    setUsername('')
  }

  async function loadUsername() {
    const value = await AsyncStorage.getItem('username')
    if (value) setSavedUsername(value)
  }

  async function removeUsername() {
    await AsyncStorage.removeItem('username')
    setSavedUsername('')
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👤 โปรไฟล์ผู้ใช้</Text>

      <Text style={styles.currentUser}>
        ผู้ใช้งานปัจจุบัน: {savedUsername || "ยังไม่ได้ตั้งชื่อ"}
      </Text>

      <TextInput
        style={styles.input}
        placeholder='ป้อนชื่อผู้ใช้ใหม่'
        value={username}
        onChangeText={setUsername}
      />

      <View style={styles.buttonGroup}>
        <Button color="#1DA1F2" title='บันทึกชื่อ' onPress={saveUsername} />
        <Button color="#1f2e7a" title='ลบชื่อ' onPress={removeUsername} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f5f7fa",
    padding: 20
  },
  title: { fontSize: 20, fontWeight: "bold" },
  currentUser: { fontSize: 16, marginBottom: 10 },
  input: {
    borderWidth: 1,
    width: "80%",
    borderRadius: 12,
    padding: 10
  },
  buttonGroup: {
    width: "60%",
    gap: 10
  }
})
