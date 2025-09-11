import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

const SpotifySettings: React.FC = () => {
  const router = useRouter();

  // State to handle modal visibility (hamburger menu)
  const [modalVisible, setModalVisible] = useState(false);

  // States for toggles
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(false);

  // Function to toggle dark mode
  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Function to toggle notifications
  const toggleNotifications = () => setNotifications(!notifications);

  // Function to close the modal
  const closeModal = () => setModalVisible(false);

  return (
    <View style={darkMode ? styles.darkContainer : styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/spotifyTransparentBlack.png')}
          style={styles.headerLogo}
        />
        <Text style={styles.headerText}>Settings</Text>
        {/* Hamburger Menu Button */}
        <TouchableOpacity style={styles.menuButton} onPress={() => setModalVisible(true)}>
          <Image
            source={require('@/assets/images/hamburger-icon.png')} // Add the hamburger icon asset
            style={styles.menuIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Dark Mode</Text>
          <Switch value={darkMode} onValueChange={toggleDarkMode} />
        </View>

        <View style={styles.toggleRow}>
          <Text style={styles.toggleLabel}>Notifications</Text>
          <Switch value={notifications} onValueChange={toggleNotifications} />
        </View>
      </View>

      {/* Hamburger Menu Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {/* Profile Button with Profile Image */}
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => { router.push('./SpotifyProfile'); closeModal(); }}
            >
              <View style={styles.modalButtonContent}>
                <Image
                  source={require('@/assets/images/pfp.png')}
                  style={styles.modalButtonImage}
                />
                <Text style={styles.modalButtonText}>Profile</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => { router.push('./SpotifyPlaylists'); closeModal(); }}
            >
              <View style={styles.modalButtonContent}>
                <Image
                  source={require('@/assets/images/playlist.png')}
                  style={styles.modalButtonImage}
                />
                <Text style={styles.modalButtonText}>Playlists</Text>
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
    backgroundColor: '#ffffff',
  },
  darkContainer: {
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
  content: {
    padding: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  toggleLabel: {
    fontSize: 18,
    color: '#191414',
    marginRight: 10,
    flex: 1,
  },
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

export default SpotifySettings;