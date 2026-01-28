import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface QuickLinkItem {
  id: string;
  name: string;
  icon: any;
  screen?: string;
}

const quickLinks: QuickLinkItem[] = [
  { id: '1', name: 'SAN', icon: require('@/assets/SAN.png') },
  { id: '2', name: 'Save', icon: require('@/assets/Save.png') },
  { id: '3', name: 'Learn', icon: require('@/assets/Learn.png') },
  { id: '4', name: 'Payment', icon: require('@/assets/Payment.png') },
];

const Qdetails: React.FC = () => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Quick Links</Text>
      </View>

      <View style={styles.linksRow}>
        {quickLinks.map((item) => (
          <TouchableOpacity key={item.id} style={styles.linkItem}>
            <Image source={item.icon} style={styles.icon} />
            <Text style={styles.linkText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default Qdetails;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    margin: 20,
  },
  title: {
    color: '#3D0072',
    fontWeight: '500',
    fontSize: 18,
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  linkItem: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  icon: {
    width: 95,
    height: 95,
  },
  linkText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#3D0072',
    marginTop: 5,
  },
});

