import Explore from '@/components/Explore';
import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ExploreScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Explore />
    </SafeAreaView>
  );
};

export default ExploreScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

