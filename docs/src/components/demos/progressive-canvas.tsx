"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

import { useScrollEdge } from "@/hooks/use-scroll-edge";
import { useSmooth } from "@/hooks/use-smooth";
import { cn } from "@/lib/cn";
import type { PhotoName, ProgressiveCanvasProps } from "@/typings";

import { Photo } from "./photo";
import { ProgressiveBlur } from "./progressive-blur";

/** How far the photo is scrolled when it first appears, so there's something under the blur. */
const FIRST_OFFSET = 92;

/** A tall photo scrolls at its own height; a wide one is cropped to be taller than the canvas. */
const heights: Record<PhotoName, string> = { cat: "h-auto", island: "h-[150%]" };

/** How the title and the button trade places when the edge changes. */
const LABEL = {
	initial: { opacity: 0, filter: "blur(6px)" },
	animate: { opacity: 1, filter: "blur(0px)" },
	exit: { opacity: 0, filter: "blur(6px)" },
	transition: { duration: 0.35, ease: "easeInOut" },
} as const;

/** A photo that scrolls under a blurred edge. */
function ProgressiveCanvas({
	photo,
	edge,
	edgeStyle,
	intensity,
	startOffset,
	framed = false,
}: ProgressiveCanvasProps) {
	const rootRef = useRef<HTMLDivElement>(null);
	const scrollerRef = useRef<HTMLDivElement>(null);
	const strength = useSmooth(intensity);
	const offset = useSmooth(startOffset);
	const top = edge === "top";

	useEffect(() => {
		scrollerRef.current?.scrollTo({ top: FIRST_OFFSET });
	}, []);

	useScrollEdge(rootRef, edge, scrollerRef);

	return (
		<div
			ref={rootRef}
			className={cn(
				"relative mx-auto overflow-hidden bg-background text-foreground",
				framed
					? "top-5 h-[calc(100%-2.5rem)] w-[min(22rem,100%-2.5rem)] rounded-[24px]"
					: "size-full",
			)}
		>
			<div
				ref={scrollerRef}
				tabIndex={0}
				role="region"
				aria-label="A photo to scroll"
				className="no-scrollbar h-full overflow-y-auto focus-visible:-outline-offset-2"
			>
				<Photo name={photo} className={heights[photo]} />
			</div>
			<AnimatePresence initial={false}>
				<ProgressiveBlur
					key={`${edge}-${edgeStyle}`}
					edge={edge}
					edgeStyle={edgeStyle}
					intensity={strength}
					startOffset={offset}
					className={top ? "bottom-auto h-24" : "top-auto h-24"}
				/>
				{top ? (
					<motion.p
						key="title"
						{...LABEL}
						className="pointer-events-none absolute inset-x-0 top-0 grid h-14 place-items-center font-semibold"
					>
						Photos
					</motion.p>
				) : (
					<motion.p
						key="button"
						{...LABEL}
						className="pointer-events-none absolute inset-x-0 bottom-4 mx-auto mt-0! w-fit rounded-full bg-foreground px-5 py-2.5 text-sm font-medium whitespace-nowrap text-background"
					>
						Share
					</motion.p>
				)}
			</AnimatePresence>
		</div>
	);
}

export { ProgressiveCanvas };
