import type { ComponentProps, ReactNode } from "react";

interface CopyButtonProps {
	value: string;
	/** Hide it until the surrounding `group` is hovered. */
	reveal?: boolean;
	className?: string;
}

interface MorphProps {
	children: string;
	/** Roll the digits instead of sliding the letters. */
	number?: boolean;
	/** Animate the width along with the text. Turn it off where the width is fixed. */
	autoSize?: boolean;
	className?: string;
}

interface InstallCommandProps {
	command: string;
	className?: string;
}

interface OptionListItem<T extends string> {
	value: T;
	label: string;
}

interface OptionListProps<T extends string> {
	label: string;
	value: T;
	options: OptionListItem<T>[];
	onChange: (value: T) => void;
	className?: string;
}

/** A labeled row in a demo's controls. */
interface ControlRowProps {
	label: string;
	children: ReactNode;
}

/** A round button that's only an icon. `label` says what pressing it does. */
interface IconButtonProps extends Omit<ComponentProps<"button">, "type" | "aria-label"> {
	label: string;
}

interface PlaybackButtonProps {
	playing: boolean;
	onClick: () => void;
	className?: string;
}

export type {
	ControlRowProps,
	CopyButtonProps,
	IconButtonProps,
	InstallCommandProps,
	MorphProps,
	OptionListItem,
	OptionListProps,
	PlaybackButtonProps,
};
