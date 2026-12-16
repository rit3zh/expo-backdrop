const _SCREENS = [
  {
    id: 'events',
    icon: 'calendar',
    title: 'Events',
    subtitle: 'A feed scrolling under ProgressiveBlurView',
  },
  {
    id: 'hard-edge',
    icon: 'remove',
    title: 'Hard Edge',
    subtitle: 'ProgressiveBlurView cut off at a hairline',
  },
  {
    id: 'compose-blur',
    icon: 'logo-android',
    title: 'Compose Progressive Blur',
    subtitle: 'Photos inside ComposeProgressiveBlurView, Android 13+',
  },
] as const;

export { _SCREENS };
