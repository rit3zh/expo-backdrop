import { AMPLITUDE, LIGHT, waveAt, type Ripple } from "./wave";

/*
 * Bends the page pixel by pixel, as Apple's shader does. A page can't be handed to a shader, so the
 * wave is drawn ahead of time into one image, a frame below the other, and an SVG filter over the
 * page moves its pixels by it. Only Chromium runs this filter on the GPU.
 */

/** Enough for 120 frames a second. */
const FRAMES = 86;
/** The wave is broad and smooth, so a small image is enough. The filter scales it up. */
const COLUMNS = 112;
const SVG = "http://www.w3.org/2000/svg";

interface Bender {
	/** Sets the wave to a `progress` from 0 to 1. */
	show: (progress: number) => void;
	remove: () => void;
}

/**
 * Every frame of the wave in one image. Red and green hold the way a pixel moves, blue how high the
 * wave is there, each with its zero in the middle of the range.
 */
function drawWave(ripple: Ripple): string {
	const { origin, width, height } = ripple;
	const rows = Math.max(1, Math.round((COLUMNS * height) / width));
	const canvas = document.createElement("canvas");
	canvas.width = COLUMNS;
	canvas.height = rows * FRAMES;
	const context = canvas.getContext("2d");
	if (!context) return "";

	const image = context.createImageData(COLUMNS, rows * FRAMES);
	const pixels = new Uint32Array(image.data.buffer);
	let index = 0;
	for (let frame = 0; frame < FRAMES; frame += 1) {
		const progress = frame / (FRAMES - 1);
		for (let row = 0; row < rows; row += 1) {
			const dy = ((row + 0.5) / rows) * height - origin.y;
			for (let column = 0; column < COLUMNS; column += 1) {
				const dx = ((column + 0.5) / COLUMNS) * width - origin.x;
				const distance = Math.hypot(dx, dy) || 1;
				const wave = 127.5 * waveAt(ripple, distance, progress);
				const red = Math.round(127.5 + (wave * dx) / distance);
				const green = Math.round(127.5 + (wave * dy) / distance);
				const blue = Math.round(127.5 + wave);
				pixels[index] = 0xff000000 | (blue << 16) | (green << 8) | red;
				index += 1;
			}
		}
	}
	context.putImageData(image, 0, 0);
	return canvas.toDataURL();
}

function svgElement(name: string, attributes: Record<string, string | number>, parent?: Element) {
	const node = document.createElementNS(SVG, name);
	for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
	parent?.appendChild(node);
	return node;
}

/** Lays the filter over the page, on the wave's first, flat frame. */
function createBender(ripple: Ripple): Bender {
	const { width, height } = ripple;
	const svg = svgElement("svg", { width: 0, height: 0, "aria-hidden": "true" });
	svg.setAttribute("style", "position:absolute");
	const filter = svgElement(
		"filter",
		{
			id: "theme-ripple",
			filterUnits: "userSpaceOnUse",
			primitiveUnits: "userSpaceOnUse",
			x: 0,
			y: 0,
			width,
			height,
			"color-interpolation-filters": "sRGB",
		},
		svg,
	);
	const wave = svgElement(
		"feImage",
		{
			href: drawWave(ripple),
			x: 0,
			y: 0,
			width,
			height: height * FRAMES,
			preserveAspectRatio: "none",
			result: "image",
		},
		filter,
	);
	// Until the image has loaded there's nothing to read, and that would throw the page to one side.
	// Middle gray under it means "stay put".
	svgElement("feFlood", { "flood-color": "#808080", result: "still" }, filter);
	svgElement(
		"feComposite",
		{ in: "image", in2: "still", operator: "over", result: "steps" },
		filter,
	);
	// Scaled up, the image has visible steps that would crack the page's text. This evens them out.
	svgElement(
		"feGaussianBlur",
		{ in: "steps", stdDeviation: (width / COLUMNS) * 0.8, edgeMode: "duplicate", result: "wave" },
		filter,
	);
	svgElement(
		"feDisplacementMap",
		{
			in: "SourceGraphic",
			in2: "wave",
			scale: AMPLITUDE * 2,
			xChannelSelector: "R",
			yChannelSelector: "G",
			result: "moved",
		},
		filter,
	);
	svgElement(
		"feColorMatrix",
		{
			in: "wave",
			values: "0 0 1 0 0  0 0 1 0 0  0 0 1 0 0  0 0 0 0 1",
			result: "light",
		},
		filter,
	);
	svgElement(
		"feComposite",
		{
			in: "moved",
			in2: "light",
			operator: "arithmetic",
			k1: 0,
			k2: 1,
			k3: LIGHT * 2,
			k4: -LIGHT,
		},
		filter,
	);

	const overlay = document.createElement("div");
	overlay.className = "theme-ripple-filter";
	document.body.appendChild(svg);
	document.body.appendChild(overlay);

	return {
		show: (progress) =>
			wave.setAttribute("y", String(-Math.round(progress * (FRAMES - 1)) * height)),
		remove: () => {
			svg.remove();
			overlay.remove();
		},
	};
}

export { createBender, type Bender };
