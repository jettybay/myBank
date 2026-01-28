import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const Explore: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.qTxt}>Explore</Text>
      <Image
        source={require('@/assets/BackgImg.png')}
        style={styles.imgs}
      />
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    margin: 20,
    marginBottom: 10,
  },
  imgs: {
    width: '100%',
    height: 200,
  },
  qTxt: {
    color: '#3D0072',
    fontWeight: '500',
    fontSize: 18,
  },
});

