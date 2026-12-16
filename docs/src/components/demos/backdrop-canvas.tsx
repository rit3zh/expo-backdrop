"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useRef, type KeyboardEvent } from "react";

import { useSmooth } from "@/hooks/use-smooth";
import { materialStyle } from "@/lib/tints";
import type { BackdropCanvasProps } from "@/typings";

import { Photo } from "./photo";

/** How far an arrow key moves the card, in pixels. */
const STEP = 32;

const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

/** A blurred card to drag over a picture: everything behind it goes soft. */
function BackdropCanvas({ photo, priority, intensity, tint }: BackdropCanvasProps) {
	const stageRef = useRef<HTMLDivElement>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const strength = useSmooth(intensity);

	function nudge(event: KeyboardEvent) {
		const moves: Record<string, [number, number]> = {
			ArrowLeft: [-1, 0],
			ArrowRight: [1, 0],
			ArrowUp: [0, -1],
			ArrowDown: [0, 1],
		};
		const move = moves[event.key];
		const stage = stageRef.current;
		const card = cardRef.current;
		if (!move || !stage || !card) return;
		event.preventDefault();
		const roomX = (stage.clientWidth - card.offsetWidth) / 2;
		const roomY = (stage.clientHeight - card.offsetHeight) / 2;
		const clamp = (value: number, room: number) => Math.min(Math.max(value, -room), room);
		animate(x, clamp(x.get() + move[0] * STEP, roomX), SPRING);
		animate(y, clamp(y.get() + move[1] * STEP, roomY), SPRING);
	}

	return (
		<div ref={stageRef} className="relative grid size-full place-items-center overflow-hidden">
			<Photo name={photo} priority={priority} className="absolute inset-0 object-[50%_55%]" />
			<motion.div
				ref={cardRef}
				role="group"
				tabIndex={0}
				aria-label="Blurred card. Drag it, or move it with the arrow keys."
				onKeyDown={nudge}
				drag
				dragConstraints={stageRef}
				dragElastic={0.12}
				dragTransition={{ bounceStiffness: 420, bounceDamping: 34 }}
				whileTap={{ scale: 1.03 }}
				style={{ x, y, ...materialStyle(tint, strength / 100) }}
				className="material relative h-40 w-60 cursor-grab touch-none rounded-continuous-28 focus-visible:outline-white active:cursor-grabbing max-sm:h-32 max-sm:w-48"
			/>
		</div>
	);
}

export { BackdropCanvas };
