"use client";

import { MotionConfig } from "motion/react";

/** Shared motion defaults: honor the OS's reduced-motion setting everywhere. */
function MotionProvider({ children }: Readonly<{ children: React.ReactNode }>) {
	return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export { MotionProvider };
