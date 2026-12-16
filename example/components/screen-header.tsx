import { StyleSheet, View } from 'react-native';

import { _GUTTER } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenHeaderProps } from '../interfaces';
import FeedText from './feed-text';
import GlassButton from './glass-button';

export default function ScreenHeader({ title, onBack, showBack = true }: IScreenHeaderProps) {
  const { topInset, headerHeight } = useFeedLayout();

  return (
    <View style={[styles.header, { paddingTop: topInset, height: headerHeight }]}>
      {showBack && <GlassButton icon="chevron-back" onPress={onBack} accessibilityLabel="Back" />}
      <FeedText weight="medium" style={styles.title} numberOfLines={1}>
        {title}
      </FeedText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: _GUTTER,
  },
  title: {
    flex: 1,
    fontSize: 17,
  },
});
