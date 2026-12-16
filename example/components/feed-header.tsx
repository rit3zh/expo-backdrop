import { ProgressiveBlurView } from 'expo-backdrop';
import { StyleSheet } from 'react-native';
import { _BLUR_INTENSITY, _BLUR_START_OFFSET } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IFeedHeaderProps } from '../interfaces';
import ScreenHeader from './screen-header';

export default function FeedHeader({ onBack }: IFeedHeaderProps) {
  const { headerHeight } = useFeedLayout();

  return (
    <>
      <ProgressiveBlurView
        edge="top"
        intensity={_BLUR_INTENSITY}
        startOffset={_BLUR_START_OFFSET}
        style={[styles.blur, { height: headerHeight + 28 }]}
      />
      <ScreenHeader title="Events" onBack={onBack} />
    </>
  );
}

const styles = StyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
});
