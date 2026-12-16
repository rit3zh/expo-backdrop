import { cn } from "@/lib/cn";
import type { PhotoProps } from "@/typings";

/** One of the pictures the demos blur. Decorative: the demos describe themselves. */
function Photo({ name, priority = false, className }: PhotoProps) {
	return (
		// Already sized for the page, and the Worker serves files as they are.
		// eslint-disable-next-line @next/next/no-img-element
		<img
			src={`/photos/${name}.jpg`}
			alt=""
			draggable={false}
			fetchPriority={priority ? "high" : undefined}
			className={cn("pointer-events-none size-full object-cover select-none", className)}
		/>
	);
}

export { Photo };
