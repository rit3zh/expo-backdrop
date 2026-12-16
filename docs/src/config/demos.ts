import type { BlurEdge, EdgeStyle, OptionListItem } from "@/typings";

const edges: OptionListItem<BlurEdge>[] = [
	{ value: "top", label: "Top" },
	{ value: "bottom", label: "Bottom" },
	{ value: "left", label: "Left" },
	{ value: "right", label: "Right" },
];

const edgeStyles: OptionListItem<EdgeStyle>[] = [
	{ value: "soft", label: "Soft" },
	{ value: "hard", label: "Hard" },
];

/** Keeps a 0 to 1 value the same width while it changes. */
const TWO_DECIMALS: Intl.NumberFormatOptions = {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
};

export { edges, edgeStyles, TWO_DECIMALS };
