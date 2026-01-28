import { Link, usePathname } from 'expo-router';
import React from 'react';
import {
  Image,
  ImageRequireSource,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';

type TabRoute = '/' | '/save' | '/explore' | '/learn' | '/dilla';

interface TabItem {
  route: TabRoute;
  label: string;
  icon: ImageRequireSource;
  iconStyle?: StyleProp<ImageStyle>;
}

// Moved tabs data outside the component to prevent re-creation on every render.
const TABS: TabItem[] = [
  {
    route: '/',
    label: 'Home',
    icon: require('@/assets/Home.png'),
  },
  {
    route: '/save',
    label: 'Save',
    icon: require('@/assets/Save2.png'),
  },
  {
    route: '/explore',
    label: 'Explore',
    icon: require('@/assets/Explore.png'),
    iconStyle: { width: 21, height: 21 },
  },
  {
    route: '/learn',
    label: 'Learn',
    icon: require('@/assets/Learn2.png'),
  },
  {
    route: '/dilla',
    label: 'Dilla',
    icon: require('@/assets/Dilla.png'),
    iconStyle: { width: 20, height: 18 },
  },
];

// A dedicated component for each tab item to encapsulate its logic and animation.
const Tab: React.FC<{
  item: TabItem;
  isActive: boolean;
}> = ({ item, isActive }) => {
  // This animated style creates the "pop up" effect using a spring animation.
  const animatedContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSpring(isActive ? 1.15 : 1, { damping: 10, stiffness: 100 }),
        },
        {
          translateY: withSpring(isActive ? -5 : 0, { damping: 10, stiffness: 100 }),
        },
      ],
    };
  });

  return (
    <Link href={item.route} asChild>
      <TouchableOpacity style={styles.logoCon} activeOpacity={0.7}>
        <Animated.View style={[{ alignItems: 'center' }, animatedContainerStyle]}>
          <Image
            source={item.icon}
            style={[styles.imgs, item.iconStyle]}
            tintColor={isActive ? '#6C63FF' : '#6b7280'}
          />
          <Text style={[styles.textLst, isActive && styles.activeText]}>
            {item.label}
          </Text>
        </Animated.View>
      </TouchableOpacity>
    </Link>
  );
};

const ButtomTabs: React.FC = () => {
  const pathname = usePathname();

  // More robust logic to determine if a tab is active.
  const isActive = (route: string) => {
    // The root path '/' is a special case and should only match exactly.
    if (route === '/') {
      return pathname === '/';
    }
    // For other routes, check if the current path starts with the tab's route.
    return pathname.startsWith(route);
  };

  return (
    <View style={styles.container}>
      {TABS.map((tab) => (
        <Tab
          key={tab.route} // Use a unique string like the route for the key.
          item={tab}
          isActive={isActive(tab.route)}
        />
      ))}
    </View>
  );
};

export default ButtomTabs;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 30,
    justifyContent: 'space-between',
    alignItems: 'flex-end', // Aligns tabs to the bottom to accommodate the pop-up animation.
  },
  imgs: {
    width: 18,
    height: 18,
    resizeMode: 'contain', // Ensures icons scale correctly without distortion.
  },
  textLst: {
    color: '#6b7280',
    paddingTop: 10,
    fontWeight: '300',
    fontSize: 12,
  },
  logoCon: {
    flex: 1, // Ensures each tab takes up equal space for a balanced layout.
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeText: {
    color: '#6C63FF',
    fontWeight: '500',
  },
});
