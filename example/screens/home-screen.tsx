import { ProgressiveBlurView } from 'expo-backdrop';
import { ScrollView, StyleSheet } from 'react-native';

import { FeedText, ScreenRow } from '../components';
import { _BLUR_INTENSITY, _BLUR_START_OFFSET, _GUTTER, _SCREENS } from '../constants';
import { isAndroid } from '../constants/platform.constant';
import { useFeedLayout } from '../hooks';
import type { IHomeScreenProps } from '../interfaces';

export default function HomeScreen({ onSelect }: IHomeScreenProps) {
  const { topInset, bottomInset } = useFeedLayout();

  return (
    <>
      {/* Stays the first child so the native header can find it to collapse its title and blur. */}
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.content,
          isAndroid
            ? { paddingTop: topInset + 24, paddingBottom: bottomInset + 24 }
            : styles.contentBelowHeader,
        ]}>
        {isAndroid && (
          <FeedText weight="bold" style={styles.title}>
            expo-backdrop
          </FeedText>
        )}
        {_SCREENS.map(({ id, icon, title, subtitle }) => (
          <ScreenRow
            key={id}
            icon={icon}
            title={title}
            subtitle={subtitle}
            onPress={() => onSelect(id)}
          />
        ))}
      </ScrollView>

      {isAndroid && (
        <ProgressiveBlurView
          edge="top"
          intensity={_BLUR_INTENSITY}
          startOffset={_BLUR_START_OFFSET}
          style={[styles.blur, { height: topInset + 28 }]}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: _GUTTER,
    gap: 12,
  },
  contentBelowHeader: {
    paddingTop: 12,
    paddingBottom: 24,
  },
  title: {
    marginBottom: 12,
    fontSize: 32,
    letterSpacing: -0.5,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
});
