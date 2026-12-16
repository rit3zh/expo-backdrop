"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { FADE, masked, percent } from "@/lib/edges";
import type { VariableBlurProps } from "@/typings";

const LAYERS = 7;

/** Compose draws a Gaussian with a sigma of half the radius and cuts it off there. CSS doesn't cut. */
const SIGMA_PER_RADIUS = 0.44;

/**
 * A blur whose radius grows towards one edge, as in Jetpack Compose 1.13. Only
 * `ComposeProgressiveBlurView` does this; `ProgressiveBlurView` fades a single blur instead.
 *
 * It is a stack of masked backdrop blurs. Blurs add up in quadrature, so each layer carries only the
 * difference from the one below it.
 */
function VariableBlur({ edge, radius, startOffset = 0, className }: VariableBlurProps) {
	const ramp = 1 - Math.min(Math.max(startOffset, 0), 1);
	const sigma = radius * SIGMA_PER_RADIUS;

	const layers = Array.from({ length: LAYERS }, (_, index) => {
		const from = index / LAYERS;
		const to = (index + 1) / LAYERS;
		const filter = `blur(calc(${(sigma * Math.sqrt(to ** 2 - from ** 2)).toFixed(2)}px * var(--fade, 1)))`;
		return {
			backdropFilter: filter,
			WebkitBackdropFilter: filter,
			...masked(
				`linear-gradient(to ${edge}, transparent ${percent(from * ramp)}, #000 ${percent(to * ramp)})`,
			),
		};
	});

	return (
		<motion.div
			aria-hidden
			{...FADE}
			className={cn("pointer-events-none absolute inset-0 rounded-[inherit]", className)}
		>
			{layers.map((style, index) => (
				<div key={index} style={style} className="absolute inset-0 rounded-[inherit]" />
			))}
		</motion.div>
	);
}

export { VariableBlur };
