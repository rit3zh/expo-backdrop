"use client";

import { motion, useSpring } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type PointerEvent, useRef, useState } from "react";

import { Morph } from "@/components/ui/morph";
import { docsPages, docsSections } from "@/config/docs";
import { glyphs } from "@/config/glyphs";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/cn";

const FOLD = { type: "spring", stiffness: 380, damping: 36, mass: 0.8 } as const;

const PILL_SPRING = { type: "spring", stiffness: 520, damping: 40, mass: 0.8 } as const;

/** Softer than the active pill: it trails the pointer rather than snapping to it. */
const HOVER_SPRING = { stiffness: 340, damping: 36, mass: 0.9 } as const;

const FADE_SPRING = { stiffness: 260, damping: 34 } as const;

/**
 * One surface shared by the pages of the open section: it fades in under the first page pointed at,
 * glides from page to page, and fades out over anything else. Call `follow` when the pages move.
 */
function useHoverPill() {
	const reduced = usePrefersReducedMotion();
	const listRef = useRef<HTMLDivElement>(null);
	const linkRef = useRef<HTMLAnchorElement | null>(null);
	const x = useSpring(0, HOVER_SPRING);
	const y = useSpring(0, HOVER_SPRING);
	const width = useSpring(0, HOVER_SPRING);
	const height = useSpring(0, HOVER_SPRING);
	const opacity = useSpring(0, FADE_SPRING);

	function follow() {
		if (!listRef.current || !linkRef.current) return;
		const list = listRef.current.getBoundingClientRect();
		const link = linkRef.current.getBoundingClientRect();
		// Nothing to glide from while it's hidden: appear in place.
		const move = reduced || opacity.get() < 0.05 ? "jump" : "set";
		x[move](link.left - list.left);
		y[move](link.top - list.top);
		width[move](link.width);
		height[move](link.height);
	}

	function hide() {
		linkRef.current = null;
		opacity.set(0);
	}

	function onPointerOver(event: PointerEvent) {
		if (event.pointerType === "touch") return;
		const target = event.target as Element;
		// Section titles sit outside the page lists. The gaps inside a list keep the pill up.
		if (!target.closest("ul")) return hide();
		const link = target.closest("a");
		if (!link || link === linkRef.current) return;
		linkRef.current = link;
		follow();
		opacity.set(1);
	}

	return {
		follow,
		listProps: { ref: listRef, onPointerOver, onPointerLeave: hide },
		pillStyle: { x, y, width, height, opacity },
	};
}

/**
 * The docs navigation: one section per topic. The section holding the current page unfolds to
 * list its pages. On small screens it hides behind a menu button that names the current page.
 */
function DocsRail() {
	const pathname = usePathname();
	const [menuOpen, setMenuOpen] = useState(false);
	const { follow, listProps, pillStyle } = useHoverPill();
	const current = docsPages.find((page) => page.href === pathname);

	return (
		<nav
			aria-label="Docs"
			className="no-scrollbar md:sticky md:top-10 md:max-h-[calc(100dvh-5rem)] md:self-start md:overflow-y-auto"
		>
			<button
				type="button"
				aria-expanded={menuOpen}
				onClick={() => setMenuOpen((open) => !open)}
				className="flex h-11 w-full items-center justify-between rounded-full bg-surface px-[18px] text-sm md:hidden"
			>
				<span className="flex items-center gap-2">
					<span className="text-faint">Docs</span>
					<span aria-hidden className="text-faint">
						/
					</span>
					<Morph>{current?.title ?? "Overview"}</Morph>
				</span>
				<motion.svg
					viewBox="0 0 16 16"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.75"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden
					animate={{ rotate: menuOpen ? 180 : 0 }}
					transition={FOLD}
					className="size-3.5 text-faint"
				>
					<path d="m4 6 4 4 4-4" />
				</motion.svg>
			</button>

			<div
				{...listProps}
				className={cn("relative isolate max-md:mt-4 max-md:px-1", !menuOpen && "max-md:hidden")}
			>
				<motion.span
					aria-hidden
					style={pillStyle}
					className="pointer-events-none absolute top-0 left-0 -z-10 rounded-lg bg-surface"
				/>
				{docsSections.map((section) => {
					const open = section.pages.some((page) => page.href === pathname);
					const first = section.pages[0]!;
					return (
						<div key={section.title} className="mb-1">
							<Link
								href={first.href}
								aria-expanded={open}
								onClick={() => setMenuOpen(false)}
								className={cn(
									"group flex items-center gap-3 py-[7px] transition-colors duration-150",
									open ? "text-foreground" : "text-muted-foreground hover:text-foreground",
								)}
							>
								<span
									aria-hidden
									className={cn(
										"grid size-[18px] place-items-center transition-opacity duration-150 [&>svg]:size-full",
										open ? "opacity-100" : "opacity-40 group-hover:opacity-80",
									)}
								>
									<svg viewBox="0 0 24 24" fill="currentColor">
										<path d={glyphs[section.icon]} />
									</svg>
								</span>
								<span className={cn(open && "font-medium")}>{section.title}</span>
							</Link>
							<motion.div
								initial={false}
								animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
								transition={FOLD}
								onUpdate={follow}
								inert={!open}
								className="overflow-hidden"
							>
								<ul className="isolate flex flex-col gap-px pt-1 pb-3 pl-[18px]">
									{section.pages.map((page) => {
										const active = page.href === pathname;
										return (
											<li key={page.href}>
												<Link
													href={page.href}
													aria-current={active ? "page" : undefined}
													onClick={() => setMenuOpen(false)}
													className={cn(
														"relative block rounded-lg px-3 py-[5px] text-sm transition-colors duration-150",
														active ? "text-foreground" : "text-faint hover:text-foreground",
													)}
												>
													{active && (
														<motion.span
															layoutId="docs-rail-active"
															transition={PILL_SPRING}
															aria-hidden
															className="absolute inset-0 rounded-lg bg-surface"
														/>
													)}
													<span className="relative z-10">{page.title}</span>
												</Link>
											</li>
										);
									})}
								</ul>
							</motion.div>
						</div>
					);
				})}
			</div>
		</nav>
	);
}

export { DocsRail };
