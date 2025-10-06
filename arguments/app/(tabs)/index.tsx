import { router } from 'expo-router';
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, Alert } from 'react-native';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Replace with your authentication logic
    if (username && password) {
      Alert.alert('Login Successful', `Welcome, ${username}!`);
    } else {
      Alert.alert('Error', 'Please enter username and password.');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, justifyContent: 'center', paddingVertical: 24 }}>
  <View style={{ marginBottom: 32 }}>
    <Text style={{ fontSize: 28, fontWeight: 'bold', textAlign: 'center' }}>Law App</Text>
  </View>
  <TextInput
    style={{
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
      fontSize: 16,
      width: '80%',
      alignSelf: 'center',
    }}
    placeholder="Username"
    value={username}
    onChangeText={setUsername}
    autoCapitalize="none"
    autoFocus={false}
  />
  <TextInput
    style={{
      borderWidth: 1,
      borderColor: '#ccc',
      borderRadius: 8,
      padding: 12,
      marginBottom: 16,
      fontSize: 16,
      width: '80%',
      alignSelf: 'center',
    }}
    placeholder="Password"
    value={password}
    onChangeText={setPassword}
    secureTextEntry
    autoFocus={false}
  />
  <TouchableOpacity
    style={{
      backgroundColor: '#007AFF',
      padding: 14,
      borderRadius: 8,
      width: '80%',
      alignSelf: 'center',
    }}
    onPress={() => router.push(`/index1`)}
  >
    <Text style={{ color: '#fff', fontSize: 18, textAlign: 'center' }}>Login</Text>
  </TouchableOpacity>
</SafeAreaView>
  );
}