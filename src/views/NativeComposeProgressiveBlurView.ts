import { requireNativeView } from 'expo';
import type { ComponentType } from 'react';

import { NATIVE_MODULE_NAME, NATIVE_VIEW_NAMES } from '../constants';
import type { IComposeProgressiveBlurViewProps } from '../interfaces';

const NativeComposeProgressiveBlurView: ComponentType<IComposeProgressiveBlurViewProps> =
  requireNativeView<IComposeProgressiveBlurViewProps>(
    NATIVE_MODULE_NAME,
    NATIVE_VIEW_NAMES.COMPOSE_PROGRESSIVE_BLUR_VIEW
  );

export { NativeComposeProgressiveBlurView };
