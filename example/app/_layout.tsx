import { useFonts } from 'expo-font';
import { isLiquidGlassAvailable } from 'expo-glass-effect';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { _COLORS, _FONTS, _FONT_SOURCES } from '../constants';
import { isAndroid } from '../constants/platform.constant';

// iOS 26+ blurs content under the bar with its scroll edge effect. Earlier versions need a bar
// material instead, and setting both makes them overlap.
const _HAS_SCROLL_EDGE_EFFECT = isLiquidGlassAvailable();

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts(_FONT_SOURCES);

  if (!fontsLoaded) return null;

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: _COLORS.background },
        }}>
        <Stack.Screen
          name="index"
          options={{
            // Android's toolbar can't blur, so HomeScreen draws its own title and blur there.
            headerShown: !isAndroid,
            headerTransparent: true,
            headerShadowVisible: false,
            headerTintColor: _COLORS.text,
            headerTitleStyle: { fontFamily: _FONTS.bold },
            headerLargeTitleEnabled: true,
            headerLargeTitleStyle: { fontFamily: _FONTS.bold },
            headerLargeTitleShadowVisible: false,
            headerLargeStyle: { backgroundColor: 'transparent' },
            headerBlurEffect: _HAS_SCROLL_EDGE_EFFECT ? undefined : 'systemChromeMaterial',
          }}
        />
      </Stack>
    </>
  );
}
