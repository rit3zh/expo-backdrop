"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { BackdropCanvas } from "@/components/demos/backdrop-canvas";
import { ComposeCanvas } from "@/components/demos/compose-canvas";
import { GaussianCanvas } from "@/components/demos/gaussian-canvas";
import { ProgressiveCanvas } from "@/components/demos/progressive-canvas";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { OptionList } from "@/components/ui/option-list";
import type { OptionListItem } from "@/typings";

type Stage = "backdrop" | "gaussian" | "progressive" | "compose";

const stages: OptionListItem<Stage>[] = [
	{ value: "backdrop", label: "Backdrop" },
	{ value: "gaussian", label: "Gaussian" },
	{ value: "progressive", label: "Progressive" },
	{ value: "compose", label: "Compose" },
];

/** One stage, four components: pick one and set how strong it is. */
function HomeStage() {
	const [stage, setStage] = useState<Stage>("backdrop");
	const [strength, setStrength] = useState(50);

	return (
		<section aria-label="Try the components">
			<div className="relative h-[24rem] overflow-hidden rounded-[28px] bg-surface sm:h-[27rem]">
				<AnimatePresence initial={false}>
					<motion.div
						key={stage}
						initial={{ opacity: 0, filter: "blur(12px)" }}
						animate={{ opacity: 1, filter: "blur(0px)" }}
						exit={{ opacity: 0, filter: "blur(12px)" }}
						transition={{ duration: 0.4, ease: "easeInOut" }}
						className="absolute inset-0"
					>
						{stage === "backdrop" && (
							<BackdropCanvas photo="island" priority intensity={strength} tint="default" />
						)}
						{stage === "gaussian" && (
							<GaussianCanvas photo="island" radius={strength * 0.4} opaque={false} />
						)}
						{stage === "progressive" && (
							<ProgressiveCanvas
								photo="island"
								edge="top"
								edgeStyle="soft"
								intensity={strength}
								startOffset={0}
							/>
						)}
						{stage === "compose" && (
							<ComposeCanvas
								photo="island"
								edge="bottom"
								radius={strength * 0.5}
								startOffset={0.2}
							/>
						)}
					</motion.div>
				</AnimatePresence>
			</div>
			<div className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
				<OptionList label="Component" value={stage} options={stages} onChange={setStage} />
				<div className="w-full max-sm:px-3 sm:w-56">
					<RangeSlider inline label="Blur strength" value={strength} onChange={setStrength} />
				</div>
			</div>
		</section>
	);
}

export { HomeStage };
