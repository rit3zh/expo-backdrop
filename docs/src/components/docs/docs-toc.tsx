"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { FlightPathToc, type TocItem } from "@/components/ui/flight-path-toc";

/** A heading counts as current once its top passes this far down the viewport, in pixels. */
const ACTIVE_OFFSET = 140;

/** “On this page”: the current page's section headings, with an airplane at the one you're reading. */
function DocsToc() {
	const pathname = usePathname();
	const [entries, setEntries] = useState<TocItem[]>([]);
	const [activeId, setActiveId] = useState<string | null>(null);

	useEffect(() => {
		// Two frames, so that a scroll right after a page change can't cancel the read.
		const readFrame = requestAnimationFrame(read);
		let trackFrame = 0;

		function headings(): HTMLElement[] {
			return [...document.querySelectorAll<HTMLElement>("[data-doc-heading]")];
		}

		function read() {
			setEntries(
				headings().map((heading) => ({
					id: heading.id,
					label: heading.textContent ?? "",
					href: `#${heading.id}`,
				})),
			);
			track();
		}

		function track() {
			let active: string | null = null;
			for (const heading of headings()) {
				if (heading.getBoundingClientRect().top <= ACTIVE_OFFSET) active = heading.id;
			}
			const atEnd =
				window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
			const all = headings();
			if (atEnd && all.length) {
				// The last sections can't reach the top: go by the one that was linked to, if in view.
				const linked = all.find((heading) => `#${heading.id}` === window.location.hash);
				const inView = linked && linked.getBoundingClientRect().top >= 0;
				active = inView ? linked.id : all[all.length - 1]!.id;
			}
			setActiveId(active ?? all[0]?.id ?? null);
		}

		function onScroll() {
			cancelAnimationFrame(trackFrame);
			trackFrame = requestAnimationFrame(track);
		}

		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(readFrame);
			cancelAnimationFrame(trackFrame);
			window.removeEventListener("scroll", onScroll);
		};
	}, [pathname]);

	if (entries.length < 2) return <div aria-hidden className="hidden xl:block" />;

	return (
		// Reaches into the page margin: the column alone is too narrow for the longer headings.
		<div className="hidden xl:sticky xl:top-10 xl:-mr-12 xl:block xl:self-start">
			<FlightPathToc items={entries} activeId={activeId ?? undefined} onSelect={setActiveId} />
		</div>
	);
}

export { DocsToc };
