import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import HomeScreen from './HomeScreen';
import ListingsScreen from './ListingsScreen';
import DetailScreen from './DetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack for Home tab
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Listings" 
        component={ListingsScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Detail" 
        component={DetailScreen} 
        options={{ headerShown: false }} 
      />
    </Stack.Navigator>
  );
}

// Stack for Listings tab
function ListingsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ListingsMain" 
        component={ListingsScreen} 
        options={{ headerShown: false }} 
      />
      <Stack.Screen 
        name="Detail" 
        component={DetailScreen} 
        options={{ headerShown: false }} 
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = 'home-outline';
            else if (route.name === 'Listings') iconName = 'list-outline';
            else if (route.name === 'Guides') iconName = 'book-outline';
            else if (route.name === 'Profile') iconName = 'person-outline';
            else iconName = 'list-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          headerShown: false,
          tabBarActiveTintColor: '#1f6feb',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Listings" component={ListingsStack} />
        <Tab.Screen name="Guides" component={GuidesScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// Placeholder screens for Guides and Profile (stable definitions)
function GuidesScreen() {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>Guides Screen</Text>
      <Text style={{ marginTop: 8, color: '#666' }}>Coming Soon...</Text>
    </SafeAreaView>
  );
}

function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>Profile Screen</Text>
      <Text style={{ marginTop: 8, color: '#666' }}>Coming Soon...</Text>
    </SafeAreaView>
  );
}