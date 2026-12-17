"use client";

import { useRef } from "react";

import { PlaybackButton } from "@/components/ui/playback-button";
import { useIsWebKit } from "@/hooks/use-is-webkit";
import { useVideoPlayback } from "@/hooks/use-video-playback";
import { cn } from "@/lib/cn";
import type { EdgeRecordingProps, EdgeStyle } from "@/typings";

const labels: Record<EdgeStyle, string> = {
	soft: "Screen recording: a list scrolls under the top of an iPhone, where the blur fades out",
	hard: "Screen recording: a list scrolls under the top of an iPhone, where the blur stops at a hairline",
};

/** An iPhone running the real view, cut out of its background. Plays while it's on screen. */
function EdgeRecording({ edgeStyle, active }: EdgeRecordingProps) {
	const videoRef = useRef<HTMLVideoElement>(null);
	// No one format is transparent everywhere: WebKit needs HEVC, the others need VP9. WebKit also
	// plays VP9, but on black, so a list of sources would let it pick the wrong one.
	const src = `/media/progressive-${edgeStyle}.${useIsWebKit() ? "mov" : "webm"}`;
	const { playing, toggle, events } = useVideoPlayback(videoRef, { active, src });

	return (
		<div
			inert={!active}
			className={cn(
				"absolute inset-0 transition-opacity duration-300",
				!active && "pointer-events-none opacity-0",
			)}
		>
			<video
				ref={videoRef}
				src={src}
				muted
				loop
				playsInline
				preload="none"
				poster={`/media/progressive-${edgeStyle}.webp`}
				{...events}
				aria-label={labels[edgeStyle]}
				className="block size-full object-contain object-bottom"
			/>
			<PlaybackButton playing={playing} onClick={toggle} />
		</div>
	);
}

export { EdgeRecording };
