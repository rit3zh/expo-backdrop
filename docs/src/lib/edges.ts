import type { CSSProperties } from "react";

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);

/** Eases from `0` at `from` to `1` at `to`. */
function smoothstep(from: number, to: number, value: number): number {
	const t = clamp((value - from) / (to - from));
	return t * t * (3 - 2 * t);
}

const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

function masked(gradient: string): CSSProperties {
	return { maskImage: gradient, WebkitMaskImage: gradient };
}

/**
 * Fades a blur in and out inside `AnimatePresence`, through a variable its layers read. Opacity on
 * their parent would cut them off from the page behind them.
 */
const FADE = {
	initial: { "--fade": 0 },
	animate: { "--fade": 1 },
	exit: { "--fade": 0 },
	transition: { duration: 0.35, ease: "easeInOut" },
} as const;

export { clamp, FADE, masked, percent, smoothstep };
