import { ProgressiveBlurView } from 'expo-backdrop';
import { ScrollView, StyleSheet, View } from 'react-native';

import { FeedText, ScreenRow } from '../components';
import {
  _BLUR_INTENSITY,
  _BLUR_START_OFFSET,
  _COLORS,
  _GUTTER,
  _SCREENS,
} from '../constants';
import { useFeedLayout } from '../hooks';
import type { IHomeScreenProps } from '../interfaces';

export default function HomeScreen({ onSelect }: IHomeScreenProps) {
  const { topInset, bottomInset } = useFeedLayout();

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: topInset + 32, paddingBottom: bottomInset + 24 },
        ]}>
        <FeedText weight="bold" style={styles.title}>
          expo-backdrop
        </FeedText>
        {_SCREENS.map(({ id, title, subtitle }, index) => (
          <View key={id}>
            {index > 0 && <View style={styles.separator} />}
            <ScreenRow title={title} subtitle={subtitle} onPress={() => onSelect(id)} />
          </View>
        ))}
      </ScrollView>

      <ProgressiveBlurView
        edge="top"
        intensity={_BLUR_INTENSITY}
        startOffset={_BLUR_START_OFFSET}
        style={[styles.blur, { height: topInset + 28 }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: _COLORS.background,
  },
  content: {
    paddingHorizontal: _GUTTER,
  },
  title: {
    marginBottom: 16,
    fontSize: 32,
    letterSpacing: -0.5,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: _COLORS.hairline,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
});
