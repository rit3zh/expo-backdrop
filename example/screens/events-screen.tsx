import { ScrollView, StyleSheet, View } from 'react-native';

import { EventCard, FeedFooter, FeedHeader, StoryRow } from '../components';
import { _COLORS, _EVENTS, _GUTTER, _STORIES } from '../constants';
import { useFeedLayout } from '../hooks';
import type { IScreenProps } from '../interfaces';

export default function EventsScreen({ onBack }: IScreenProps) {
  const { headerHeight, footerHeight } = useFeedLayout();

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: headerHeight + 8, paddingBottom: footerHeight + 12 }}>
        <StoryRow stories={_STORIES} />

        {_EVENTS.map((event, index) => (
          <View key={event.id}>
            {index > 0 && <View style={styles.separator} />}
            <EventCard event={event} />
          </View>
        ))}
      </ScrollView>

      <FeedHeader onBack={onBack} />
      <FeedFooter />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: _COLORS.background,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginHorizontal: _GUTTER,
    backgroundColor: _COLORS.hairline,
  },
});
