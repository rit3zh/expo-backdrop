import * as React from 'react';
import { memo } from 'react';
import { COMPONENT_NAMES } from '../../constants';
import type { IComposeProgressiveBlurViewProps } from '../../interfaces';
import { createWebUnsupportedError } from '../../utils';

const ComposeProgressiveBlurViewBase: React.FC<IComposeProgressiveBlurViewProps> &
  React.FunctionComponent = (
  _props: IComposeProgressiveBlurViewProps
): React.JSX.Element & React.ReactElement & React.ReactNode => {
  throw createWebUnsupportedError(COMPONENT_NAMES.COMPOSE_PROGRESSIVE_BLUR_VIEW);
};

const ComposeProgressiveBlurView: React.NamedExoticComponent<IComposeProgressiveBlurViewProps> =
  memo<IComposeProgressiveBlurViewProps>(ComposeProgressiveBlurViewBase);

ComposeProgressiveBlurView.displayName = COMPONENT_NAMES.COMPOSE_PROGRESSIVE_BLUR_VIEW;

export { ComposeProgressiveBlurView };
