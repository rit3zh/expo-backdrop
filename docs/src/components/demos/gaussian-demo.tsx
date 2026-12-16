"use client";

import { useState } from "react";

import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { ControlRow } from "@/components/ui/control-row";

import { DemoPanel } from "./demo-panel";
import { GaussianCanvas } from "./gaussian-canvas";

function GaussianDemo() {
	const [radius, setRadius] = useState(12);
	const [opaque, setOpaque] = useState(false);

	return (
		<DemoPanel
			canvas={<GaussianCanvas photo="cat" radius={radius} opaque={opaque} />}
			controls={
				<>
					<ControlRow label="blurRadius">
						<RangeSlider inline label="blurRadius" max={40} value={radius} onChange={setRadius} />
					</ControlRow>
					<ControlRow label="opaque">
						<Switch hideLabel label="opaque" checked={opaque} onChange={setOpaque} />
					</ControlRow>
				</>
			}
			code={{
				tag: "GaussianBlurView",
				props: [
					{ name: "blurRadius", value: radius },
					{ name: "opaque", value: opaque },
				],
				child: "<Image source={cover} style={{ width: 300, height: 200 }} />",
			}}
		/>
	);
}

export { GaussianDemo };
