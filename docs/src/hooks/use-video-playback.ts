import { useInView, useReducedMotion } from "motion/react";
import type { RefObject } from "react";
import { useEffect, useState } from "react";

interface VideoPlaybackOptions {
	/** Holds the video on its first frame while `false`. */
	active?: boolean;
	/** The file that's loaded. A new one starts playing by itself. */
	src?: string;
}

/** Plays a video while it's on screen, until the visitor takes over with the button. */
function useVideoPlayback(
	videoRef: RefObject<HTMLVideoElement | null>,
	{ active = true, src }: VideoPlaybackOptions = {},
) {
	const inView = useInView(videoRef, { amount: 0.4 });
	const reduced = useReducedMotion();
	const [playing, setPlaying] = useState(false);
	/** Set once the visitor pauses or plays by hand; from then on scrolling leaves it alone. */
	const [manual, setManual] = useState(false);

	useEffect(() => {
		const video = videoRef.current;
		if (!video || active) return;
		video.pause();
		video.currentTime = 0;
	}, [videoRef, active]);

	useEffect(() => {
		const video = videoRef.current;
		if (!video || !active || manual) return;
		// Autoplay can be refused, for example in low power mode. The button still works then.
		if (inView && !reduced) video.play().catch(() => undefined);
		else video.pause();
	}, [videoRef, active, src, inView, manual, reduced]);

	function toggle() {
		const video = videoRef.current;
		if (!video) return;
		setManual(true);
		if (video.paused) video.play().catch(() => undefined);
		else video.pause();
	}

	return {
		playing,
		toggle,
		events: { onPlay: () => setPlaying(true), onPause: () => setPlaying(false) },
	};
}

export { useVideoPlayback };
