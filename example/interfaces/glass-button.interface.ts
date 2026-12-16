import type { TIconName } from '../types';

interface IGlassButtonProps {
  icon: TIconName;
  onPress?: () => void;
  accessibilityLabel?: string;
}

export type { IGlassButtonProps };
