import { Link, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface Props {}

const SpotifyLoginPage: React.FC<Props> = () => {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please enter both email and password');
      return;
    }

    router.push('../stackNav/SpotifyProfile');
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/spotifyTransparentGreen.png')}
        style={styles.logo}
      />

      <View style={styles.emailLogin}>
        <TextInput
          style={styles.input}
          placeholder="Email address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          placeholderTextColor="#B3B3B3"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          placeholderTextColor="#B3B3B3"
        />

        <TouchableOpacity>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Log in</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.socialButtons}>
        {/* Facebook Button */}
        <TouchableOpacity style={[styles.button, styles.facebookButton]}>
          <Image
            source={require('@/assets/images/facebook-logo.png')}
            style={styles.icon}
          />
        </TouchableOpacity>

        {/* Google Button */}
        <TouchableOpacity style={[styles.button, styles.googleButton]}>
          <Image
            source={require('@/assets/images/google-logo.png')}
            style={styles.icon}
          />
        </TouchableOpacity>

        {/* Apple Button */}
        <TouchableOpacity style={[styles.button, styles.appleButton]}>
          <Image
            source={require('@/assets/images/apple-logo.png')}
            style={styles.icon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.signup}>
        <Text style={styles.signupTextNormal}>Don't have an account?</Text>
        {/* Link for navigating to sign-up page */}
        <Link href="../stackNav/SpotifySignup">
          <Text style={styles.signupText}>Sign up</Text>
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
    width: '70%',
    marginBottom: 20,
  },
  button: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 5,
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
  emailLogin: {
    marginBottom: 40,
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
  forgotPassword: {
    color: '#1DB954',
    marginBottom: 10,
    textAlign: 'center',
    width: 250,
  },
  loginButton: {
    backgroundColor: '#1DB954',
    padding: 12,
    borderRadius: 30,
    width: 250,
  },
  loginButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 16,
  },
  signup: {
    flexDirection: 'row',
  },
  signupTextNormal: {
    color: '#B3B3B3',
    fontSize: 16,
  },
  signupText: {
    color: '#1DB954',
    fontSize: 16,
    marginLeft: 5,
  },
});

export default SpotifyLoginPage;
