"use client";

import { useRef } from "react";

import { PlaybackButton } from "@/components/ui/playback-button";
import { useVideoPlayback } from "@/hooks/use-video-playback";

/** A screen recording of the real views on Android and iOS. Plays while it's on screen. */
function DemoVideo() {
	const videoRef = useRef<HTMLVideoElement>(null);
	const { playing, toggle, events } = useVideoPlayback(videoRef);

	return (
		<div className="relative overflow-hidden rounded-[28px] bg-white">
			<video
				ref={videoRef}
				muted
				loop
				playsInline
				preload="none"
				poster="/media/demo-poster.jpg"
				{...events}
				aria-label="Screen recording: a shop page scrolls under a blurred header on an Android phone, then on an iPhone"
				className="block aspect-[1840/1080] w-full"
			>
				<source src="/media/demo.mp4" type="video/mp4" />
			</video>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 rounded-[28px] border border-border"
			/>
			<PlaybackButton playing={playing} onClick={toggle} />
		</div>
	);
}

export { DemoVideo };
