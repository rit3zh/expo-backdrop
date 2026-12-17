/*
 * The ripple from Apple's WWDC24 session "Create custom visual effects with SwiftUI":
 * https://developer.apple.com/videos/play/wwdc2024/10151/
 *
 * A sine wave that starts when the front arrives and dies away exponentially behind it. Apple times
 * it in seconds at 1200 points per second. Here the same shape is measured in pixels behind the
 * front, so the front can be as fast as the screen is large.
 */

/** The wave's height, in CSS px. Its first crest moves the page by about half of this. */
const AMPLITUDE = 24;
/** Apple's `frequency` of 15 and `decay` of 8, per pixel behind the front. */
const FREQUENCY = 15 / 1200;
const DECAY = 8 / 1200;
/** How much a full crest brightens the page and a trough darkens it, from 0 to 1. */
const LIGHT = 0.2;
/** The whole ripple, in milliseconds. */
const DURATION = 720;
/** How far past the farthest corner the front runs, so the wave behind it has died down. */
const OVERRUN = 420;
/** The front sets off fast and slows down. `frontAt` is the same curve. */
const FRONT_EASING = "cubic-bezier(0.39, 0.575, 0.565, 1)";

interface Point {
	x: number;
	y: number;
}

/** A ripple on a screen of a given size. `run` is how far its front travels. */
interface Ripple {
	origin: Point;
	width: number;
	height: number;
	run: number;
}

function createRipple(origin: Point): Ripple {
	const width = document.documentElement.clientWidth;
	const height = window.innerHeight;
	const corner = Math.hypot(
		Math.max(origin.x, width - origin.x),
		Math.max(origin.y, height - origin.y),
	);
	return { origin, width, height, run: corner + OVERRUN };
}

/** How far the front has come, at a `progress` from 0 to 1. */
function frontAt({ run }: Ripple, progress: number): number {
	return run * Math.sin((progress * Math.PI) / 2);
}

/** The wave's height, from -1 to 1, at a `distance` from the origin. */
function waveAt(ripple: Ripple, distance: number, progress: number): number {
	const behind = frontAt(ripple, progress) - distance;
	if (behind <= 0) return 0;
	// At the very center the wave has no direction, so it starts from nothing there.
	const near = Math.min(distance / 60, 1);
	const settle = 1 - progress ** 4;
	return Math.sin(FREQUENCY * behind) * Math.exp(-DECAY * behind) * near * settle;
}

export { AMPLITUDE, createRipple, DURATION, FRONT_EASING, LIGHT, waveAt, type Point, type Ripple };
