import * as React from 'react';
import { memo } from 'react';
import { COMPONENT_NAMES } from '../../constants';
import type { IComposeProgressiveBlurViewProps } from '../../interfaces';
import { NativeComposeProgressiveBlurView } from '../../views/NativeComposeProgressiveBlurView';

const ComposeProgressiveBlurViewBase: React.FC<IComposeProgressiveBlurViewProps> &
  React.FunctionComponent = ({
  children,
  ...props
}: IComposeProgressiveBlurViewProps): React.JSX.Element & React.ReactElement & React.ReactNode => {
  return <NativeComposeProgressiveBlurView {...props}>{children}</NativeComposeProgressiveBlurView>;
};

ComposeProgressiveBlurViewBase.displayName = `${COMPONENT_NAMES.COMPOSE_PROGRESSIVE_BLUR_VIEW}Base`;

const ComposeProgressiveBlurView: React.NamedExoticComponent<IComposeProgressiveBlurViewProps> =
  memo<IComposeProgressiveBlurViewProps>(ComposeProgressiveBlurViewBase);

export { ComposeProgressiveBlurView };
