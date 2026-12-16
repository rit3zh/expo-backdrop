"use client";

import { useState } from "react";

import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { ControlRow } from "@/components/ui/control-row";
import { OptionList } from "@/components/ui/option-list";
import { edges, TWO_DECIMALS } from "@/config/demos";
import type { BlurEdge } from "@/typings";

import { ComposeCanvas } from "./compose-canvas";
import { DemoPanel } from "./demo-panel";

function ComposeDemo() {
	const [edge, setEdge] = useState<BlurEdge>("bottom");
	const [radius, setRadius] = useState(24);
	const [startOffset, setStartOffset] = useState(0.2);

	return (
		<DemoPanel
			matches="Android"
			canvas={<ComposeCanvas photo="cat" edge={edge} radius={radius} startOffset={startOffset} />}
			controls={
				<>
					<ControlRow label="edge">
						<OptionList label="edge" value={edge} options={edges} onChange={setEdge} />
					</ControlRow>
					<ControlRow label="blurRadius">
						<RangeSlider inline label="blurRadius" max={50} value={radius} onChange={setRadius} />
					</ControlRow>
					<ControlRow label="startOffset">
						<RangeSlider
							inline
							label="startOffset"
							max={1}
							step={0.05}
							format={TWO_DECIMALS}
							value={startOffset}
							onChange={setStartOffset}
						/>
					</ControlRow>
				</>
			}
			code={{
				tag: "ComposeProgressiveBlurView",
				props: [
					{ name: "edge", value: edge },
					{ name: "blurRadius", value: radius },
					{ name: "startOffset", value: startOffset, decimals: 2 },
				],
				child: "<Image source={cover} style={{ width: 300, height: 400 }} />",
			}}
		/>
	);
}

export { ComposeDemo };
