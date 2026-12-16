"use client";

import type { IconNode } from "morphicons/react";
import { MorphIcon } from "morphicons/react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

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

/** A screen recording of the real views on Android and iOS. Plays while it's on screen. */
function DemoVideo() {
	const videoRef = useRef<HTMLVideoElement>(null);
	const inView = useInView(videoRef, { amount: 0.4 });
	const reduced = useReducedMotion();
	const [playing, setPlaying] = useState(false);
	/** Set once the visitor pauses or plays by hand; from then on scrolling leaves it alone. */
	const [manual, setManual] = useState(false);

	useEffect(() => {
		const video = videoRef.current;
		if (!video || manual) return;
		// Autoplay can be refused, for example in low power mode. The button still works then.
		if (inView && !reduced) video.play().catch(() => undefined);
		else video.pause();
	}, [inView, manual, reduced]);

	function toggle() {
		const video = videoRef.current;
		if (!video) return;
		setManual(true);
		if (video.paused) video.play().catch(() => undefined);
		else video.pause();
	}

	return (
		<div className="relative overflow-hidden rounded-[28px] bg-white">
			<video
				ref={videoRef}
				muted
				loop
				playsInline
				preload="none"
				poster="/media/demo-poster.jpg"
				onPlay={() => setPlaying(true)}
				onPause={() => setPlaying(false)}
				aria-label="Screen recording: a shop page scrolls under a blurred header on an Android phone, then on an iPhone"
				className="block aspect-[1840/1080] w-full"
			>
				<source src="/media/demo.mp4" type="video/mp4" />
			</video>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 rounded-[28px] border border-border"
			/>
			<button
				type="button"
				onClick={toggle}
				aria-label={playing ? "Pause the recording" : "Play the recording"}
				className="absolute right-3 bottom-3 grid size-10 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/70"
			>
				<MorphIcon icon={playing ? pauseIcon : playIcon} size={16} reducedMotion="user" />
			</button>
		</div>
	);
}

export { DemoVideo };
