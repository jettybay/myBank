import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

interface RankCardProps {
  title: string;
  roi: string;
  image: any;
  backgroundColor: string;
  actionText: string;
}

const RankCard: React.FC<RankCardProps> = ({
  title,
  roi,
  image,
  backgroundColor,
  actionText,
}) => (
  <View style={[styles.card, { backgroundColor }]}>
    <Image source={image} style={styles.cardImage} />
    <View style={styles.cardTextContainer}>
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
    <View>
      <Text style={styles.cardRoi}>{roi}</Text>
    </View>
    <TouchableOpacity style={styles.actionRow}>
      <Text style={styles.actionText}>{actionText}</Text>
      <AntDesign name="arrow-right" size={12} color="#8807F7" />
    </TouchableOpacity>
  </View>
);

const Rank: React.FC = () => {
  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.wrapper}
    >
      <RankCard
        title="Unprecedented access to investment opportunities"
        roi="20% Monthly ROI"
        image={require('@/assets/badge1.png')}
        backgroundColor="#efe1fb"
        actionText="Start Investing"
      />

      <RankCard
        title="Build your savings the right way"
        roi="12% Monthly ROI"
        image={require('@/assets/badge2.png')}
        backgroundColor="#b6e5d6"
        actionText="Start Investing"
      />

      <RankCard
        title="Insurance policies you can trust"
        roi="12% Monthly ROI"
        image={require('@/assets/coin.png')}
        backgroundColor="#f1bfcf"
        actionText="Make your first claim"
      />

      <RankCard
        title="Insurance policies you can trust"
        roi="12% Monthly ROI"
        image={require('@/assets/dolarD.png')}
        backgroundColor="#f1bfcf"
        actionText="Make your first claim"
      />
    </ScrollView>
  );
};

export default Rank;

const styles = StyleSheet.create({
  wrapper: {},
  dot: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
    marginRight: 4,
  },
  activeDot: {
    backgroundColor: '#8807F7',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
    marginRight: 4,
  },
  card: {
    marginRight: 20,
    marginLeft: 20,
    borderRadius: 18,
    width: width - 40,
    height: 200,
    marginTop: 10,
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
  cardTextContainer: {
    width: '60%',
    paddingTop: 10,
    position: 'absolute',
    top: 20,
  },
  cardTitle: {
    fontSize: 15,
    color: '#8807F7',
    textAlign: 'center',
    fontWeight: '600',
  },
  cardRoi: {
    fontSize: 15,
    color: '#a3a2a3',
    marginTop: 10,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  actionText: {
    fontSize: 12,
    color: '#8807F7',
    textAlign: 'center',
    marginRight: 8,
  },
});

