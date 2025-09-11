import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const SpotifyProfile: React.FC = () => {
  const router = useRouter();
  
  // State for handling hamburger menu modal visibility
  const [modalVisible, setModalVisible] = useState(false);

  // Sample User Data
  const user = {
    name: 'Paul Pazon',
    email: 'paulpaz@gmail.com',
    profilePicture: require('@/assets/images/pfp.png'),
  };

  // Function to close the modal
  const closeModal = () => setModalVisible(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Spotify Logo */}
        <Image
          source={require('@/assets/images/spotifyTransparentBlack.png')}
          style={styles.headerLogo}
        />
        <Text style={styles.headerText}>Profile</Text>

        {/* Hamburger Menu Button */}
        <TouchableOpacity style={styles.menuButton} onPress={() => setModalVisible(true)}>
          <Image
            source={require('@/assets/images/hamburger-icon.png')}
            style={styles.menuIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        {/* Profile Picture */}
        <Image
          source={user.profilePicture}
          style={styles.profileImage}
        />
        <Text style={styles.userName}>{user.name}</Text>
        <Text style={styles.userEmail}>{user.email}</Text>

        {/* Button to navigate to Playlist Page */}
        <TouchableOpacity 
          style={styles.playlistButton} 
          onPress={() => router.push('./SpotifyPlaylists')}
        >
          <Text style={styles.playlistButtonText}>Go to Playlist</Text>
        </TouchableOpacity>
      </View>

      {/* Hamburger Menu Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>

            {/* Settings Button */}
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => { router.push('./SpotifySettings'); closeModal(); }}
            >
              <View style={styles.modalButtonContent}>
                <Image
                  source={require('@/assets/images/gear-icon.png')}
                  style={styles.modalButtonImage}
                />
                <Text style={styles.modalButtonText}>Settings</Text>
              </View>
            </TouchableOpacity>

            {/* Log Out Button */}
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => { router.push('../SpotifyLogin'); closeModal(); }}
            >
              <Text style={styles.modalButtonText}>Log Out</Text>
            </TouchableOpacity>

            {/* Close Modal Button */}
            <TouchableOpacity
              style={styles.modalButton}
              onPress={closeModal}
            >
              <Text style={styles.modalButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#191414',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    paddingLeft: 20,
    paddingRight: 20,
    backgroundColor: '#1DB954',
    paddingBottom: 15,
  },
  headerLogo: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    marginRight: 15,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    flex: 1,
    textAlign: 'center',
  },
  menuButton: {
    marginLeft: 'auto',
    padding: 5,
  },
  menuIcon: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  profileSection: {
    alignItems: 'center',
    marginVertical: 40,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#B3B3B3',
    marginBottom: 20,
  },
  playlistButton: {
    backgroundColor: '#1DB954',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginTop: 20,
  },
  playlistButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#191414',
    padding: 20,
    paddingBottom: 40,
  },
  modalButton: {
    backgroundColor: '#1DB954',
    padding: 15,
    marginVertical: 10,
    borderRadius: 30,
    alignItems: 'center',
  },
  modalButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
    marginRight: 10,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default SpotifyProfile;