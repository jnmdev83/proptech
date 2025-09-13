// BottomTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from './HomeScreen'; // Your existing component
import ShortlistedScreen from './ShortlistedScreen'; // Create this component
import SellScreen from './SellScreen'; // Create this component

const Tab = createBottomTabNavigator();

const SellButton = ({ onPress }) => (
  <TouchableOpacity onPress={onPress} style={styles.sellButton}>
    <Ionicons name="add" size={24} color="#fff" />
  </TouchableOpacity>
);

export function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Shortlisted') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1f6feb',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Sell"
        component={SellScreen}
        options={{
          tabBarLabel: 'Sell',
          tabBarIcon: () => null, // Hide the icon
          tabBarButton: (props) => <SellButton {...props} />,
        }}
      />
      <Tab.Screen name="Shortlisted" component={ShortlistedScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  sellButton: {
    top: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1f6feb',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});