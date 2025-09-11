import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const SpotifyPlaylist: React.FC = () => {
  const router = useRouter();

  // State to handle modal visibility (hamburger menu)
  const [modalVisible, setModalVisible] = useState(false);

  const playlist = [
    {
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      coverImage: require('@/assets/images/blinding-lights.png'),
    },
    {
      title: 'Levitating',
      artist: 'Dua Lipa',
      coverImage: require('@/assets/images/levitating.png'),
    },
    {
      title: 'Save Your Tears',
      artist: 'The Weeknd',
      coverImage: require('@/assets/images/save-your-tears.jpg'),
    },
    {
      title: 'Good 4 U',
      artist: 'Olivia Rodrigo',
      coverImage: require('@/assets/images/good4u.png'),
    },
    {
      title: 'Runaway Baby x Bangbang',
      artist: 'Bruno Mars & KNAAN ft. Adam Levine',
      coverImage: require('@/assets/images/runaway-bangbang.jpg'),
    },
    {
      title: 'God Is x Wicked',
      artist: 'Kanye West & Idina Menzel',
      coverImage: require('@/assets/images/god-is-x-wicked.jpg'),
    },
  ];

  // Function to close the modal
  const closeModal = () => setModalVisible(false);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/spotifyTransparentBlack.png')}
          style={styles.headerLogo}
        />
        <Text style={styles.headerText}>Playlists</Text>
        {/* Hamburger Menu Button */}
        <TouchableOpacity style={styles.menuButton} onPress={() => setModalVisible(true)}>
          <Image
            source={require('@/assets/images/hamburger-icon.png')}
            style={styles.menuIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Scrollable Playlist */}
      <ScrollView style={styles.playlistContainer}>
        {playlist.map((song, index) => (
          <View key={index} style={styles.songItem}>
            <Image source={song.coverImage} style={styles.songCover} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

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

            {/* Settings Button with Gear Icon */}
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
  playlistContainer: {
    marginTop: 20,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  songCover: {
    width: 60,
    height: 60,
    borderRadius: 5,
    marginRight: 15,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  songArtist: {
    fontSize: 14,
    color: '#B3B3B3',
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

export default SpotifyPlaylist;
