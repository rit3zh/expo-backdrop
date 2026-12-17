"use client";

import type { IconNode } from "morphicons/react";
import { MorphIcon } from "morphicons/react";

import { cn } from "@/lib/cn";
import type { PlaybackButtonProps } from "@/typings";

const playIcon: IconNode = [
	[
		"path",
		{
			d: "M7.5 4.8v14.4a.9.9 0 0 0 1.35.75l11.4-7.2a.9.9 0 0 0 0-1.5l-11.4-7.2a.9.9 0 0 0-1.35.75Z",
			fill: "currentColor",
		},
	],
];

const pauseIcon: IconNode = [
	["path", { d: "M6.75 4.5h3v15h-3zM14.25 4.5h3v15h-3z", fill: "currentColor" }],
];

/** Plays or pauses a recording. Sits in its bottom right corner. */
function PlaybackButton({ playing, onClick, className }: PlaybackButtonProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={playing ? "Pause the recording" : "Play the recording"}
			className={cn(
				"absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/70",
				className,
			)}
		>
			<MorphIcon icon={playing ? pauseIcon : playIcon} size={16} reducedMotion="user" />
		</button>
	);
}

export { PlaybackButton };
