https://github.com/user-attachments/assets/b8a424d1-ae20-49ae-add5-1e9f758d2922

# expo-backdrop

Native blur views for Expo, built on public iOS and Android APIs only.

## Installation

```bash
bunx expo install expo-backdrop
bunx expo prebuild
```

Needs a [development build](https://docs.expo.dev/develop/development-builds/introduction/). Expo Go is not supported.

## Components

| Component                    | Blurs                                                                |
| ---------------------------- | -------------------------------------------------------------------- |
| `BlurView`                   | What's behind it                                                     |
| `GaussianBlurView`           | Its own children                                                     |
| `ProgressiveBlurView`        | What's behind it, fading from one edge to the opposite               |
| `ComposeProgressiveBlurView` | Its own children, fading from one edge to the opposite. Android only |

All components accept `style` and `children`.

## `BlurView`

```tsx
import { BlurView } from 'expo-backdrop';

<BlurView intensity={80} tint="systemThinMaterialDark" cornerRadius={24} />;
```

| Prop           | Type                  | Default     | Description                                                                |
| -------------- | --------------------- | ----------- | -------------------------------------------------------------------------- |
| `intensity`    | `number`              | `50`        | Blur strength, `0`–`100`                                                   |
| `tint`         | `BlurTint`            | `'default'` | Material applied over the blur                                             |
| `tintColor`    | `ColorValue`          | —           | Custom colour over the blur; replaces `tint` when set                      |
| `blurEnabled`  | `boolean`             | `true`      | `false` renders only the tint                                              |
| `cornerRadius` | `number`              | —           | Uniform radius; clips the blur and its children                            |
| `cornerRadii`  | `BlurViewCornerRadii` | —           | `{ topLeft, topRight, bottomRight, bottomLeft }`; overrides `cornerRadius` |

**Android only**

| Prop                  | Type      | Default | Description                                                             |
| --------------------- | --------- | ------- | ----------------------------------------------------------------------- |
| `blurReductionFactor` | `number`  | `4`     | Divides the radius `intensity` maps to; use it to match iOS             |
| `blurRadius`          | `number`  | —       | Explicit radius in dp; overrides `intensity`                            |
| `downsampleFactor`    | `number`  | `0`     | Downsampling before blurring; higher is cheaper and softer, `0` is auto |
| `blurRounds`          | `number`  | `2`     | Blur passes per capture; more is softer                                 |
| `autoUpdate`          | `boolean` | `true`  | `false` freezes the backdrop over static content                        |

## `GaussianBlurView`

```tsx
import { GaussianBlurView } from 'expo-backdrop';

<GaussianBlurView blurRadius={12}>
  <Image source={cover} style={{ width: 300, height: 200 }} />
</GaussianBlurView>;
```

| Prop         | Type      | Default | Description                                          |
| ------------ | --------- | ------- | ---------------------------------------------------- |
| `blurRadius` | `number`  | `0`     | Blur strength, in points on iOS and dp on Android    |
| `opaque`     | `boolean` | `false` | `false` fades the edges out; `true` keeps them solid |

Matches SwiftUI's `.blur(radius:opaque:)`. Requires Android 12 (API 31)+.

## `ProgressiveBlurView`

```tsx
import { ProgressiveBlurView } from 'expo-backdrop';

<ProgressiveBlurView
  edge="top"
  style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 120, pointerEvents: 'none' }}
/>;
```

| Prop             | Type                  | Default                      | Description                                                             |
| ---------------- | --------------------- | ---------------------------- | ----------------------------------------------------------------------- |
| `edge`           | `ProgressiveBlurEdge` | `'top'`                      | `'top'`, `'bottom'`, `'left'` or `'right'`; where the blur is strongest |
| `edgeStyle`      | `'soft' \| 'hard'`    | `'soft'`                     | `'soft'` fades out; `'hard'` cuts off at a hairline                     |
| `intensity`      | `number`              | `25` on iOS, `50` on Android | Strength at the blurred edge, `0`–`100`                                 |
| `startOffset`    | `number`              | `0`                          | Fraction `0`–`1` from `edge` held at full strength before fading        |
| `tint`           | `BlurTint`            | `'systemUltraThinMaterial'`  | Material the blur uses                                                  |
| `tintColor`      | `ColorValue`          | page background at 85%       | Wash rising to the blurred edge; `'transparent'` turns it off           |
| `scrollFallback` | `boolean`             | `true`                       | Swaps to a gradient while the scroll view behind moves fast             |
| `fallbackColor`  | `ColorValue`          | page background              | Colour of that gradient                                                 |

It finds the scroll view behind it automatically and fades in once content scrolls under its edge, like iOS 26's scroll edge effect. Set `pointerEvents: 'none'` so touches reach the content underneath.

### Hard edge

`edgeStyle="hard"` gives the look of iOS 27's hard scroll edge: the blur grows from nothing at a hairline, under an even wash.

```tsx
<ProgressiveBlurView
  edge="top"
  edgeStyle="hard"
  style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 116, pointerEvents: 'none' }}
/>
```

The wash defaults to near-white or near-black at 80%, depending on the page background; set `tintColor` to change it. `scrollFallback` and `fallbackColor` have no effect. `intensity` defaults to `25` on both platforms and looks the same on each.

On iOS 26+, scroll views also draw their own soft edge under the status bar. Hide it so the two don't stack, for example with `scrollEdgeEffects` in Expo Router or React Navigation's native stack.

## `ComposeProgressiveBlurView`

Android only. Uses the progressive blur added in [Jetpack Compose 1.13](https://developer.android.com/develop/ui/compose/graphics/blur/overview). It blurs its own children, so wrap the content instead of overlaying it:

```tsx
import { ComposeProgressiveBlurView } from 'expo-backdrop';

<ComposeProgressiveBlurView edge="bottom" blurRadius={24} startOffset={0.2}>
  <Image source={cover} style={{ width: 300, height: 400 }} />
</ComposeProgressiveBlurView>;
```

| Prop          | Type                  | Default | Description                                                             |
| ------------- | --------------------- | ------- | ----------------------------------------------------------------------- |
| `edge`        | `ProgressiveBlurEdge` | `'top'` | `'top'`, `'bottom'`, `'left'` or `'right'`; where the blur is strongest |
| `blurRadius`  | `number`              | `24`    | Radius at the blurred edge, in dp; Compose caps it at 150 physical px   |
| `startOffset` | `number`              | `0`     | Fraction `0`–`1` from `edge` held at full strength before fading        |

### Setup

Compose 1.13 is opt-in because it makes the whole app compile against Android SDK 37.1. Add the config plugin, then run `bunx expo prebuild` and rebuild the app:

```json
{
  "expo": {
    "plugins": ["expo-backdrop"]
  }
}
```

Needs Expo SDK 58+ and Android SDK Platform 37.1 installed. Without the plugin, the other components work as usual.

The blur needs Android 13 (API 33)+. On older versions, on iOS, and without the plugin, the children render unblurred.

## `BlurTint`

- `default`, `extraLight`, `light`, `dark`, `regular`, `prominent`
- `systemUltraThinMaterial`, `systemThinMaterial`, `systemMaterial`, `systemThickMaterial`, `systemChromeMaterial`
- Each material with a `Light` or `Dark` suffix, e.g. `systemThinMaterialDark`

## Types

```ts
import type {
  BlurViewProps,
  BlurViewCornerRadii,
  ComposeProgressiveBlurViewProps,
  GaussianBlurViewProps,
  ProgressiveBlurViewProps,
  ProgressiveBlurEdge,
  ProgressiveBlurEdgeStyle,
  BlurTint,
} from 'expo-backdrop';
```

## Platforms

- **iOS** 13+; `ComposeProgressiveBlurView` renders its children unblurred
- **Android**: all components; `GaussianBlurView` needs API 31+, `ComposeProgressiveBlurView` needs API 33+ and the config plugin
- **Web**: not supported; components throw

## License

MIT © 2026 [Ritesh](https://github.com/rit3zh)
