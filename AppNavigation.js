import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

// Screens
import HomeScreen from './HomeScreen';
import { DrawerContent } from './DrawerContent';
import ShortlistedScreen from './ShortlistedScreen';
import SellScreen from './SellScreen';
import DashboardScreen from './DashboardScreen';
import PropertySearchScreen from './PropertySearchScreen';
import ShareRequirementScreen from './ShareRequirementScreen';
import PropertyNewsScreen from './PropertyNewsScreen';
import HelpScreen from './HelpScreen';
import HomeLoansScreen from './HomeLoansScreen';
import HomeInteriorsScreen from './HomeInteriorsScreen';
import TermsScreen from './TermsScreen';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

const SellButton = ({ children, onPress }) => (
  <TouchableOpacity style={styles.sellButton} onPress={onPress}>
    <View style={styles.sellButtonContent}>{children}</View>
  </TouchableOpacity>
);

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
          else if (route.name === 'Shortlisted') iconName = focused ? 'bookmark' : 'bookmark-outline';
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
          tabBarLabel: '',
          tabBarIcon: ({ color }) => <Ionicons name="add-circle" size={50} color="#1f6feb" />,
          tabBarButton: (props) => <SellButton {...props} />,
        }}
      />
      <Tab.Screen name="Shortlisted" component={ShortlistedScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="HomeMain" drawerContent={props => <DrawerContent {...props} />}>
        <Drawer.Screen name="HomeMain" component={HomeTabs} options={{ headerShown: false }} />
        <Drawer.Screen name="Dashboard" component={DashboardScreen} />
        <Drawer.Screen name="PropertySearch" component={PropertySearchScreen} />
        <Drawer.Screen name="ShareRequirement" component={ShareRequirementScreen} />
        <Drawer.Screen name="PropertyNews" component={PropertyNewsScreen} />
        <Drawer.Screen name="Help" component={HelpScreen} />
        <Drawer.Screen name="HomeLoans" component={HomeLoansScreen} />
        <Drawer.Screen name="HomeInteriors" component={HomeInteriorsScreen} />
        <Drawer.Screen name="Terms" component={TermsScreen} />
        <Drawer.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Drawer.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  sellButton: { top: -20, justifyContent: 'center', alignItems: 'center' },
  sellButtonContent: {
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#fff', elevation: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4.65,
    justifyContent: 'center', alignItems: 'center',
  },
});