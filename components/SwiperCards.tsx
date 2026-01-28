import { Entypo, Ionicons, Octicons } from '@expo/vector-icons';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

const SwiperCards: React.FC = () => {
  return (
    <ScrollView
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      style={styles.wrapper}
    >
      {/* Card 1 */}
      <View style={styles.card1}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>SAN</Text>
          <View style={styles.percentageBadge}>
            <Text style={styles.percentageText}>+10.00%</Text>
          </View>
        </View>
        
        <View style={styles.amountRow}>
          <Text style={styles.amountText}>NGN 100,000.00</Text>
          <Entypo name="eye" size={28} color="white" />
        </View>

        <View style={styles.starsRow}>
          {Array(10).fill(0).map((_, index) => (
            <Octicons key={index} name="north-star" size={10} color="white" />
          ))}
        </View>

        <View style={styles.actionRow}>
          <Text style={styles.actionText}>Generate Account Number</Text>
<Ionicons name="arrow-forward-circle" size={18} color="white" />
        </View>
      </View>

      {/* Card 2 */}
      <View style={styles.card2}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitleWhite}>Dilla Wallet</Text>
        </View>
        
        <View style={styles.amountRow}>
          <Text style={styles.amountTextWhite}>USD 10,000.00</Text>
          <Entypo name="eye" size={28} color="white" />
        </View>

        <View style={styles.currencySelector}>
          <Text style={styles.currencyText}>NGN</Text>
          <View style={styles.currencyBadge}>
            <Text style={styles.currencyBadgeText}>USD</Text>
          </View>
          <Text style={styles.exchangeRate}>#740/$1</Text>
          <View style={styles.addMoneyButton}>
            <Text style={styles.addMoneyText}>Add Money</Text>
          </View>
        </View>
      </View>

      {/* Card 3 */}
      <View style={styles.card3}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitleDark}>Total Funds</Text>
        </View>
        
        <View style={styles.amountRow}>
          <Text style={styles.amountTextDark}>NGN 400,000.00</Text>
          <Entypo name="eye" size={28} color="#3D0072" />
        </View>

        <View style={styles.currencySelector}>
          <Text style={styles.currencyTextDark}>NGN</Text>
          <View style={styles.currencyBadge}>
            <Text style={styles.currencyBadgeText}>USD</Text>
          </View>
          <Text style={styles.exchangeRateDark}>#740/$1</Text>
          <View style={styles.addMoneyButtonDark}>
            <Text style={styles.addMoneyTextDark}>Add Money</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default SwiperCards;

const styles = StyleSheet.create({
  wrapper: {},
  dot: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
    marginRight: 4,
  },
  activeDot: {
    backgroundColor: '#fff',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
    marginRight: 4,
  },
  card1: {
    backgroundColor: '#8807F7',
    marginHorizontal: 20,
    borderRadius: 18,
    width: width - 40,
    height: 200,
    marginTop: 10,
    justifyContent: 'center',
  },
  card2: {
    backgroundColor: '#E8356D',
    marginHorizontal: 20,
    borderRadius: 18,
    width: width - 40,
    height: 200,
    justifyContent: 'center',
  },
  card3: {
    backgroundColor: '#efefef',
    marginHorizontal: 20,
    borderRadius: 18,
    width: width - 40,
    height: 200,
    justifyContent: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    marginLeft: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  cardTitle: {
    color: 'white',
    fontSize: 20,
  },
  cardTitleWhite: {
    color: 'white',
    fontSize: 20,
    fontWeight: '500',
  },
  cardTitleDark: {
    color: '#3D0072',
    fontSize: 20,
    fontWeight: '500',
  },
  percentageBadge: {
    backgroundColor: '#E6356D',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    width: 52,
    height: 20,
    marginLeft: 30,
  },
  percentageText: {
    color: 'white',
    borderRadius: 30,
    fontSize: 10,
    fontWeight: '600',
  },
  amountRow: {
    marginTop: 25,
    marginLeft: 20,
    marginRight: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  amountText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '600',
  },
  amountTextWhite: {
    color: 'white',
    fontSize: 28,
    fontWeight: '600',
  },
  amountTextDark: {
    color: '#3D0072',
    fontSize: 28,
    fontWeight: '600',
  },
  starsRow: {
    marginTop: 20,
    marginLeft: 20,
    flexDirection: 'row',
  },
  actionRow: {
    marginTop: 15,
    marginLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    color: 'white',
    fontSize: 15,
    marginRight: 10,
  },
  currencySelector: {
    marginTop: 30,
    marginLeft: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyText: {
    paddingLeft: 8,
    color: 'white',
    fontWeight: '300',
    fontSize: 12,
  },
  currencyTextDark: {
    paddingLeft: 8,
    color: '#3D0072',
    fontWeight: '300',
    fontSize: 12,
  },
  currencyBadge: {
    backgroundColor: 'white',
    width: 38,
    height: 18,
    borderRadius: 50,
    justifyContent: 'center',
    marginLeft: 4,
  },
  currencyBadgeText: {
    paddingLeft: 8,
    fontWeight: '400',
    fontSize: 12,
    color: '#3D0072',
  },
  exchangeRate: {
    fontWeight: '400',
    fontSize: 12,
    color: 'white',
    marginLeft: 15,
  },
  exchangeRateDark: {
    fontWeight: '400',
    fontSize: 12,
    color: '#3D0072',
    marginLeft: 15,
  },
  addMoneyButton: {
    backgroundColor: 'white',
    width: 110,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    marginLeft: 40,
  },
  addMoneyText: {
    paddingLeft: 20,
    fontWeight: '700',
    fontSize: 14,
    color: '#3D0072',
  },
  addMoneyButtonDark: {
    backgroundColor: '#3D0072',
    width: 110,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    marginLeft: 40,
  },
  addMoneyTextDark: {
    paddingLeft: 20,
    fontWeight: '700',
    fontSize: 14,
    color: 'white',
  },
});

