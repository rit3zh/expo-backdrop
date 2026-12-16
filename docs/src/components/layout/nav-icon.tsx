"use client";

import { MorphIcon } from "morphicons/react";

import { navGlyphs } from "@/config/glyphs";
import type { NavIconProps } from "@/typings";

/** A site link's icon. It morphs into its second shape while the link is `active`. */
function NavIcon({ name, active }: NavIconProps) {
	const { rest, active: shape } = navGlyphs[name];
	return (
		<MorphIcon
			icon={active ? shape : rest}
			size={16}
			strokeWidth={1.75}
			spring="smooth"
			reducedMotion="user"
			className="shrink-0"
		/>
	);
}

export { NavIcon };
