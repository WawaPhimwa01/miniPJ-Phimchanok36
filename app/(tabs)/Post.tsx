import AsyncStorage from '@react-native-async-storage/async-storage'
import { useEffect, useState } from 'react'
import { View, Button, Text, TextInput, StyleSheet, TouchableOpacity, FlatList, Alert} from 'react-native'
import { FontAwesome } from '@expo/vector-icons'

type Post = {
  id: string
  text: string
  createdAt: number
  likes: number
  liked: boolean
}

export default function Post() {
 const [posts, setPosts] = useState<Post[]>([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [])

  async function loadPosts() {
    const data = await AsyncStorage.getItem('posts')
    setPosts(data ? JSON.parse(data) : [])
    setLoading(false)
  }

  async function savePosts(newPosts: Post[]) {
    setPosts(newPosts)
    await AsyncStorage.setItem('posts', JSON.stringify(newPosts))
  }

  async function addPost() {
    if (!text.trim()) {
      Alert.alert('พิมพ์อะไรก่อนโพสต์นิดนึงน้า')
      return
    }

    const newPost: Post = {
  id: Date.now().toString(),
  text,
  createdAt: Date.now(),
  likes: 0,
  liked: false 
}

    await savePosts([newPost, ...posts])
    setText('')
  }

  async function deletePost(id: string) {
    const filtered = posts.filter(p => p.id !== id)
    await savePosts(filtered)
  }

  function toggleLike(id: string) {
  const updatedPosts = posts.map(post => {
    if (post.id === id) {
      if (post.liked) return post   

      return {
        ...post,
        likes: post.likes + 1,
        liked: true
      }
    }
    return post
  })

  savePosts(updatedPosts)
}

  function timeAgo(timestamp: number) {
    const diff = Math.floor((Date.now() - timestamp) / 1000)
    if (diff < 60) return `${diff} วิ`
    if (diff < 3600) return `${Math.floor(diff / 60)} นาที`
    if (diff < 86400) return `${Math.floor(diff / 3600)} ชม.`
    return `${Math.floor(diff / 86400)} วัน`
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>กำลังโหลดโพสต์...</Text>
      </View>
    )
  }


return (
    <View style={styles.container}>
      <Text style={styles.title}>Let It All Out 💬</Text>

      <TextInput
        placeholder="กำลังคิดอะไรอยู่...?"
        value={text}
        onChangeText={setText}
        style={styles.input}
        multiline
      />

      <TouchableOpacity style={styles.postButton} onPress={addPost}>
        <Text style={styles.postButtonText}>โพสต์</Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.postCard}>
            <Text style={styles.postText}>{item.text}</Text>
            <View style={styles.row}>
  <Text style={styles.time}>{timeAgo(item.createdAt)}</Text>

  <View style={{ flexDirection: 'row', gap: 12 }}>
    <TouchableOpacity
  onPress={() => toggleLike(item.id)}
  style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
>
  <FontAwesome
    name={item.liked ? 'heart' : 'heart-o'}
    size={18}
    color={item.liked ? 'red' : 'gray'}
  />
  <Text>{item.likes}</Text>
</TouchableOpacity>


    <TouchableOpacity onPress={() => deletePost(item.id)}>
      <Text style={styles.delete}>ลบ</Text>
    </TouchableOpacity>
  </View>
</View>
          </View>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f5f7fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },

  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    minHeight: 60,
    marginBottom: 8,
  },

  postButton: {
    backgroundColor: '#1DA1F2',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  postButtonText: { color: '#fff', fontWeight: 'bold' },

  postCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  postText: { fontSize: 15, marginBottom: 6 },

  row: { flexDirection: 'row', justifyContent: 'space-between' },
  time: { color: '#888', fontSize: 12 },
  delete: { color: 'red', fontSize: 12 },
})