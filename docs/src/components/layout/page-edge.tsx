"use client";

import { useRef } from "react";

import { ProgressiveBlur } from "@/components/demos/progressive-blur";
import { useScrollEdge } from "@/hooks/use-scroll-edge";

/** The page's own progressive blur, along the bottom. It clears as you reach the end. */
function PageEdge() {
	const rootRef = useRef<HTMLDivElement>(null);
	useScrollEdge(rootRef, "bottom");

	return (
		<div
			ref={rootRef}
			aria-hidden
			className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-16"
		>
			<ProgressiveBlur edge="bottom" intensity={25} />
		</div>
	);
}

export { PageEdge };
