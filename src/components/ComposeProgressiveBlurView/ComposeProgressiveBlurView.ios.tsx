import * as React from 'react';
import { memo } from 'react';
import { View } from 'react-native';
import { COMPONENT_NAMES } from '../../constants';
import type { IComposeProgressiveBlurViewProps } from '../../interfaces';

// Jetpack Compose is Android only. The view wraps real content, so iOS still renders it, unblurred,
// the same as Android versions without support.
const ComposeProgressiveBlurViewBase: React.FC<IComposeProgressiveBlurViewProps> &
  React.FunctionComponent = ({
  children,
  style,
}: IComposeProgressiveBlurViewProps): React.JSX.Element & React.ReactElement & React.ReactNode => {
  return <View style={style}>{children}</View>;
};

ComposeProgressiveBlurViewBase.displayName = `${COMPONENT_NAMES.COMPOSE_PROGRESSIVE_BLUR_VIEW}Base`;

const ComposeProgressiveBlurView: React.NamedExoticComponent<IComposeProgressiveBlurViewProps> =
  memo<IComposeProgressiveBlurViewProps>(ComposeProgressiveBlurViewBase);

export { ComposeProgressiveBlurView };
