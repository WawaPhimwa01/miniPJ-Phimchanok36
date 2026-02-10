import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1DA1F2',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size, focused }) => {
          let iconName: keyof typeof Ionicons.glyphMap

          if (route.name === 'Post') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline'
          } else if (route.name === 'SharePhoto') {
            iconName = focused ? 'camera' : 'camera-outline'
          } else if (route.name === 'account') {
            iconName = focused ? 'person' : 'person-outline'
          } else {
            iconName = 'ellipse'
          }

          return <Ionicons name={iconName} size={size} color={color} />
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Feed' }}
      />
      <Tabs.Screen
        name="images"
        options={{ title: 'Images' }}
      />
      <Tabs.Screen
        name="account"
        options={{ title: 'Account' }}
      />
    </Tabs>
  )
}
