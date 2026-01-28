import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import CustomDrawer from '@/components/CustomDrawer';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';

const AppLayout: React.FC = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          headerShown: false,
          drawerActiveTintColor: '#6C63FF',
          drawerInactiveTintColor: '#666',
          drawerLabelStyle: {
            marginLeft: -16,
          },
        }}
      >
        <Drawer.Screen
          name="dashboard"
          options={{
            drawerLabel: 'Home',
            drawerIcon: ({ color }) => (
              <Ionicons name="home-outline" size={24} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="profile"
          options={{
            drawerLabel: 'Profile',
            drawerIcon: ({ color }) => (
              <FontAwesome5 name="user-circle" size={22} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="portfolio"
          options={{
            drawerLabel: 'Portfolio',
            drawerIcon: ({ color }) => (
              <MaterialCommunityIcons name="chart-line" size={24} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="investment"
          options={{
            drawerLabel: 'Investment',
            drawerIcon: ({ color }) => (
              <Ionicons name="trending-up-outline" size={24} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="insurance"
          options={{
            drawerLabel: 'Insurance',
            drawerIcon: ({ color }) => (
              <MaterialCommunityIcons name="shield-check-outline" size={24} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="payment"
          options={{
            drawerLabel: 'Payment',
            drawerIcon: ({ color }) => (
              <Ionicons name="card-outline" size={24} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="budgeting"
          options={{
            drawerLabel: 'Budgeting',
            drawerIcon: ({ color }) => (
              <MaterialCommunityIcons name="chart-box-outline" size={24} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
};

export default AppLayout;

