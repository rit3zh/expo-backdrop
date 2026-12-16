import type { ProgressiveBlurEdge } from 'expo-backdrop';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { BlurPhotoCard, FeedText, GlassButton } from '../components';
import { _BLUR_EDGES, _COLORS, _EVENTS, _GUTTER } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenProps } from '../interfaces';

const _PHOTO_EVENTS = _EVENTS.filter((event) => event.photos.length > 0);

export default function ComposeBlurScreen({ onBack }: IScreenProps) {
  const { topInset, bottomInset, headerHeight } = useFeedLayout();
  const [selectedEdge, setSelectedEdge] = useState<ProgressiveBlurEdge>('bottom');

  return (
    <View style={styles.root}>
      <View style={[styles.header, { paddingTop: topInset, height: headerHeight }]}>
        <GlassButton icon="chevron-back" onPress={onBack} accessibilityLabel="Back" />
        <FeedText weight="medium" style={styles.title} numberOfLines={1}>
          Compose Progressive Blur
        </FeedText>
      </View>

      <View style={styles.edges}>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: _GUTTER,
  },
  title: {
    flex: 1,
    fontSize: 17,
  },
  edges: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: _GUTTER,
    paddingVertical: 12,
  },
  edge: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: _COLORS.white,
  },
  edgeSelected: {
    backgroundColor: _COLORS.text,
  },
  edgeLabel: {
    fontSize: 14,
    textTransform: 'capitalize',
  },
  edgeLabelSelected: {
    color: _COLORS.white,
  },
  content: {
    paddingHorizontal: _GUTTER,
    gap: 16,
  },
});
