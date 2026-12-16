"use client";

import { Calligraph } from "calligraph";

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";
import type { MorphProps } from "@/typings";

/**
 * Text that flows into its next value: letters both share slide over, the rest fade. Numbers roll
 * like a counter. Screen readers get the plain text, not one letter at a time.
 */
function Morph({ children, number = false, autoSize = true, className }: MorphProps) {
	const reduced = usePrefersReducedMotion();
	if (reduced) return <span className={className}>{children}</span>;

	return (
		<span className={cn("relative inline-block whitespace-pre", className)}>
			<span className="sr-only select-none">{children}</span>
			<Calligraph
				aria-hidden
				variant={number ? "slots" : "text"}
				animation="smooth"
				stagger={0}
				autoSize={autoSize}
				// Inline rather than flex, so that selecting the text copies it as one line.
				style={number ? undefined : { display: "inline-block", position: "relative" }}
			>
				{children}
			</Calligraph>
		</span>
	);
}

export { Morph };
