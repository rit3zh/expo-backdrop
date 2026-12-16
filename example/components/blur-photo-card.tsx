import { ComposeProgressiveBlurView } from 'expo-backdrop';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { _COLORS } from '../constants';
import type { IBlurPhotoCardProps } from '../interfaces';
import FeedText from './feed-text';

export default function BlurPhotoCard({ event, edge }: IBlurPhotoCardProps) {
  return (
    <View style={styles.card}>
      <ComposeProgressiveBlurView edge={edge} blurRadius={10} style={styles.blur}>
        <Image source={{ uri: event.photos[0] }} style={styles.photo} contentFit="cover" />
      </ComposeProgressiveBlurView>
      <View style={styles.caption}>
        <FeedText weight="bold" style={styles.title} numberOfLines={1}>
          {event.title}
        </FeedText>
        <FeedText weight="medium" style={styles.subtitle} numberOfLines={1}>
          {event.subtitle}
        </FeedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 400,
    borderRadius: 32,
    overflow: 'hidden',
    backgroundColor: _COLORS.chip,
  },
  blur: {
    flex: 1,
  },
  photo: {
    flex: 1,
  },
  caption: {
    position: 'absolute',
    left: 22,
    right: 22,
    bottom: 22,
    gap: 4,
  },
  title: {
    fontSize: 26,
    color: _COLORS.white,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 15,
    color: _COLORS.white,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowRadius: 8,
  },
});
