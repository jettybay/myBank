import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const Profile: React.FC = () => {
  const getGreeting = () => {
    const hour = new Date().getHours(); // Hour is in 24-hour format (0-23)

    // Good Morning: 12:00 AM (0) to 11:59 AM (11)
    if (hour >= 0 && hour < 12) {
      return { text: 'Good Morning', icon: 'sunny', color: 'gold' };
    }
    // Good Afternoon: 12:00 PM (12) to 4:59 PM (16)
    if (hour >= 12 && hour < 17) {
      return { text: 'Good Afternoon', icon: 'sunny', color: 'orange' };
    }
    // Good Evening: 5:00 PM (17) to 11:59 PM (23)
    return { text: 'Good Evening', icon: 'moon', color: 'grey' };
  };

  const { text, icon, color } = getGreeting();

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/Annie.png')}
        style={styles.avatar}
      />
    
      <View style={styles.headerTextContainer}>
        <View style={styles.greetingContainer}>
          <Text style={styles.greetingText}>{text}</Text>
          <Ionicons
            name={icon as any}
            size={16}
            color={color}
            style={{ marginLeft: 5 }}
          />
        </View>

        <Text style={styles.nameText}>Cadet Annie</Text>
      </View>      
      <MaterialCommunityIcons
        name="bell-outline"
        size={25}
        color="#2f3030"
        style={{ marginLeft: '20%', marginTop: 1 }}
      />
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingLeft: 20,
    marginTop: -10,
    bottom: 8,
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 35,
  },
  greetingContainer: {
    flexDirection: 'row',
    paddingTop: 4,
    alignItems: 'center',
  },
  greetingText: {
    fontSize: 14,
    color: '#3266bf',
  },
  nameText: {
    fontSize: 18,
    color: '#3D0072',
    fontWeight: '600',
    paddingTop: 4,
  },
  headerTextContainer: {
    justifyContent: 'space-between',
    marginLeft: 12,
    flex: 1,
  },
});
