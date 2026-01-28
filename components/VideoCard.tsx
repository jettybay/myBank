import { VideoView, useVideoPlayer } from 'expo-video';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VideoCardProps {
  videoSource?: any;
}

const VideoCard: React.FC<VideoCardProps> = ({
  videoSource = require('@/assets/videoAd.mp4')
}) => {
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  
  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = true;
    // Listen for status changes
    const subscription = player.addListener('statusChange', () => {
      if (player.paused) {
        setStatus('paused');
      } else {
        setStatus('playing');
      }
    });
    return () => {
      subscription.remove();
    };
  });

  const handlePlay = () => {
    if (player.paused) {
      player.play();
    } else {
      player.pause();
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <VideoView
          player={player}
          style={styles.video}
          contentFit="contain"
        />

        <View style={styles.controls}>
          <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
            <Text style={styles.playButtonText}>
              {player.playing ? 'Pause' : 'Play'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default VideoCard;

const styles = StyleSheet.create({
  container: {
    marginRight: 20,
    marginLeft: 20,
    width: '90%',
    height: 200,
    marginTop: 80,
    borderColor: '#8807F7',
    borderRadius: 14,
    borderWidth: 1.6,
    marginBottom: 20,
    overflow: 'hidden',
  },
  video: {
    height: 200,
    width: '100%',
  },
  controls: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  playButton: {
    backgroundColor: 'rgba(136, 7, 247, 0.8)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  playButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

