import type { ReactNode } from "react";

import type { tints } from "@/lib/tints";

type BlurTint = (typeof tints)[number];

type BlurEdge = "top" | "bottom" | "left" | "right";

type EdgeStyle = "soft" | "hard";

/** A picture in `public/photos`. */
type PhotoName = "cat" | "island";

interface PhotoProps {
	name: PhotoName;
	/** Load it ahead of the other pictures. */
	priority?: boolean;
	className?: string;
}

interface ProgressiveBlurProps {
	edge: BlurEdge;
	edgeStyle?: EdgeStyle;
	/** Strength at the edge, from 0 to 100. */
	intensity: number;
	/** Fraction of the depth, from the edge, held at full strength. */
	startOffset?: number;
	tint?: BlurTint;
	className?: string;
}

interface VariableBlurProps {
	edge: BlurEdge;
	/** Compose's blur radius at the edge, in dp. */
	radius: number;
	/** Fraction of the depth, from the edge, held at full strength. */
	startOffset?: number;
	className?: string;
}

interface BackdropCanvasProps {
	photo: PhotoName;
	priority?: boolean;
	intensity: number;
	tint: BlurTint;
}

interface GaussianCanvasProps {
	photo: PhotoName;
	radius: number;
	opaque: boolean;
}

interface ProgressiveCanvasProps {
	photo: PhotoName;
	edge: Extract<BlurEdge, "top" | "bottom">;
	edgeStyle: EdgeStyle;
	intensity: number;
	startOffset: number;
	/** Inset the photo as a rounded card, for canvases wider than a phone. */
	framed?: boolean;
}

interface ComposeCanvasProps {
	photo: PhotoName;
	edge: BlurEdge;
	radius: number;
	startOffset: number;
}

interface EdgeRecordingProps {
	edgeStyle: EdgeStyle;
	/** Whether it's the one showing. The other waits behind it, on its first frame. */
	active: boolean;
}

interface DemoProp {
	name: string;
	value: string | number | boolean;
	/** Digits after the point, for numbers. */
	decimals?: number;
}

/** One component written as JSX, with a line of children when it wraps something. */
interface DemoCode {
	tag: string;
	props: DemoProp[];
	child?: string;
}

interface DemoPanelProps {
	canvas: ReactNode;
	canvasClassName?: string;
	controls: ReactNode;
	/** JSX that matches the controls, updated as they change. */
	code: DemoCode;
	/** The platform the canvas is drawn to match. */
	matches?: "iOS" | "Android";
	/** Replaces the line saying the browser draws the canvas. */
	caption?: string;
}

export type {
	BackdropCanvasProps,
	BlurEdge,
	BlurTint,
	ComposeCanvasProps,
	DemoCode,
	DemoPanelProps,
	DemoProp,
	EdgeRecordingProps,
	EdgeStyle,
	GaussianCanvasProps,
	PhotoName,
	PhotoProps,
	ProgressiveBlurProps,
	ProgressiveCanvasProps,
	VariableBlurProps,
};
