import React from 'react';
import { View, Text, Dimensions, StyleSheet } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const { width } = Dimensions.get('window');

const Graphcard: React.FC = () => {
  const chartData = {
    labels: [''],
    datasets: [
      {
        data: [1, 3, 7, 2, 8, 5, 4],
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#fff',
    backgroundGradientFrom: '#FF718B',
    backgroundGradientTo: '#8807F7',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16,
    },
  };

  return (
    <View style={styles.container}>
      <Text style={styles.chartTitle}>Investment Progress</Text>
      <LineChart
        data={chartData}
        width={width / 1.4}
        height={100}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
        withInnerLines={false}
        withOuterLines={false}
        withDots={false}
        withShadow={false}
      />
    </View>
  );
};

export default Graphcard;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  chartTitle: {
    color: '#666',
    fontSize: 12,
    marginBottom: 5,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
});

