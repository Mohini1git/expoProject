import React, { useRef } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { Video } from 'expo-av';

export default function VideoPlayerPage() {
  const video = useRef<Video>(null);

  const goFullScreen = async () => {
    if (video.current) await video.current.presentFullscreenPlayer();
  };

  return (
    <View style={styles.container}>
      <Video
        ref={video}
        source={{ uri: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8' }}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        isLooping
      />
      <View style={styles.buttons}>
        <Button title="Play" onPress={() => video.current?.playAsync()} />
        <Button title="Pause" onPress={() => video.current?.pauseAsync()} />
        <Button title="Fullscreen" onPress={goFullScreen} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  video: {
    width: '100%',
    height: 300
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 10
  },
});
