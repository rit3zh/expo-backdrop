"use client";

import { useState } from "react";

import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { ControlRow } from "@/components/ui/control-row";
import { useSmooth } from "@/hooks/use-smooth";
import { materialStyle, tints } from "@/lib/tints";

import { Photo } from "./photo";

/** Every tint over the same picture, at an intensity you pick. */
function TintGrid() {
	const [intensity, setIntensity] = useState(50);

	const strength = useSmooth(intensity);

	return (
		<div>
			<ControlRow label="intensity">
				<RangeSlider inline label="intensity" value={intensity} onChange={setIntensity} />
			</ControlRow>
			<ul className="mt-3 grid list-none! grid-cols-2 gap-x-2 gap-y-4 p-0! sm:grid-cols-3">
				{tints.map((tint) => (
					<li key={tint} className="mt-0! min-w-0">
						<div aria-hidden className="relative h-24 overflow-hidden rounded-[18px]">
							<Photo name="cat" className="object-[50%_46%]" />
							<div
								style={materialStyle(tint, strength / 100)}
								className="material absolute inset-0"
							/>
						</div>
						<p className="mt-1.5 px-1 font-mono text-[11px] leading-snug tracking-[-0.03em] wrap-anywhere text-foreground">
							{tint}
						</p>
					</li>
				))}
			</ul>
		</div>
	);
}

export { TintGrid };
