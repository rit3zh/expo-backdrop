"use client";

import { AnimatePresence } from "motion/react";

import { useSmooth } from "@/hooks/use-smooth";
import type { ComposeCanvasProps } from "@/typings";

import { Photo } from "./photo";
import { VariableBlur } from "./variable-blur";

/** A photo that melts away towards one edge. */
function ComposeCanvas({ photo, edge, radius, startOffset }: ComposeCanvasProps) {
	const strength = useSmooth(radius);
	const offset = useSmooth(startOffset);

	return (
		<div className="grid size-full place-items-center p-6">
			{/* The mask makes the card its own backdrop, so the panel behind can't bleed into the corners. */}
			<div className="relative aspect-4/5 h-full overflow-hidden rounded-[28px] [mask-image:linear-gradient(#000,#000)]">
				<Photo name={photo} className="object-[50%_60%]" />
				<AnimatePresence initial={false}>
					<VariableBlur key={edge} edge={edge} radius={strength} startOffset={offset} />
				</AnimatePresence>
			</div>
		</div>
	);
}

export { ComposeCanvas };
