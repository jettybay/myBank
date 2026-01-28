import { AntDesign } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Register2: React.FC = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleOpenEmail = () => {
    Alert.alert('Open Email App');
  };

  const handleContinue = () => {
    router.replace('/(auth)/register3');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AntDesign
          name="left"
          size={22}
          color="#31015a"
          paddingLeft={20}
          onPress={handleBack}
        />
      </View>

      <View style={styles.logoCard}>
        <ImageBackground
          source={require('@/assets/signn.jpg')}
          style={styles.imageCard}
        />
      </View>

      <View style={styles.verifyContainer}>
        <Text style={styles.verifyText}>Verify your email address</Text>

        <TouchableOpacity style={styles.continueButton} onPress={handleOpenEmail}>
          <Text style={styles.continueButtonText}>Open Email App</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.continueButtonPrimary} onPress={handleContinue}>
          <Text style={styles.continueButtonPrimaryText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Register2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    marginTop: 40,
  },
  logoCard: {
    marginTop: 10,
    height: 200,
  },
  imageCard: {
    height: '120%',
    width: 295,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 25,
  },
  verifyContainer: {
    flexDirection: 'column',
    marginTop: '30%',
    alignContent: 'center',
    justifyContent: 'center',
  },
  verifyText: {
    textAlign: 'center',
    color: '#3D0072',
    fontWeight: '700',
    fontSize: 40,
  },
  continueButton: {
    backgroundColor: '#fff',
    width: '85%',
    height: 50,
    marginTop: '18%',
    marginLeft: 28,
    alignContent: 'center',
    justifyContent: 'center',
    paddingLeft: '28%',
    borderRadius: 30,
    borderWidth: 1.6,
    borderColor: '#8807F7',
  },
  continueButtonText: {
    color: '#8807F7',
    fontSize: 20,
  },
  continueButtonPrimary: {
    backgroundColor: '#8807F7',
    width: '85%',
    height: 50,
    marginTop: 18,
    marginLeft: 28,
    alignContent: 'center',
    justifyContent: 'center',
    paddingLeft: '33%',
    borderRadius: 30,
  },
  continueButtonPrimaryText: {
    color: '#fff',
    fontSize: 20,
  },
});

