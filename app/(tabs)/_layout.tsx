import ButtomTabs from '@/components/ButtomTabs';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={() => <ButtomTabs />}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="save" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="learn" />
      <Tabs.Screen name="dilla" />
    </Tabs>
  );
}
