import Explore from '@/components/Explore';
import Graph from '@/components/Graph';
import Ivestcard from '@/components/Ivestcard';
import Profile from '@/components/Profile';
import Qdetails from '@/components/Qdetails';
import Rank from '@/components/Rank';
import SwiperCards from '@/components/SwiperCards';
import React, { useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Dashboard: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Profile />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <SwiperCards />
        <Qdetails />
        <Graph />
        <Ivestcard />
        <Rank />
        {/* <VideoCard /> */}
        <Explore />
      </ScrollView>


    </SafeAreaView>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16, // Keep horizontal padding
    paddingVertical: 10, // Add vertical spacing around the profile
  },
  scrollView: {
    flex: 1,
  },
});
