import ButtomTabs from '@/components/ButtomTabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Slot, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Keep the splash screen visible while we fetch auth state
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isAuthReady, setAuthReady] = useState(false);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        setUserToken(token);
      } catch (e) {
        console.error('Error reading auth token:', e);
      } finally {
        setAuthReady(true);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (!isAuthReady) {
      return;
    }

    const inAuthGroup = segments[0] === '(auth)';

    if (!userToken && !inAuthGroup) {
      // Redirect to the sign-in page.
      router.replace('/(auth)/onboarding');
    } else if (userToken && inAuthGroup) {
      // Redirect away from the sign-in page.
      router.replace('/(tabs)');
    }

    // Hide the splash screen after the navigation logic has run
    SplashScreen.hideAsync();
  }, [isAuthReady, userToken, segments, router]);

  // Prevent rendering until the auth check is complete
  if (!isAuthReady) {
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <View style={styles.container}>
          <View style={styles.content}>
            {/* Loading indicator or splash content */}
          </View>
        </View>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <View style={styles.container}>
        <View style={styles.content}>
          <Slot />
        </View>
        <ButtomTabs />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
});
