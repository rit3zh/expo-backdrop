import { useMotionValueEvent, useSpring } from "motion/react";
import { useEffect, useState } from "react";

import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

/** Settles in about a fifth of a second, without overshoot. */
const SPRING = { stiffness: 700, damping: 53 };

/** Follows `value` on a spring, so a click on a slider's track glides there instead of jumping. */
function useSmooth(value: number): number {
	const reduced = usePrefersReducedMotion();
	const spring = useSpring(value, SPRING);
	const [current, setCurrent] = useState(value);

	useEffect(() => {
		spring.set(value);
	}, [spring, value]);

	useMotionValueEvent(spring, "change", setCurrent);

	return reduced ? value : current;
}

export { useSmooth };
