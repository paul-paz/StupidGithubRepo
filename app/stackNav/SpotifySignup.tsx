import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Props {}

const SpotifySignUpPage: React.FC = () => {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (!name || !email || !password) {
      alert('Please fill all fields');
      return;
    }

    router.push('../SpotifyLogin');
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/spotifyTransparentGreen.png')}
        style={styles.logo}
      />

      <View style={styles.form}>
        {/* Full Name Input */}
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          placeholderTextColor="#B3B3B3"
        />

        {/* Email Input */}
        <TextInput
          style={styles.input}
          placeholder="Email address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          placeholderTextColor="#B3B3B3"
        />

        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#B3B3B3"
        />

        {/* Sign Up Button */}
        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpButtonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.login}>
        <Text style={styles.loginTextNormal}>Already have an account?</Text>
        {/*Link for navigating back to login page */}
        <Link href="../SpotifyLogin">
          <Text style={styles.loginText}>Log In</Text>
        </Link>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#191414',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 40,
    borderRadius: 60,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
    marginBottom: 20,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    backgroundColor: 'transparent',
  },
  facebookButton: {
    backgroundColor: '#3b5998',
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#B3B3B3',
  },
  appleButton: {
    backgroundColor: '#333333',
  },
  icon: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },
  form: {
    marginBottom: 20,
  },
  input: {
    width: 250,
    height: 40,
    borderColor: '#B3B3B3',
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#1C1C1C',
    borderRadius: 5,
    color: '#FFFFFF',
  },
  signUpButton: {
    backgroundColor: '#1DB954',
    padding: 12,
    borderRadius: 30,
    width: 250,
  },
  signUpButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 16,
  },
  login: {
    flexDirection: 'row',
  },
  loginTextNormal: {
    color: '#B3B3B3',
    fontSize: 16,
  },
  loginText: {
    color: '#1DB954',
    fontSize: 16,
    marginLeft: 5,
  },
});

export default SpotifySignUpPage;