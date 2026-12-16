"use client";

import { useState } from "react";

import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { ControlRow } from "@/components/ui/control-row";
import { OptionList } from "@/components/ui/option-list";
import type { BlurTint, OptionListItem } from "@/typings";

import { BackdropCanvas } from "./backdrop-canvas";
import { DemoPanel } from "./demo-panel";

const options: OptionListItem<BlurTint>[] = [
	{ value: "default", label: "default" },
	{ value: "light", label: "light" },
	{ value: "dark", label: "dark" },
	{ value: "systemThinMaterialDark", label: "systemThinMaterialDark" },
];

function BlurViewDemo() {
	const [intensity, setIntensity] = useState(50);
	const [tint, setTint] = useState<BlurTint>("default");

	return (
		<DemoPanel
			canvas={<BackdropCanvas photo="cat" intensity={intensity} tint={tint} />}
			controls={
				<>
					<ControlRow label="intensity">
						<RangeSlider inline label="intensity" value={intensity} onChange={setIntensity} />
					</ControlRow>
					<ControlRow label="tint">
						<OptionList label="tint" value={tint} options={options} onChange={setTint} />
					</ControlRow>
				</>
			}
			code={{
				tag: "BlurView",
				props: [
					{ name: "intensity", value: intensity },
					{ name: "tint", value: tint },
					{ name: "cornerRadius", value: 28 },
				],
			}}
		/>
	);
}

export { BlurViewDemo };
