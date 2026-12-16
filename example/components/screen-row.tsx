import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { _COLORS } from '../constants';
import type { IScreenRowProps } from '../interfaces';
import FeedText from './feed-text';

export default function ScreenRow({ icon, title, subtitle, onPress }: IScreenRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={22} color={_COLORS.plum} />
      </View>
      <View style={styles.labels}>
        <FeedText weight="bold" style={styles.title}>
          {title}
        </FeedText>
        <FeedText style={styles.subtitle}>{subtitle}</FeedText>
      </View>
      <Ionicons name="chevron-forward" size={18} color={_COLORS.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 24,
    backgroundColor: _COLORS.white,
  },
  pressed: {
    opacity: 0.6,
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: _COLORS.plumSoft,
  },
  labels: {
    flex: 1,
    gap: 3,
  },
  title: {
    fontSize: 17,
  },
  subtitle: {
    fontSize: 14,
    color: _COLORS.soft,
  },
});
