import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfileScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/Annie.png')}
          style={styles.avatar}
        />
        <View style={styles.headerText}>
          <View style={styles.greetingRow}>
            <Text style={styles.greetingText}>Good Morning</Text>
          </View>
          <Text style={styles.nameText}>Cadet Annie</Text>
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.placeholderText}>Profile Screen</Text>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    paddingLeft: 20,
    marginTop: 12,
    alignItems: 'center',
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  headerText: {
    justifyContent: 'space-between',
    marginLeft: 18,
  },
  greetingRow: {
    flexDirection: 'row',
    paddingTop: 10,
  },
  greetingText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  nameText: {
    fontSize: 25,
    color: '#3D0072',
    fontWeight: '600',
    paddingTop: 10,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: '#666',
  },
});

