<p align="center">
  <img src="https://backdrop.rit3zh.dev/hero/ios.webp" width="720" alt="The top of an iPhone: a photo of a rainbow arch blurs progressively under the status bar" />
</p>

# expo-backdrop

Native blur views for Expo and React Native, built on public iOS and Android APIs only.

**[Read the docs →](https://backdrop.rit3zh.dev/docs)**

## Install

```bash
bunx expo install expo-backdrop
bunx expo prebuild
```

Needs a [development build](https://docs.expo.dev/develop/development-builds/introduction/). Expo Go is not supported.

## Usage

```tsx
import { BlurView } from 'expo-backdrop';

<BlurView intensity={80} tint="systemThinMaterialDark" cornerRadius={24} />;
```

## Components

| Component                                                                                      | Blurs                                                                                                                                     |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| [`BlurView`](https://backdrop.rit3zh.dev/docs/blur-view)                                       | What's behind it                                                                                                                          |
| [`ProgressiveBlurView`](https://backdrop.rit3zh.dev/docs/progressive-blur-view)                | What's behind it, fading from one edge                                                                                                    |
| [`GaussianBlurView`](https://backdrop.rit3zh.dev/docs/gaussian-blur-view)                      | Its own children                                                                                                                          |
| [`ComposeProgressiveBlurView`](https://backdrop.rit3zh.dev/docs/compose-progressive-blur-view) | Its own children, fading from one edge. Android only, [needs setup](https://backdrop.rit3zh.dev/docs/compose-progressive-blur-view#setup) |

Works on iOS 16.4+ and Android. Some components need a newer Android version; see [platform support](https://backdrop.rit3zh.dev/docs/platforms).

## License

MIT © 2026 [Ritesh](https://github.com/rit3zh)
