import type { ProgressiveBlurEdge } from 'expo-backdrop';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { BlurPhotoCard, FeedText, ScreenHeader } from '../components';
import { _BLUR_EDGES, _COLORS, _EVENTS, _GUTTER } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenProps } from '../interfaces';

const _PHOTO_EVENTS = _EVENTS.filter((event) => event.photos.length > 0);

export default function ComposeBlurScreen({ onBack }: IScreenProps) {
  const { bottomInset, headerHeight } = useFeedLayout();
  const [selectedEdge, setSelectedEdge] = useState<ProgressiveBlurEdge>('bottom');

  return (
    <View style={styles.root}>
      <ScreenHeader title="Compose Blur" onBack={onBack} />

      <View style={[styles.edges, { marginTop: headerHeight }]}>
        {_BLUR_EDGES.map((edge) => {
          const selected = edge === selectedEdge;
          return (
            <Pressable
              key={edge}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setSelectedEdge(edge)}
              style={[styles.edge, selected && styles.edgeSelected]}>
              <FeedText
                weight="medium"
                style={[styles.edgeLabel, selected && styles.edgeLabelSelected]}>
                {edge}
              </FeedText>
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset + 24 }]}>
        {_PHOTO_EVENTS.map((event) => (
          <BlurPhotoCard key={event.id} event={event} edge={selectedEdge} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: _COLORS.background,
  },
  edges: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: _GUTTER,
    paddingTop: 4,
    paddingBottom: 12,
  },
  edge: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 999,
  },
  edgeSelected: {
    backgroundColor: _COLORS.white,
  },
  edgeLabel: {
    fontSize: 14,
    color: _COLORS.muted,
    textTransform: 'capitalize',
  },
  edgeLabelSelected: {
    color: _COLORS.text,
  },
  content: {
    paddingHorizontal: _GUTTER,
    gap: 16,
  },
});
