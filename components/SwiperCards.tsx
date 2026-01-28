import { Entypo, Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Dimensions, NativeScrollEvent, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDashboardStore } from '../store/useDashboardStore';

const { width } = Dimensions.get('window');

const SwiperCards: React.FC = () => {
  const { isBalanceVisible, toggleBalanceVisibility } = useDashboardStore();
  const [currentPage, setCurrentPage] = useState(0);

  const handleScrollEnd = (event: { nativeEvent: NativeScrollEvent }) => {
    // With pagingEnabled, each page is the full screen width.
    const newPage = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentPage(newPage);
  };

  const renderDotIndicators = () => {
    const totalDots = 3;
    return (
      <View style={styles.dotContainer}>
        {Array.from({ length: totalDots }).map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === currentPage && styles.activeDot,
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.wrapper}
        onMomentumScrollEnd={handleScrollEnd}
        // By removing conflicting props and relying solely on `pagingEnabled`,
        // we ensure consistent snapping behavior across platforms.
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
            <Text style={styles.amountText}>
              {isBalanceVisible ? 'NGN 100,000.00' : 'NGN ********'}
            </Text>
            <Entypo
              name={isBalanceVisible ? 'eye' : 'eye-with-line'}
              size={22}
              color="white"
              onPress={toggleBalanceVisibility}
            />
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
            <Text style={styles.amountTextWhite}>
              {isBalanceVisible ? 'USD 10,000.00' : 'USD *******'}
            </Text>
            <Entypo
              name={isBalanceVisible ? 'eye' : 'eye-with-line'}
              size={28}
              color="white"
              onPress={toggleBalanceVisibility}
            />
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
            <Text style={styles.amountTextDark}>
              {isBalanceVisible ? 'NGN 400,000.00' : 'NGN ********'}
            </Text>
            <Entypo
              name={isBalanceVisible ? 'eye' : 'eye-with-line'}
              size={28}
              color="#3D0072"
              onPress={toggleBalanceVisibility}
            />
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
      {renderDotIndicators()}
    </View>
  );
};

export default SwiperCards;

const styles = StyleSheet.create({
  wrapper: {},
  dotContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)', // A visible grey for inactive dots
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
    marginRight: 4,
  },
  activeDot: {
    backgroundColor: '#8807F7',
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
