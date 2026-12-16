import type { CSSProperties } from "react";

import type { BlurTint } from "@/typings";

/** Every `tint` value, in the order the package lists them. */
const tints = [
	"default",
	"extraLight",
	"light",
	"dark",
	"regular",
	"prominent",
	"systemUltraThinMaterial",
	"systemThinMaterial",
	"systemMaterial",
	"systemThickMaterial",
	"systemChromeMaterial",
	"systemUltraThinMaterialLight",
	"systemThinMaterialLight",
	"systemMaterialLight",
	"systemThickMaterialLight",
	"systemChromeMaterialLight",
	"systemUltraThinMaterialDark",
	"systemThinMaterialDark",
	"systemMaterialDark",
	"systemThickMaterialDark",
	"systemChromeMaterialDark",
] as const;

type Scheme = "light" | "dark";

/** What one `UIBlurEffect` does to the pixels behind it, at full strength. */
interface Material {
	/** Blur radius in points, which is the same number in CSS pixels. */
	radius: number;
	saturation: number;
	/** Gray level and opacity of a flat color over the blur. Only the older styles have one. */
	wash?: readonly [gray: number, opacity: number];
	/** Added to every channel. */
	brightness?: number;
	/** Cubic Bézier that replaces a pixel with a gray picked by its luminance, and how far it goes. */
	curve?: readonly [number, number, number, number];
	curveAmount?: number;
}

/*
 * Read from UIVisualEffectView on iOS 27, then checked against screenshots of flat colors. Strength
 * scales every value linearly, because the package pauses an animation from no effect to this one.
 */
const light: Material = { radius: 30, saturation: 1.8, wash: [1, 0.3] };
const extraLight: Material = { radius: 20, saturation: 1.8, wash: [0.97, 0.8] };
const dark: Material = { radius: 20, saturation: 1.8, wash: [0.11, 0.73] };
const ultraThinLight: Material = {
	radius: 22.5,
	saturation: 1.1,
	brightness: 0.12,
	curve: [0.45, 0.55, 0.65, 0.68],
	curveAmount: 0.5,
};
const ultraThinDark: Material = {
	radius: 22.5,
	saturation: 1.1,
	curve: [0.24, 0.24, 0.3, 0.39],
	curveAmount: 0.5,
};
const thinLight: Material = {
	radius: 29.5,
	saturation: 1.35,
	brightness: 0.12,
	curve: [0.725, 0.825, 0.76, 0.73],
	curveAmount: 0.6,
};
const thinDark: Material = {
	radius: 29.5,
	saturation: 1.35,
	curve: [0.2, 0.21, 0.1, 0.15],
	curveAmount: 0.6,
};
const regularLight: Material = {
	radius: 29.5,
	saturation: 1.5,
	brightness: 0.1,
	curve: [0.9, 0.83, 0.925, 0.815],
	curveAmount: 0.75,
};
const regularDark: Material = {
	radius: 29.5,
	saturation: 1.5,
	curve: [0.16, 0.26, 0.1, 0.1],
	curveAmount: 0.75,
};
const thickLight: Material = {
	radius: 45,
	saturation: 1.5,
	brightness: 0.045,
	curve: [0.99, 0.95, 0.98, 0.905],
	curveAmount: 0.88,
};
const thickDark: Material = {
	radius: 45,
	saturation: 1.5,
	curve: [0.14, 0.16, 0.1, 0.03],
	curveAmount: 0.88,
};
const chromeLight: Material = {
	radius: 22.5,
	saturation: 1.1,
	brightness: 0.1,
	curve: [0.8, 0.9, 1.1, 0.825],
	curveAmount: 0.75,
};
const chromeDark: Material = {
	radius: 22.5,
	saturation: 2,
	brightness: -0.1,
	curve: [0.23, 0.52, 0.27, 0.255],
	curveAmount: 0.75,
};

const always = (material: Material): Record<Scheme, Material> => ({
	light: material,
	dark: material,
});

/** The material iOS uses for each tint, in light and in dark mode. */
const materials: Record<BlurTint, Record<Scheme, Material>> = {
	default: { light, dark },
	extraLight: always(extraLight),
	light: always(light),
	dark: always(dark),
	regular: { light, dark },
	prominent: { light: extraLight, dark },
	systemUltraThinMaterial: { light: ultraThinLight, dark: ultraThinDark },
	systemThinMaterial: { light: thinLight, dark: thinDark },
	systemMaterial: { light: regularLight, dark: regularDark },
	systemThickMaterial: { light: thickLight, dark: thickDark },
	systemChromeMaterial: { light: chromeLight, dark: chromeDark },
	systemUltraThinMaterialLight: always(ultraThinLight),
	systemThinMaterialLight: always(thinLight),
	systemMaterialLight: always(regularLight),
	systemThickMaterialLight: always(thickLight),
	systemChromeMaterialLight: always(chromeLight),
	systemUltraThinMaterialDark: always(ultraThinDark),
	systemThinMaterialDark: always(thinDark),
	systemMaterialDark: always(regularDark),
	systemThickMaterialDark: always(thickDark),
	systemChromeMaterialDark: always(chromeDark),
};

const num = (value: number) => Number(value.toFixed(4));

/**
 * A material's colors as CSS filters. CSS has no luminance curve, so the straight line closest to it
 * stands in. What's left only scales luminance and color and shifts them, and that is written so
 * colors are squeezed before they are saturated, as on iOS, or bright ones would clip.
 */
function colorFilters(material: Material, strength: number): string {
	const saturation = 1 + (material.saturation - 1) * strength;
	if (!material.curve) return `saturate(${num(saturation)})`;

	const [a, b, c, d] = material.curve;
	const slope = 0.9 * (d - a) + 0.3 * (c - b);
	const start = (a + b + c + d) / 4 - slope / 2;
	const amount = (material.curveAmount ?? 1) * strength;

	const black = amount * start + (material.brightness ?? 0) * strength;
	/** Where white ends up. Past 1 it clips, so the last filter makes up for what is left out here. */
	const white = black + 1 - amount + amount * slope;
	const gain = Math.max(1, white);
	const luminance = (white - black) / gain;
	const color = ((1 - amount) * saturation) / gain;
	const middle = (black + white) / 2 / gain;

	const squeeze = 1 - Math.abs(2 * middle - 1);
	const contrast = Math.min(1, luminance / squeeze);
	const towardsBlack = `brightness(${num(squeeze)})`;
	return [
		`contrast(${num(contrast)})`,
		middle > 0.5 ? `invert(1) ${towardsBlack} invert(1)` : towardsBlack,
		`saturate(${num(color / (contrast * squeeze))})`,
		gain > 1 ? `brightness(${num(gain)})` : "",
	]
		.filter(Boolean)
		.join(" ");
}

function materialFilter(material: Material, strength: number): string {
	return `blur(${num(material.radius * strength)}px) ${colorFilters(material, strength)}`;
}

function materialWash({ wash }: Material, strength: number): string {
	if (!wash) return "transparent";
	const gray = Math.round(wash[0] * 255);
	return `rgb(${gray} ${gray} ${gray} / ${num(wash[1] * strength)})`;
}

/**
 * Variables for the `material` class in `globals.css`, which draws `tint` at a strength from `0` to
 * `1`. Both color schemes are included, so the server can render it without knowing which applies.
 */
function materialStyle(tint: BlurTint, strength: number): CSSProperties {
	// The native view never goes below 1% either.
	const amount = Math.min(Math.max(strength, 0.01), 1);
	const { light: day, dark: night } = materials[tint];
	return {
		"--material": materialFilter(day, amount),
		"--material-wash": materialWash(day, amount),
		"--material-dark": materialFilter(night, amount),
		"--material-wash-dark": materialWash(night, amount),
	} as CSSProperties;
}

export { materialStyle, tints };
