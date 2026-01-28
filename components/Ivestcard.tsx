import { AntDesign } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

interface InvestmentCardProps {
  title: string;
  roi: string;
  image: any;
  backgroundColor: string;
  actionText: string;
}

const InvestmentCard: React.FC<InvestmentCardProps> = ({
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

const Ivestcard: React.FC = () => {
  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.wrapper}
    >
      <InvestmentCard
        title="Unprecedented access to investment opportunities"
        roi="20% Monthly ROI"
        image={require('@/assets/MoneyChart.png')}
        backgroundColor="#efe1fb"
        actionText="Start Investing"
      />

      <InvestmentCard
        title="Build your savings the right way"
        roi="12% Monthly ROI"
        image={require('@/assets/MoneyCont.png')}
        backgroundColor="#b6e5d6"
        actionText="Start Investing"
      />

      <InvestmentCard
        title="Insurance policies you can trust"
        roi="12% Monthly ROI"
        image={require('@/assets/Shield.png')}
        backgroundColor="#f1bfcf"
        actionText="Make your first claim"
      />
    </ScrollView>
  );
};

export default Ivestcard;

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
    marginHorizontal: 20,
    paddingTop: 10,
    borderRadius: 18,
    width: width - 40,
    height: 200,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardImage: {
    width: 100,
    height: 100,
  },
  cardTextContainer: {
    width: '60%',
    paddingTop: 10,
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

