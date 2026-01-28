import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import Graphcard from '@/components/Graphcard';

const Graph: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.graphContainer}>
        <View style={styles.graphTextContainer}>
          <Text style={styles.percentageText}>80%</Text>
          
          <View style={styles.completeKycRow}>
            <Text style={styles.completeKycText}>Complete KYC</Text>
            <Entypo name="chevron-thin-right" size={10} color="#3D0072" />
          </View>

          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>

          <Graphcard />
        </View>
      </View>

      <View style={styles.navigationArrows}>
        <TouchableOpacity style={styles.arrowButton}>
          <Entypo name="chevron-thin-left" size={20} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Entypo name="chevron-thin-right" size={20} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Graph;

const styles = StyleSheet.create({
  container: {
    bottom: 10,
  },
  graphContainer: {
    backgroundColor: '#F9F9F9',
    margin: 20,
    flexDirection: 'row',
  },
  graphTextContainer: {
    marginTop: 10,
    paddingLeft: 18,
    paddingBottom: 10,
  },
  percentageText: {
    fontSize: 25,
    color: '#6B7280',
  },
  completeKycRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  completeKycText: {
    fontSize: 15,
    color: '#3D0072',
  },
  progressBar: {
    width: 80,
    height: 6,
    marginTop: 10,
    borderRadius: 50,
    backgroundColor: '#e0e0e0',
  },
  progressFill: {
    width: '80%',
    height: 6,
    borderRadius: 50,
    backgroundColor: '#3D0072',
  },
  navigationArrows: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 15,
    marginRight: 20,
  },
  arrowButton: {
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    marginLeft: 10,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 20,
  },
});

