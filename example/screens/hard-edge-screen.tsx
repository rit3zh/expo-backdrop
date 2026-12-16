import { ProgressiveBlurView } from 'expo-backdrop';
import { ScrollView, StyleSheet, View } from 'react-native';

import { EventCard, FeedText, GlassButton } from '../components';
import { _COLORS, _EVENTS, _GUTTER } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenProps } from '../interfaces';

export default function HardEdgeScreen({ onBack }: IScreenProps) {
  const { topInset, bottomInset, headerHeight } = useFeedLayout();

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
        edgeStyle="hard"
        style={[styles.blur, { height: headerHeight }]}
      />
      <View style={[styles.header, { paddingTop: topInset, height: headerHeight }]}>
        <GlassButton icon="chevron-back" onPress={onBack} accessibilityLabel="Back" />
        <FeedText weight="bold" style={styles.title} numberOfLines={1}>
          Hard Edge
        </FeedText>
      </View>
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
