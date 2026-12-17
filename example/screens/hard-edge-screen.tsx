import { ProgressiveBlurView } from 'expo-backdrop';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EventCard, ScreenHeader } from '../components';
import { _COLORS, _EVENTS, _GUTTER } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenProps } from '../interfaces';

export default function HardEdgeScreen({ onBack }: IScreenProps) {
  const { bottomInset, headerHeight } = useFeedLayout();

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: headerHeight + 12, paddingBottom: bottomInset + 24 },
        ]}>
        {_EVENTS.map((event) => (
          <View key={event.id} style={styles.card}>
            <EventCard event={event} />
          </View>
        ))}
      </ScrollView>

      <ProgressiveBlurView
        edge="top"
        edgeStyle="soft"
        intensity={8}
        startOffset={0.5}
        tintColor={'#dfdfdfbb'}
        style={[styles.blur, { height: headerHeight + 32 }]}
      />
      <ScreenHeader title="" onBack={onBack} showBack={false} />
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
    gap: 12,
  },
  card: {
    borderRadius: 24,
    backgroundColor: _COLORS.white,
  },
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
});
