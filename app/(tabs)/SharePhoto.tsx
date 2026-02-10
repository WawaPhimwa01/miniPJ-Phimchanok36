import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'

type ImagePost = {
  id: string
  image: string
  createdAt: number
}

export default function ImageFeedScreen() {
  const [posts, setPosts] = useState<ImagePost[]>([])

  useEffect(() => {
    loadPosts()
  }, [])

  async function loadPosts() {
    const data = await AsyncStorage.getItem('imagePosts') // 🔥 คนละ key
    setPosts(data ? JSON.parse(data) : [])
  }

  async function savePosts(newPosts: ImagePost[]) {
    setPosts(newPosts)
    await AsyncStorage.setItem('imagePosts', JSON.stringify(newPosts))
  }

  async function pickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (!permission.granted) return

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    })

    if (!result.canceled) {
      const newPost: ImagePost = {
        id: Date.now().toString(),
        image: result.assets[0].uri,
        createdAt: Date.now(),
      }

      savePosts([newPost, ...posts])
    }
  }

  async function deletePost(id: string) {
    const filtered = posts.filter(p => p.id !== id)
    savePosts(filtered)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🖼 แกลเลอรีรูปภาพ</Text>

      <TouchableOpacity style={styles.addButton} onPress={pickImage}>
        <Text style={{ color: '#fff' }}>+ เพิ่มรูป</Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <TouchableOpacity onPress={() => deletePost(item.id)}>
              <Text style={styles.delete}>ลบรูป</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },

  addButton: {
    backgroundColor: '#1DA1F2',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12
  },

  card: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff'
  },

  image: {
    width: '100%',
    height: 250
  },

  delete: {
    color: 'red',
    padding: 8,
    textAlign: 'right'
  }
})
