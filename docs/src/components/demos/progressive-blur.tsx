"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { clamp, FADE, masked, percent, smoothstep } from "@/lib/edges";
import { materialStyle } from "@/lib/tints";
import type { BlurEdge, ProgressiveBlurProps } from "@/typings";

/* The constants of `ios/Views/ProgressiveBlurView.swift`, under the same names. */
const FADE_SAMPLES = 5;
const BLUR_SCALE = 1.25;
const BLUR_RAMP_SHARE = 0.6;
const WASH_OPACITY = 0.85;
const HARD_BLUR_LAYERS = 3;
const HARD_BLUR_SCALE = 0.42;
const HARD_BLUR_RAMP_SHARE = 0.3;

/** How much shows: content under the edge, times the fade when the view comes or goes. */
const COVERAGE = "var(--reveal, 1) * var(--fade, 1)";

/** A hairline is one device pixel: browsers round a thinner border up to that. */
const hairlines: Record<BlurEdge, string> = {
	top: "inset-x-0 bottom-0 border-b-[0.1px]",
	bottom: "inset-x-0 top-0 border-t-[0.1px]",
	left: "inset-y-0 right-0 border-r-[0.1px]",
	right: "inset-y-0 left-0 border-l-[0.1px]",
};

/** Opacity that eases from nothing at `from` to full at `to`, as fractions of the way to `edge`. */
function rising(edge: BlurEdge, from: number, to: number) {
	const stops = Array.from({ length: FADE_SAMPLES + 1 }, (_, sample) => {
		const t = sample / FADE_SAMPLES;
		return `rgb(0 0 0 / ${smoothstep(0, 1, t).toFixed(3)}) ${percent(from + (to - from) * t)}`;
	});
	return masked(`linear-gradient(to ${edge}, ${stops.join(", ")})`);
}

/**
 * `ProgressiveBlurView` as iOS draws it. A soft edge is one blur with one radius, faded out by a
 * mask under a wash of the page background. The radius itself never varies. A hard edge stacks three
 * lighter blurs that start just inside a hairline, under an even wash.
 *
 * `useScrollEdge` drives `--reveal` and `--blur` on a parent.
 */
function ProgressiveBlur({
	edge,
	edgeStyle = "soft",
	intensity,
	startOffset = 0,
	tint = "systemUltraThinMaterial",
	className,
}: ProgressiveBlurProps) {
	const hard = edgeStyle === "hard";
	const strength = clamp(intensity / 100);
	const fadeLength = 1 - clamp(startOffset);
	const root = cn("pointer-events-none absolute inset-0 rounded-[inherit]", className);
	const layer = "absolute inset-0 rounded-[inherit]";

	if (hard) {
		const band = (fadeLength * HARD_BLUR_RAMP_SHARE) / HARD_BLUR_LAYERS;
		const material = materialStyle(
			tint,
			(strength * HARD_BLUR_SCALE) / Math.sqrt(HARD_BLUR_LAYERS),
		);
		const opacity = strength === 0 ? 0 : `calc(${COVERAGE})`;
		return (
			<motion.div aria-hidden {...FADE} className={root}>
				{Array.from({ length: HARD_BLUR_LAYERS }, (_, index) => (
					<div
						key={index}
						style={{ ...material, ...rising(edge, band * index, band * (index + 1)), opacity }}
						className={cn("material", layer)}
					/>
				))}
				<div
					style={{ opacity }}
					className={cn(layer, "bg-[rgb(249_249_249/0.8)] dark:bg-[rgb(23_23_23/0.8)]")}
				/>
				<div
					style={{ opacity }}
					className={cn("absolute border-black/8 dark:border-white/8", hairlines[edge])}
				/>
			</motion.div>
		);
	}

	const blurred = strength === 0 ? "0" : `${COVERAGE} * var(--blur, 1)`;
	return (
		<motion.div aria-hidden {...FADE} className={root}>
			<div
				style={{
					...materialStyle(tint, strength * BLUR_SCALE),
					...rising(edge, 0, fadeLength * BLUR_RAMP_SHARE),
					opacity: `calc(${blurred})`,
				}}
				className={cn("material", layer)}
			/>
			<div
				style={{
					...rising(edge, 0, fadeLength),
					opacity: `calc(${WASH_OPACITY} * ${blurred})`,
				}}
				className={cn(layer, "bg-background")}
			/>
			{/* Stands in for the blur while the content moves fast. */}
			<div
				style={{
					...rising(edge, 0, fadeLength),
					opacity: `calc(${strength} * ${COVERAGE} * (1 - var(--blur, 1)))`,
				}}
				className={cn(layer, "bg-background")}
			/>
		</motion.div>
	);
}

export { ProgressiveBlur };
