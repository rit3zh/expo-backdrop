"use client";

import { useState } from "react";

import { OptionList } from "@/components/ui/option-list";
import { useIsAndroid } from "@/hooks/use-is-android";
import { cn } from "@/lib/cn";
import type { OptionListItem } from "@/typings";

type HeroPlatform = "ios" | "android";

const platforms: OptionListItem<HeroPlatform>[] = [
	{ value: "ios", label: "iOS" },
	{ value: "android", label: "Android" },
];

const images: Record<HeroPlatform, { src: string; alt: string }> = {
	ios: {
		src: "/hero/ios.webp",
		alt: "The top of an iPhone: a photo of a rainbow arch blurs progressively under the status bar",
	},
	android: {
		src: "/hero/android.webp",
		alt: "The top of a Pixel: a photo of a rainbow arch blurs progressively under the status bar",
	},
};

/** The same screen on an iPhone and a Pixel. Opens on the visitor's own platform. */
function HomeHero() {
	const isAndroid = useIsAndroid();
	const [picked, setPicked] = useState<HeroPlatform>();
	const platform = picked ?? (isAndroid ? "android" : "ios");

	return (
		<section aria-label="On iOS and Android">
			{/* Narrow screens trim the empty space at the sides, so the phone stays large. */}
			<div className="relative aspect-[19/10] overflow-hidden sm:aspect-[1730/670]">
				{platforms.map(({ value }) => (
					// Already sized for the page, and the Worker serves files as they are.
					// eslint-disable-next-line @next/next/no-img-element
					<img
						key={value}
						src={images[value].src}
						alt={images[value].alt}
						aria-hidden={value !== platform}
						draggable={false}
						fetchPriority={value === platform ? "high" : "low"}
						className={cn(
							"absolute inset-0 size-full object-cover object-bottom transition-opacity duration-300 select-none",
							value !== platform && "opacity-0",
						)}
					/>
				))}
			</div>
			<OptionList
				label="Platform"
				value={platform}
				options={platforms}
				onChange={setPicked}
				className="mt-3"
			/>
		</section>
	);
}

export { HomeHero };
