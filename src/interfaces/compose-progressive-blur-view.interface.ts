import type { TProgressiveBlurEdge } from '../types';
import type { IBlurSurfaceProps } from './blur-surface.interface';

interface IComposeProgressiveBlurViewProps extends IBlurSurfaceProps {
  /**
   * The edge where the blur is strongest. It fades to fully clear at the opposite edge.
   * @default 'top'
   */
  edge?: TProgressiveBlurEdge;
  /**
   * Blur radius at `edge`, in dp. Compose caps it at 150 physical pixels.
   * @default 24
   */
  blurRadius?: number;
  /**
   * Fraction of the view, from `0` to `1` and measured from `edge`, that stays at full strength
   * before the fade begins.
   * @default 0
   */
  startOffset?: number;
}

export type { IComposeProgressiveBlurViewProps };
