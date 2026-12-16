import { ProgressiveBlurView } from 'expo-backdrop';
import { Image } from 'expo-image';
import { FlatList, StyleSheet, View } from 'react-native';

import { ScreenHeader } from '../components';
import { _COLORS, _LIST_IMAGES } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenProps } from '../interfaces';

// Four images barely fill a tall phone, so repeat them to give the blur something to scroll under.
const _ROWS = [..._LIST_IMAGES, ..._LIST_IMAGES, ..._LIST_IMAGES];

export default function ImageListScreen({ onBack }: IScreenProps) {
  const { bottomInset, headerHeight } = useFeedLayout();

  return (
    <View style={styles.root}>
      <FlatList
        data={_ROWS}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.image} contentFit="cover" />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: headerHeight + 12, paddingBottom: bottomInset + 24 },
        ]}
      />

      <ProgressiveBlurView
        edge="top"
        tint="regular"

        edgeStyle="hard"
        startOffset={0.5}
        style={[styles.blur, { top: 0, height: headerHeight + 2 }]}
      />

      <ScreenHeader title="" onBack={onBack} showBack={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    gap: 16,
  },
  image: {
    width: '90%',
    height: 200,
    alignSelf: 'center',
    borderRadius: 40,
    borderCurve: 'continuous',
    backgroundColor: _COLORS.chip,
  },
  blur: {
    position: 'absolute',
    left: 0,
    right: 0,
    pointerEvents: 'none',
  },
});
