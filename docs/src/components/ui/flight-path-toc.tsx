"use client";

import { AlignLeft } from "lucide-react";
import { useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Link from "next/link";
import * as React from "react";

import { Morph } from "@/components/ui/morph";
import { cn } from "@/lib/cn";

interface TocItem {
	/** Unique identifier. With scroll spy on, the id of the section it points at. */
	id: string;
	label: string;
	/** Nesting depth: 0 is top level. */
	depth?: number;
	/** Where the row links to. Rows without one are buttons that only call `onSelect`. */
	href?: string;
}

interface FlightPathTocProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
	/** Rows, top to bottom. Keep the array's identity stable: the path is rebuilt when it changes. */
	items: TocItem[];
	/** Controlled active row. */
	activeId?: string;
	/** Initial active row when uncontrolled. Defaults to the first. */
	defaultActiveId?: string;
	onSelect?: (id: string, item: TocItem) => void;
	/** The heading above the path, and the nav's accessible name. */
	title?: string;
	showHeader?: boolean;
	/** Show the row counter (e.g. 02/08) in the header. */
	showProgress?: boolean;
	/** Show the glowing, fading trail behind the airplane. */
	showContrail?: boolean;
	/** Turn the airplane's nose into the direction of travel. */
	rotateAlongPath?: boolean;
	/** Follow the document's headings (matched by id) as it scrolls. */
	enableScrollSpy?: boolean;
}

const ROW_PITCH = 40;
const ROW_HEIGHT = 34;
const TOP_STUB = 14;
const RAIL_BASE_X = 14;
const INDENT_STEP = 16;
/** From the path to the labels: clears the airplane's wing. */
const LABEL_GAP = 22;
const MAX_DEPTH = 4;
const BEND_VERTICAL_PAD = 10;
const CORNER_FILLET = 5.5;
const NODE_RADIUS = 4.2;
const CONTRAIL_SPAN = 60;

const FLIGHT_SPRING = { stiffness: 205, damping: 26, mass: 0.9 };
const HEADING_SPRING = { stiffness: 280, damping: 26, mass: 0.65 };
/** The drawing's own grays. Everything else uses the site's tokens. */
const THEME_CSS = `
[data-flight-toc-root] {
  --toc-line-visited: #a1a1aa;
  --toc-line-future: #d4d4d8;
  --toc-node-visited: #71717a;
  --toc-node-future: #a1a1aa;
}
@media (prefers-color-scheme: dark) {
  [data-flight-toc-root] {
    --toc-line-visited: #434343;
    --toc-line-future: #434343;
    --toc-node-visited: #444444;
    --toc-node-future: #454545;
  }
}
`;

interface Point2D {
	x: number;
	y: number;
}

interface ComputedNode extends Point2D {
	id: string;
	/** Arc length before corners are rounded: close enough for the first paint. */
	approxArcLength: number;
}

interface FlightGeometry {
	nodes: ComputedNode[];
	pathD: string;
	approxTotalLength: number;
	svgWidth: number;
	svgHeight: number;
}

function clampDepth(depth = 0): number {
	return Math.max(0, Math.min(MAX_DEPTH, depth));
}

function labelInset(depth?: number): number {
	return RAIL_BASE_X + clampDepth(depth) * INDENT_STEP + LABEL_GAP;
}

function buildFilletedPath(vertices: Point2D[], radius: number): string {
	const point = (x: number, y: number) => `${x.toFixed(2)} ${y.toFixed(2)}`;
	const first = vertices[0]!;
	const last = vertices[vertices.length - 1]!;
	const cmds = [`M ${point(first.x, first.y)}`];

	for (let i = 1; i < vertices.length - 1; i++) {
		const prev = vertices[i - 1]!;
		const curr = vertices[i]!;
		const next = vertices[i + 1]!;

		const len1 = Math.hypot(curr.x - prev.x, curr.y - prev.y);
		const len2 = Math.hypot(next.x - curr.x, next.y - curr.y);
		if (len1 < 0.01 || len2 < 0.01) {
			cmds.push(`L ${point(curr.x, curr.y)}`);
			continue;
		}

		const u1x = (curr.x - prev.x) / len1;
		const u1y = (curr.y - prev.y) / len1;
		const u2x = (next.x - curr.x) / len2;
		const u2y = (next.y - curr.y) / len2;
		if (u1x * u2x + u1y * u2y > 0.999) {
			cmds.push(`L ${point(curr.x, curr.y)}`);
			continue;
		}

		const r = Math.min(radius, len1 * 0.45, len2 * 0.45);
		cmds.push(`L ${point(curr.x - u1x * r, curr.y - u1y * r)}`);
		cmds.push(`Q ${point(curr.x, curr.y)} ${point(curr.x + u2x * r, curr.y + u2y * r)}`);
	}

	cmds.push(`L ${point(last.x, last.y)}`);
	return cmds.join(" ");
}

function buildFlightGeometry(items: TocItem[]): FlightGeometry {
	if (items.length === 0) {
		return { nodes: [], pathD: "", approxTotalLength: 0, svgWidth: 48, svgHeight: 40 };
	}

	const points = items.map((item, index) => ({
		id: item.id,
		x: RAIL_BASE_X + clampDepth(item.depth) * INDENT_STEP,
		y: TOP_STUB + index * ROW_PITCH + ROW_PITCH / 2,
	}));

	const first = points[0]!;
	const vertices: Point2D[] = [{ x: first.x, y: Math.max(2, first.y - TOP_STUB - 6) }];
	let length = 0;

	function pushVertex(x: number, y: number) {
		const prev = vertices[vertices.length - 1]!;
		length += Math.hypot(x - prev.x, y - prev.y);
		vertices.push({ x, y });
	}

	const nodes = points.map((point, index) => {
		const prev = points[index - 1];
		if (prev && prev.x !== point.x) {
			pushVertex(prev.x, prev.y + BEND_VERTICAL_PAD);
			pushVertex(point.x, point.y - BEND_VERTICAL_PAD);
		}
		pushVertex(point.x, point.y);
		return { ...point, approxArcLength: length };
	});

	return {
		nodes,
		pathD: buildFilletedPath(vertices, CORNER_FILLET),
		approxTotalLength: length,
		svgWidth: Math.max(...points.map((point) => point.x)) + 20,
		svgHeight: points[points.length - 1]!.y + ROW_PITCH / 2 + 6,
	};
}

/** Shortest signed turn between two headings, in [-180, 180] degrees. */
function shortestAngleDelta(fromDeg: number, toDeg: number): number {
	const diff = ((toDeg - fromDeg + 180) % 360) - 180;
	return diff < -180 ? diff + 360 : diff;
}

/** Binary-search the arc length at a height. The path only ever goes down, so there is one. */
function findArcLengthAtY(path: SVGPathElement, targetY: number, totalLength: number): number {
	let lo = 0;
	let hi = totalLength;
	for (let i = 0; i < 16; i++) {
		const mid = (lo + hi) / 2;
		if (path.getPointAtLength(mid).y < targetY) lo = mid;
		else hi = mid;
	}
	return (lo + hi) / 2;
}

function formatTwoDigit(n: number): string {
	return String(n).padStart(2, "0");
}

interface FlightSvgLayerProps {
	geometry: FlightGeometry;
	/** The row the airplane is parked at in the server-rendered markup. Must never change. */
	initialIndex: number;
	uid: string;
	showContrail: boolean;
	measurePathRef: React.RefObject<SVGPathElement | null>;
	visitedPathRef: React.RefObject<SVGPathElement | null>;
	contrailPathRef: React.RefObject<SVGPathElement | null>;
	contrailGradRef: React.RefObject<SVGLinearGradientElement | null>;
	futureCutoutRef: React.RefObject<SVGPathElement | null>;
	planeGroupRef: React.RefObject<SVGGElement | null>;
	planeCutoutRef: React.RefObject<SVGCircleElement | null>;
	nodesGroupRef: React.RefObject<SVGGElement | null>;
}

/**
 * The drawing. Memoized, and blind to the active row: after the first paint the springs write
 * straight to its attributes, and a re-render must not overwrite them.
 */
const FlightSvgLayer = React.memo(function FlightSvgLayer({
	geometry,
	initialIndex,
	uid,
	showContrail,
	measurePathRef,
	visitedPathRef,
	contrailPathRef,
	contrailGradRef,
	futureCutoutRef,
	planeGroupRef,
	planeCutoutRef,
	nodesGroupRef,
}: FlightSvgLayerProps) {
	const futureMaskId = `toc-future-mask-${uid}`;
	const visitedMaskId = `toc-visited-mask-${uid}`;
	const contrailGradId = `toc-contrail-grad-${uid}`;
	const contrailGlowId = `toc-contrail-glow-${uid}`;

	const { nodes, pathD, approxTotalLength, svgWidth, svgHeight } = geometry;
	const canvas = { x: -20, y: -20, width: svgWidth + 40, height: svgHeight + 40 };
	const parked = nodes[initialIndex] ?? nodes[0];
	const parkedX = parked?.x ?? 0;
	const parkedY = parked?.y ?? 0;
	const flown = {
		strokeDasharray: approxTotalLength,
		strokeDashoffset: approxTotalLength - (parked?.approxArcLength ?? 0),
	};

	return (
		<svg
			aria-hidden="true"
			width={svgWidth}
			height={svgHeight}
			viewBox={`0 0 ${svgWidth} ${svgHeight}`}
			className="pointer-events-none absolute top-0 left-0 z-10 overflow-visible"
		>
			<defs>
				<linearGradient
					ref={contrailGradRef}
					id={contrailGradId}
					gradientUnits="userSpaceOnUse"
					x1="0"
					y1={parkedY - CONTRAIL_SPAN}
					x2="0"
					y2={parkedY}
				>
					<stop offset="0%" stopColor="var(--foreground)" stopOpacity="0" />
					<stop offset="100%" stopColor="var(--foreground)" stopOpacity="1" />
				</linearGradient>

				{/* Sized in user space: a straight path has no width for percentages to work from. */}
				<filter id={contrailGlowId} filterUnits="userSpaceOnUse" {...canvas}>
					<feGaussianBlur stdDeviation="1.6" result="blur" />
					<feMerge>
						<feMergeNode in="blur" />
						<feMergeNode in="SourceGraphic" />
					</feMerge>
				</filter>

				<mask id={futureMaskId} maskUnits="userSpaceOnUse" {...canvas}>
					<rect {...canvas} fill="white" />
					<path
						ref={futureCutoutRef}
						d={pathD}
						fill="none"
						stroke="black"
						strokeWidth="6"
						strokeLinecap="round"
						strokeLinejoin="round"
						{...flown}
					/>
					{nodes.map((node) => (
						<circle key={node.id} cx={node.x} cy={node.y} r={NODE_RADIUS + 0.5} fill="black" />
					))}
					<circle ref={planeCutoutRef} cx={parkedX} cy={parkedY} r="10.5" fill="black" />
				</mask>

				<mask id={visitedMaskId} maskUnits="userSpaceOnUse" {...canvas}>
					<rect {...canvas} fill="white" />
					{nodes.map((node) => (
						<circle key={node.id} cx={node.x} cy={node.y} r={NODE_RADIUS - 0.4} fill="black" />
					))}
				</mask>
			</defs>

			{/* Never painted: only measured. */}
			<path ref={measurePathRef} d={pathD} fill="none" stroke="none" />

			{/* Still to fly. */}
			<path
				d={pathD}
				fill="none"
				stroke="var(--toc-line-future)"
				strokeWidth="1.5"
				strokeDasharray="4 4.5"
				strokeLinecap="round"
				strokeLinejoin="round"
				mask={`url(#${futureMaskId})`}
			/>

			{/* Already flown. */}
			<path
				ref={visitedPathRef}
				d={pathD}
				fill="none"
				stroke="var(--toc-line-visited)"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
				mask={`url(#${visitedMaskId})`}
				{...flown}
			/>

			{showContrail && (
				<path
					ref={contrailPathRef}
					d={pathD}
					fill="none"
					stroke={`url(#${contrailGradId})`}
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					filter={`url(#${contrailGlowId})`}
					{...flown}
				/>
			)}

			<g ref={nodesGroupRef}>
				{nodes.map((node, index) => (
					<circle
						key={node.id}
						cx={node.x}
						cy={node.y}
						r={NODE_RADIUS}
						fill={index < initialIndex ? "var(--toc-node-visited)" : "none"}
						stroke={index < initialIndex ? "none" : "var(--toc-node-future)"}
						strokeWidth="1.5"
						opacity={index === initialIndex ? 0 : 1}
						className="transition-opacity duration-150"
					/>
				))}
			</g>

			<g ref={planeGroupRef} transform={`translate(${parkedX}, ${parkedY})`}>
				<path
					d="M 0 11.2 C -1.1 11.2 -1.75 10.1 -1.75 8.4 L -1.75 2.6 L -9.9 -0.9 C -10.6 -1.22 -10.85 -1.95 -10.55 -2.62 C -10.3 -3.18 -9.75 -3.4 -9.1 -3.18 L -1.75 -1.0 L -1.75 -6.3 L -4.5 -8.1 C -4.9 -8.35 -5.0 -8.82 -4.78 -9.22 C -4.58 -9.58 -4.18 -9.7 -3.78 -9.55 L 0 -8.5 L 3.78 -9.55 C 4.18 -9.7 4.58 -9.58 4.78 -9.22 C 5.0 -8.82 4.9 -8.35 4.5 -8.1 L 1.75 -6.3 L 1.75 -1.0 L 9.1 -3.18 C 9.75 -3.4 10.3 -3.18 10.55 -2.62 C 10.85 -1.95 10.6 -1.22 9.9 -0.9 L 1.75 2.6 L 1.75 8.4 C 1.75 10.1 1.1 11.2 0 11.2 Z"
					fill="var(--foreground)"
				/>
			</g>
		</svg>
	);
});

/** A list of links strung along a flight path, with an airplane that flies to the active one. */
function FlightPathToc({
	items,
	activeId,
	defaultActiveId,
	onSelect,
	title = "On this page",
	showHeader = true,
	showProgress = true,
	showContrail = true,
	rotateAlongPath = true,
	enableScrollSpy = false,
	className,
	...rest
}: FlightPathTocProps) {
	const uid = React.useId().replace(/[^\w-]/g, "");
	const reducedMotion = Boolean(useReducedMotion());

	const [internalActiveId, setInternalActiveId] = React.useState(defaultActiveId);
	const currentActiveId = activeId ?? internalActiveId;

	const geometry = React.useMemo(() => buildFlightGeometry(items), [items]);
	const activeIndex = Math.max(
		0,
		items.findIndex((item) => item.id === currentActiveId),
	);
	const [initialIndex] = React.useState(activeIndex);


	const targetLength = useMotionValue(geometry.nodes[activeIndex]?.approxArcLength ?? 0);
	const flightLength = useSpring(targetLength, FLIGHT_SPRING);
	const targetAngle = useMotionValue(0);
	const heading = useSpring(targetAngle, HEADING_SPRING);

	const measurePathRef = React.useRef<SVGPathElement>(null);
	const visitedPathRef = React.useRef<SVGPathElement>(null);
	const contrailPathRef = React.useRef<SVGPathElement>(null);
	const contrailGradRef = React.useRef<SVGLinearGradientElement>(null);
	const futureCutoutRef = React.useRef<SVGPathElement>(null);
	const planeGroupRef = React.useRef<SVGGElement>(null);
	const planeCutoutRef = React.useRef<SVGCircleElement>(null);
	const nodesGroupRef = React.useRef<SVGGElement>(null);
	const listRef = React.useRef<HTMLUListElement>(null);

	const arcLengthsRef = React.useRef<number[]>([]);
	/** 1 flies down the list (nose down), -1 flies back up it. Kept while parked. */
	const directionRef = React.useRef<1 | -1>(1);
	/** The heading without wrapping at 360, so the nose always turns the short way round. */
	const unwrappedAngleRef = React.useRef(0);
	const mountedRef = React.useRef(false);

	const turnTo = React.useCallback(
		(degrees: number) => {
			unwrappedAngleRef.current += shortestAngleDelta(unwrappedAngleRef.current, degrees);
			if (reducedMotion) {
				targetAngle.jump(unwrappedAngleRef.current);
				heading.jump(unwrappedAngleRef.current);
			} else {
				targetAngle.set(unwrappedAngleRef.current);
			}
		},
		[heading, reducedMotion, targetAngle],
	);

	const draw = React.useCallback(
		(length: number, angle: number) => {
			const path = measurePathRef.current;
			const total = path?.getTotalLength() ?? 0;
			if (!path || total <= 0) return;

			const flown = Math.max(0, Math.min(total, length));
			const { x, y } = path.getPointAtLength(flown);

			// The airplane grows a touch with speed, as if it lifted off the page.
			const speed = Math.abs(flightLength.getVelocity());
			const lift = reducedMotion ? 1 : 1 + Math.min(0.08, (speed / 850) * 0.08);
			planeGroupRef.current?.setAttribute(
				"transform",
				`translate(${x.toFixed(2)}, ${y.toFixed(2)})` +
					(rotateAlongPath ? ` rotate(${angle.toFixed(2)}) scale(${lift.toFixed(3)})` : ""),
			);
			planeCutoutRef.current?.setAttribute("cx", x.toFixed(2));
			planeCutoutRef.current?.setAttribute("cy", y.toFixed(2));

			for (const ref of [visitedPathRef, futureCutoutRef, contrailPathRef]) {
				ref.current?.setAttribute("stroke-dasharray", total.toFixed(2));
				ref.current?.setAttribute("stroke-dashoffset", (total - flown).toFixed(2));
			}
			contrailGradRef.current?.setAttribute("y1", (y - CONTRAIL_SPAN).toFixed(2));
			contrailGradRef.current?.setAttribute("y2", y.toFixed(2));

			const circles = nodesGroupRef.current?.children ?? [];
			for (let index = 0; index < circles.length; index++) {
				const circle = circles[index]!;
				const ahead = (arcLengthsRef.current[index] ?? 0) - flown;
				const visited = ahead < 0;
				// The airplane covers the node it is on.
				circle.setAttribute("opacity", Math.abs(ahead) < 8.5 ? "0" : "1");
				circle.setAttribute("fill", visited ? "var(--toc-node-visited)" : "none");
				circle.setAttribute("stroke", visited ? "none" : "var(--toc-node-future)");
			}
		},
		[flightLength, reducedMotion, rotateAlongPath],
	);

	// Measure the real arc lengths, then park the airplane before the browser paints.
	React.useLayoutEffect(() => {
		const path = measurePathRef.current;
		const total = path?.getTotalLength() ?? 0;
		if (!path || total <= 0) return;

		arcLengthsRef.current = geometry.nodes.map((node) => findArcLengthAtY(path, node.y, total));

		if (!mountedRef.current) {
			mountedRef.current = true;
			const start = arcLengthsRef.current[activeIndex] ?? 0;
			targetLength.jump(start);
			flightLength.jump(start);
		}
		draw(flightLength.get(), heading.get());
		// Not `activeIndex`: a new active row is flown to, never jumped to.
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [geometry, showContrail]);

	React.useEffect(() => {
		function steer(length: number) {
			const path = measurePathRef.current;
			if (rotateAlongPath && path) {
				const remaining = targetLength.get() - length;
				const velocity = flightLength.getVelocity();

				if (Math.abs(remaining) > 3.5 || Math.abs(velocity) > 25) {
					// In flight: point along the path, towards where it's going.
					const direction =
						(Math.abs(velocity) > 10 ? Math.sign(velocity) : Math.sign(remaining)) ||
						directionRef.current;
					const total = path.getTotalLength();
					const at = (s: number) => path.getPointAtLength(Math.max(0, Math.min(total, s)));
					const behind = at(length - direction * 2);
					const ahead = at(length + direction * 5);
					const dx = ahead.x - behind.x;
					const dy = ahead.y - behind.y;
					if (Math.hypot(dx, dy) > 0.05) turnTo((Math.atan2(dy, dx) * 180) / Math.PI - 90);
				} else {
					turnTo(directionRef.current === -1 ? 180 : 0);
				}
			}
			draw(length, heading.get());
		}

		const stopLength = flightLength.on("change", steer);
		const stopHeading = heading.on("change", (angle) => draw(flightLength.get(), angle));
		return () => {
			stopLength();
			stopHeading();
		};
	}, [draw, flightLength, heading, rotateAlongPath, targetLength, turnTo]);

	// Fly to the active row from wherever the airplane is now.
	React.useEffect(() => {
		const target = arcLengthsRef.current[activeIndex];
		if (target === undefined) return;

		const distance = target - flightLength.get();
		if (Math.abs(distance) > 1) directionRef.current = distance < 0 ? -1 : 1;
		turnTo(rotateAlongPath && directionRef.current === -1 ? 180 : 0);

		if (reducedMotion) {
			targetLength.jump(target);
			flightLength.jump(target);
			draw(target, unwrappedAngleRef.current);
		} else {
			targetLength.set(target);
		}
	}, [
		activeIndex,
		draw,
		flightLength,
		geometry,
		reducedMotion,
		rotateAlongPath,
		targetLength,
		turnTo,
	]);

	React.useEffect(() => {
		if (!enableScrollSpy) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const [topmost] = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				const item = items.find(({ id }) => id === topmost?.target.id);
				if (!item) return;
				setInternalActiveId(item.id);
				onSelect?.(item.id, item);
			},
			{ rootMargin: "-15% 0px -70% 0px" },
		);

		for (const item of items) {
			const element = document.getElementById(item.id);
			if (element) observer.observe(element);
		}
		return () => observer.disconnect();
	}, [enableScrollSpy, items, onSelect]);

	function select(item: TocItem) {
		setInternalActiveId(item.id);
		onSelect?.(item.id, item);
		if (enableScrollSpy) {
			document
				.getElementById(item.id)
				?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
		}
	}

	/** Arrow keys move focus only: following a link stays a deliberate Enter. */
	function onRowKeyDown(event: React.KeyboardEvent, index: number) {
		const last = items.length - 1;
		const next = {
			ArrowDown: index === last ? 0 : index + 1,
			ArrowUp: index === 0 ? last : index - 1,
			Home: 0,
			End: last,
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		listRef.current?.querySelectorAll<HTMLElement>("a, button")[next]?.focus();
	}

	return (
		<nav
			data-flight-toc-root=""
			aria-label={title}
			className={cn("w-full max-w-[300px] tabular-nums select-none", className)}
			{...rest}
		>
			<style>{THEME_CSS}</style>

			{showHeader && (
				<div className="mb-3 flex items-center justify-between gap-2 pr-2 pl-[6.5px]">
					<div className="flex items-center gap-[14.5px] text-[13px] tracking-[-0.01em] text-faint">
						<AlignLeft className="size-[15px] shrink-0" strokeWidth={1.7} aria-hidden />
						<span>{title}</span>
					</div>

					{showProgress && (
						<div
							aria-hidden
							className="flex items-center gap-0.5 text-[11px] font-medium tracking-wider text-faint"
						>
							<Morph number autoSize={false} className="text-foreground">
								{formatTwoDigit(activeIndex + 1)}
							</Morph>
							<span>/</span>
							<span>{formatTwoDigit(items.length)}</span>
						</div>
					)}
				</div>
			)}

			<div className="relative" style={{ minHeight: geometry.svgHeight }}>
				<FlightSvgLayer
					geometry={geometry}
					initialIndex={initialIndex}
					uid={uid}
					showContrail={showContrail}
					measurePathRef={measurePathRef}
					visitedPathRef={visitedPathRef}
					contrailPathRef={contrailPathRef}
					contrailGradRef={contrailGradRef}
					futureCutoutRef={futureCutoutRef}
					planeGroupRef={planeGroupRef}
					planeCutoutRef={planeCutoutRef}
					nodesGroupRef={nodesGroupRef}
				/>

				<ul ref={listRef} role="list" className="relative" style={{ paddingTop: TOP_STUB }}>
					{items.map((item, index) => {
						const active = index === activeIndex && item.id === currentActiveId;
						const current: "page" | "location" =
							item.href && !item.href.startsWith("#") ? "page" : "location";
						const row = {
							"aria-current": active ? current : undefined,
							onClick: () => select(item),
							onKeyDown: (event: React.KeyboardEvent) => onRowKeyDown(event, index),
							style: {
								height: ROW_HEIGHT,
								paddingLeft: labelInset(item.depth),
								paddingRight: 8,
							},
							className: cn(
								"flex w-full items-center rounded-lg text-left text-[13px] tracking-[-0.012em] -outline-offset-2 transition-colors duration-150",
								active
									? "text-foreground"
									: "text-faint hover:text-foreground focus-visible:text-foreground",
							),
							children: <span className="truncate">{item.label}</span>,
						};

						return (
							<li key={item.id} style={{ height: ROW_PITCH }} className="flex items-center">
								{item.href ? (
									<Link href={item.href} {...row} />
								) : (
									<button type="button" {...row} />
								)}
							</li>
						);
					})}
				</ul>
			</div>
		</nav>
	);
}

export { FlightPathToc };
export type { FlightPathTocProps, TocItem };
