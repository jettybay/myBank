import { AntDesign, Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const Register3: React.FC = () => {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [password, setPassword] = useState('');

  const handleCreateAccount = async () => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Store user data
      await AsyncStorage.setItem('userToken', 'demo_token');
      await AsyncStorage.setItem('userEmail', username);
      
      router.replace('../(app)/dashboard');
    } catch (error) {
      Alert.alert('Registration failed. Please try again.');
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <AntDesign
          name="left"
          size={22}
          color="#31015a"
          paddingLeft={20}
          onPress={handleBack}
        />
      </View>

      <View style={styles.formContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>Complete your profile</Text>
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="code-slash-outline" size={20} color="#9aa1ac" paddingLeft={20} />
          <TextInput
            placeholder="Username"
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="user" size={20} color="#9aa1ac" paddingLeft={20} />
          <TextInput
            placeholder="First Name"
            style={styles.input}
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="user" size={20} color="#9aa1ac" paddingLeft={20} />
          <TextInput
            placeholder="Last Name"
            style={styles.input}
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="smartphone" size={20} color="#9aa1ac" paddingLeft={20} />
          <TextInput
            placeholder="Phone Number"
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputContainer}>
          <Feather name="users" size={20} color="#9aa1ac" paddingLeft={20} />
          <TextInput
            placeholder="Invite code (optional)"
            style={styles.input}
            value={inviteCode}
            onChangeText={setInviteCode}
          />
        </View>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons name="lock-outline" size={20} color="#9aa1ac" paddingLeft={20} />
          <TextInput
            placeholder="Password"
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <View style={styles.termsContainer}>
          <Text style={styles.termsText}>By signing Up, You're agreeing to our</Text>
          <View style={styles.termsLinks}>
            <TouchableOpacity>
              <Text style={styles.termsLink}>Terms and Conditions</Text>
            </TouchableOpacity>
            <Text> and </Text>
            <TouchableOpacity>
              <Text style={styles.termsLink}>Privacy</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.createButton} onPress={handleCreateAccount}>
          <Text style={styles.createButtonText}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Register3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    marginTop: 40,
  },
  formContainer: {
    marginTop: 18,
  },
  titleContainer: {
    marginLeft: 25,
    marginBottom: 10,
  },
  titleText: {
    width: 250,
    color: '#3D0072',
    fontWeight: '700',
    fontSize: 40,
  },
  inputContainer: {
    backgroundColor: 'white',
    flexDirection: 'row',
    height: 50,
    width: '85%',
    marginLeft: 28,
    marginTop: 25,
    borderRadius: 6,
    borderWidth: 1.6,
    borderColor: '#9aa1ac',
    alignItems: 'center',
  },
  input: {
    fontSize: 15,
    paddingLeft: 10,
    color: '#333',
    flex: 1,
  },
  termsContainer: {
    marginTop: 30,
    fontSize: 16,
    width: 300,
    marginLeft: '12%',
  },
  termsText: {
    color: '#b7b6b7',
    fontWeight: '600',
  },
  termsLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  termsLink: {
    color: '#8807F7',
    paddingLeft: 5,
    fontSize: 16,
  },
  createButton: {
    backgroundColor: '#8807F7',
    width: '85%',
    height: 50,
    marginTop: 18,
    marginLeft: 28,
    alignContent: 'center',
    justifyContent: 'center',
    paddingLeft: '28%',
    borderRadius: 30,
    bottom: 10,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 20,
  },
});

