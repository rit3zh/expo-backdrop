import type { _SCREENS } from '../constants';

type TScreen = (typeof _SCREENS)[number]['id'];

export type { TScreen };
