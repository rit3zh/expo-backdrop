import { useEffect, type RefObject } from "react";

import { smoothstep } from "@/lib/edges";
import type { BlurEdge } from "@/typings";

/** The blur is fully in once this much content has gone under its edge, in pixels. */
const COVERAGE_FADE_DISTANCE = 24;

/* The constants of `ios/Views/ScrollBlurMonitor.swift`: pixels per second, and seconds. */
const SLOW_SPEED = 500;
const FAST_SPEED = 1500;
const SPEED_SMOOTHING = 0.1;
const FADE_OUT_DURATION = 0.08;
const FADE_IN_DURATION = 0.2;

/**
 * Drives a `ProgressiveBlur` inside `rootRef` the way the native view follows a scroll view. It sets
 * `--reveal`, how much content is under the edge, and `--blur`, which drops to `0` in a fast scroll.
 * Without a `scrollerRef` it follows the page.
 */
function useScrollEdge(
	rootRef: RefObject<HTMLElement | null>,
	edge: Extract<BlurEdge, "top" | "bottom">,
	scrollerRef?: RefObject<HTMLElement | null>,
) {
	useEffect(() => {
		const root = rootRef.current;
		const scroller = scrollerRef ? scrollerRef.current : document.documentElement;
		if (!root || !scroller) return undefined;

		const source = scrollerRef ? scroller : window;
		let offset = scroller.scrollTop;
		let time = 0;
		let speed = 0;
		let blur = 1;
		let frame = 0;

		function reveal() {
			if (!root || !scroller) return;
			const hidden =
				edge === "top"
					? scroller.scrollTop
					: scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;
			root.style.setProperty("--reveal", smoothstep(0, COVERAGE_FADE_DISTANCE, hidden).toFixed(3));
		}

		function step(now: number) {
			if (!root || !scroller) return;
			const elapsed = Math.max((now - time) / 1000, 1 / 240);
			const current = Math.abs(scroller.scrollTop - offset) / elapsed;
			offset = scroller.scrollTop;
			time = now;
			speed += (current - speed) * Math.min(1, elapsed / SPEED_SMOOTHING);

			const target = 1 - smoothstep(SLOW_SPEED, FAST_SPEED, speed);
			const duration = target < blur ? FADE_OUT_DURATION : FADE_IN_DURATION;
			blur += (target - blur) * Math.min(1, elapsed / duration);
			if (Math.abs(target - blur) < 0.01) blur = target;
			root.style.setProperty("--blur", blur.toFixed(3));

			frame = speed < 5 && blur === 1 ? 0 : requestAnimationFrame(step);
		}

		function onScroll() {
			reveal();
			if (frame) return;
			speed = 0;
			// The scroll happened over the frame before this one.
			time = Number(document.timeline.currentTime) - 1000 / 60;
			frame = requestAnimationFrame(step);
		}

		reveal();
		source.addEventListener("scroll", onScroll, { passive: true });
		const observer = new ResizeObserver(reveal);
		observer.observe(scroller);
		return () => {
			source.removeEventListener("scroll", onScroll);
			observer.disconnect();
			cancelAnimationFrame(frame);
			root.style.removeProperty("--blur");
		};
	}, [edge, rootRef, scrollerRef]);
}

export { useScrollEdge };
