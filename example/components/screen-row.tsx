import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { _COLORS } from '../constants';
import type { IScreenRowProps } from '../interfaces';
import FeedText from './feed-text';

export default function ScreenRow({ title, subtitle, onPress }: IScreenRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.labels}>
        <FeedText weight="medium" style={styles.title}>
          {title}
        </FeedText>
        <FeedText style={styles.subtitle}>{subtitle}</FeedText>
      </View>
      <Ionicons name="chevron-forward" size={16} color={_COLORS.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 18,
  },
  pressed: {
    opacity: 0.4,
  },
  labels: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 18,
  },
  subtitle: {
    fontSize: 14,
    color: _COLORS.soft,
  },
});
