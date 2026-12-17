import { createBender, type Bender } from "./shader";
import { createRipple, DURATION, FRONT_EASING, type Point, type Ripple } from "./wave";

/** A wave drawn before it's needed, so a click starts right away. */
let prepared: { ripple: Ripple; bender: Bender } | undefined;
let stopCurrent: (() => void) | undefined;

function canTransition(): boolean {
	return (
		"startViewTransition" in document &&
		!window.matchMedia("(prefers-reduced-motion: reduce)").matches
	);
}

/** Only Chromium runs SVG filters on the GPU. Elsewhere the ripple would stutter. */
function canRipple(): boolean {
	return canTransition() && navigator.vendor.startsWith("Google");
}

function sameRipple(a: Ripple, b: Ripple): boolean {
	return (
		a.origin.x === b.origin.x &&
		a.origin.y === b.origin.y &&
		a.width === b.width &&
		a.height === b.height
	);
}

function discardPrepared() {
	prepared?.bender.remove();
	prepared = undefined;
}

/**
 * Gets a ripple from `origin` ready, for when a click looks likely. Having the filter on the page
 * already, flat, also spares the first ripple the time the GPU takes to learn it.
 */
function prepareRipple(origin: Point) {
	if (!canRipple() || stopCurrent) return;
	const ripple = createRipple(origin);
	if (prepared && sameRipple(prepared.ripple, ripple)) return;
	discardPrepared();
	prepared = { ripple, bender: createBender(ripple) };
}

/**
 * Runs `change`, which switches the theme, and lets the new theme ripple out from `origin`. Other
 * browsers than Chromium cross-fade instead, or just switch if the visitor asked for less motion.
 */
async function rippleTheme(origin: Point, change: () => void) {
	if (!canRipple()) {
		if (!canTransition()) return change();
		// Rejects when a quick second click skips it. The theme has still changed.
		document.startViewTransition(change).ready.catch(() => undefined);
		return;
	}

	stopCurrent?.();
	prepareRipple(origin);
	if (!prepared) return change();
	const { ripple, bender } = prepared;
	prepared = undefined;

	const root = document.documentElement;
	root.dataset.rippling = "";
	const variables = {
		"--ripple-origin": `${ripple.origin.x}px ${ripple.origin.y}px`,
		"--ripple-run": `${ripple.run}px`,
		"--ripple-duration": `${DURATION}ms`,
		"--ripple-easing": FRONT_EASING,
	};
	for (const [name, value] of Object.entries(variables)) root.style.setProperty(name, value);
	let frame = 0;

	function stop() {
		if (stopCurrent !== stop) return;
		stopCurrent = undefined;
		cancelAnimationFrame(frame);
		bender.remove();
		delete root.dataset.rippling;
		for (const name of Object.keys(variables)) root.style.removeProperty(name);
	}
	stopCurrent = stop;

	const transition = document.startViewTransition(change);
	try {
		await transition.ready;
		if (stopCurrent !== stop) return;

		const reveal = document
			.getAnimations()
			.find((animation) => (animation as CSSAnimation).animationName === "theme-ripple-reveal");

		// The wave reads the reveal's clock, so its front stays on the edge of the new theme.
		const step = () => {
			bender.show(Math.min(Number(reveal?.currentTime ?? DURATION) / DURATION, 1));
			frame = requestAnimationFrame(step);
		};
		step();
		await transition.finished;
	} catch {
		// A newer transition, or a hidden tab, skipped this one. The theme has still changed.
	} finally {
		stop();
	}
}

export { discardPrepared as cancelPreparedRipple, prepareRipple, rippleTheme };
