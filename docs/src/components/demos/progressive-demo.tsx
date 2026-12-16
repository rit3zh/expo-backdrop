"use client";

import { useState } from "react";

import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { ControlRow } from "@/components/ui/control-row";
import { OptionList } from "@/components/ui/option-list";
import { edgeStyles, TWO_DECIMALS } from "@/config/demos";
import type { EdgeStyle, OptionListItem, ProgressiveCanvasProps } from "@/typings";

import { DemoPanel } from "./demo-panel";
import { ProgressiveCanvas } from "./progressive-canvas";

type Edge = ProgressiveCanvasProps["edge"];

const edges: OptionListItem<Edge>[] = [
	{ value: "top", label: "Top" },
	{ value: "bottom", label: "Bottom" },
];

function ProgressiveDemo() {
	const [edge, setEdge] = useState<Edge>("top");
	const [edgeStyle, setEdgeStyle] = useState<EdgeStyle>("soft");
	const [intensity, setIntensity] = useState(25);
	const [startOffset, setStartOffset] = useState(0);

	return (
		<DemoPanel
			canvas={
				<ProgressiveCanvas
					photo="cat"
					framed
					edge={edge}
					edgeStyle={edgeStyle}
					intensity={intensity}
					startOffset={startOffset}
				/>
			}
			controls={
				<>
					<ControlRow label="edge">
						<OptionList label="edge" value={edge} options={edges} onChange={setEdge} />
					</ControlRow>
					<ControlRow label="edgeStyle">
						<OptionList
							label="edgeStyle"
							value={edgeStyle}
							options={edgeStyles}
							onChange={setEdgeStyle}
						/>
					</ControlRow>
					<ControlRow label="intensity">
						<RangeSlider inline label="intensity" value={intensity} onChange={setIntensity} />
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
				tag: "ProgressiveBlurView",
				props: [
					{ name: "edge", value: edge },
					{ name: "edgeStyle", value: edgeStyle },
					{ name: "intensity", value: intensity },
					{ name: "startOffset", value: startOffset, decimals: 2 },
				],
			}}
		/>
	);
}

export { ProgressiveDemo };
