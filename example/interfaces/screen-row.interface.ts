import type { TIconName } from '../types';

interface IScreenRowProps {
  icon: TIconName;
  title: string;
  subtitle: string;
  onPress: () => void;
}

export type { IScreenRowProps };
