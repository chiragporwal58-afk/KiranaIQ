import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// Screens
import DashboardScreen from './screens/DashboardScreen';
import ProductsScreen from './screens/ProductsScreen';
import CreditsScreen from './screens/CreditsScreen';
import ReportsScreen from './screens/ReportsScreen';
import CameraScreen from './screens/CameraScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CreditDetailScreen from './screens/CreditDetailScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const STORE_ID = 'store1'; // Default store ID for demo
// For physical device, use your computer's IP address
// For Android emulator, use: 'http://10.0.2.2:3000/api'
// For iOS simulator, use: 'http://localhost:3000/api'
const API_BASE_URL = 'http://172.20.10.6:3000/api'; // Your computer's IP

// Products Stack Navigator
function ProductsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="ProductsList" 
        component={ProductsScreen}
        options={{ title: 'Products' }}
      />
      <Stack.Screen 
        name="ProductDetail" 
        component={ProductDetailScreen}
        options={{ title: 'Product Details' }}
      />
      <Stack.Screen 
        name="Camera" 
        component={CameraScreen}
        options={{ title: 'Scan Expiry Date' }}
      />
    </Stack.Navigator>
  );
}

// Credits Stack Navigator
function CreditsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="CreditsList" 
        component={CreditsScreen}
        options={{ title: 'Customer Credits' }}
      />
      <Stack.Screen 
        name="CreditDetail" 
        component={CreditDetailScreen}
        options={{ title: 'Credit Details' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Dashboard') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Products') {
              iconName = focused ? 'cube' : 'cube-outline';
            } else if (route.name === 'Credits') {
              iconName = focused ? 'wallet' : 'wallet-outline';
            } else if (route.name === 'Reports') {
              iconName = focused ? 'bar-chart' : 'bar-chart-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#4CAF50',
          tabBarInactiveTintColor: 'gray',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="Products" component={ProductsStack} />
        <Tab.Screen name="Credits" component={CreditsStack} />
        <Tab.Screen name="Reports" component={ReportsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// Export constants for use in screens
export { STORE_ID, API_BASE_URL };

