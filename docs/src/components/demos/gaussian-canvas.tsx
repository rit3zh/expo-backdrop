"use client";

import { motion } from "motion/react";

import { useSmooth } from "@/hooks/use-smooth";
import type { GaussianCanvasProps } from "@/typings";

import { Photo } from "./photo";

/**
 * A picture that blurs itself. SwiftUI's radius is the same number in CSS. `opaque` is a second copy
 * on top, so turning it on is a fade: a backdrop blur never reads past the picture, which keeps its
 * edges solid.
 */
function GaussianCanvas({ photo, radius, opaque }: GaussianCanvasProps) {
	const strength = useSmooth(radius);
	const filter = `blur(${strength.toFixed(2)}px)`;

	return (
		<div className="grid size-full place-items-center">
			<div className="relative aspect-3/2 w-[min(20rem,72%)]">
				<motion.div
					initial={false}
					animate={{ opacity: opaque ? 0 : 1 }}
					transition={{ duration: 0.35 }}
					className="size-full"
				>
					<div style={{ filter }} className="size-full">
						<Photo name={photo} className="object-[50%_55%]" />
					</div>
				</motion.div>
				<motion.div
					initial={false}
					animate={{ opacity: opaque ? 1 : 0 }}
					transition={{ duration: 0.35 }}
					className="absolute inset-0 overflow-hidden"
				>
					<Photo name={photo} className="object-[50%_55%]" />
					<div
						style={{ backdropFilter: filter, WebkitBackdropFilter: filter }}
						className="absolute inset-0"
					/>
				</motion.div>
			</div>
		</div>
	);
}

export { GaussianCanvas };
