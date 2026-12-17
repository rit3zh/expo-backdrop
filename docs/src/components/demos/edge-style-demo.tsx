"use client";

import { useState } from "react";

import { ControlRow } from "@/components/ui/control-row";
import { OptionList } from "@/components/ui/option-list";
import { edgeStyles } from "@/config/demos";
import type { EdgeStyle } from "@/typings";

import { DemoPanel } from "./demo-panel";
import { EdgeRecording } from "./edge-recording";

/** The two ways the blur can end, recorded on iOS. */
function EdgeStyleDemo() {
	const [edgeStyle, setEdgeStyle] = useState<EdgeStyle>("soft");

	return (
		<DemoPanel
			canvasClassName="relative mx-5 h-[19rem] rounded-none sm:h-[30rem] border-b border-border"
			canvas={edgeStyles.map(({ value }) => (
				<EdgeRecording key={value} edgeStyle={value} active={value === edgeStyle} />
			))}
			controls={
				<ControlRow label="edgeStyle">
					<OptionList
						label="edgeStyle"
						value={edgeStyle}
						options={edgeStyles}
						onChange={setEdgeStyle}
					/>
				</ControlRow>
			}
			code={{
				tag: "ProgressiveBlurView",
				props: [
					{ name: "edge", value: "top" },
					{ name: "edgeStyle", value: edgeStyle },
				],
			}}
			caption="A recording of the native view on iOS."
		/>
	);
}

export { EdgeStyleDemo };
