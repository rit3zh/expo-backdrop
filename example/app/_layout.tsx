import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { _COLORS, _FONT_SOURCES } from '../constants';

export const unstable_settings = {
  anchor: 'index',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts(_FONT_SOURCES);

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          // Screens draw their own titles. A native header on only some of them animates
          // separately from the page, which makes the title jump during transitions.
          headerShown: false,
          contentStyle: { backgroundColor: _COLORS.background },
          // iOS 26+ draws its own soft edge under the status bar, which would stack with ours.
          scrollEdgeEffects: { top: 'hidden' },
        }}
      />
    </>
  );
}
