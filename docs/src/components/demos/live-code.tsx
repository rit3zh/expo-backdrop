"use client";

import type { ClipboardEvent } from "react";
import { highlight } from "sugar-high";

import { Morph } from "@/components/ui/morph";
import { propParts } from "@/lib/demo-code";
import type { DemoCode } from "@/typings";

const sign = "text-(--sh-sign)";
const entity = "text-(--sh-entity)";

/**
 * Copies a hand-made selection as plain code. Rolling numbers keep every digit in the page, hidden,
 * and those would be copied too. Each value also has a plain copy for screen readers: that stays.
 */
function copySelection(event: ClipboardEvent<HTMLElement>) {
	const selection = window.getSelection();
	if (!selection?.rangeCount) return;
	const range = selection.getRangeAt(0);
	if (!event.currentTarget.contains(range.commonAncestorContainer)) return;

	const picked = range.cloneContents();
	picked.querySelectorAll("[aria-hidden]").forEach((node) => node.remove());
	const lines = [...picked.querySelectorAll("[data-line]")].map((line) => line.textContent);
	event.clipboardData.setData(
		"text/plain",
		lines.length ? lines.join("\n") : (picked.textContent ?? ""),
	);
	event.preventDefault();
}

/**
 * A demo's JSX, one prop to a line. Every prop is always there, so the block keeps its height and
 * only the values move as the controls change.
 */
function LiveCode({ tag, props, child }: DemoCode) {
	return (
		<code onCopy={copySelection}>
			<span data-line className="block">
				<span className={sign}>&lt;</span>
				<span className={entity}>{tag}</span>
			</span>
			{props.map((prop) => {
				const [open, value, close] = propParts(prop);
				const text = typeof prop.value === "string";
				return (
					<span key={prop.name} data-line className="block">
						{"  "}
						<span className="text-(--sh-property)">{prop.name}</span>
						<span className={sign}>=</span>
						<span className={text ? "text-(--sh-string)" : sign}>{open}</span>
						<Morph
							number={typeof prop.value === "number"}
							className={text ? "text-(--sh-string)" : "text-(--sh-class)"}
						>
							{value}
						</Morph>
						<span className={text ? "text-(--sh-string)" : sign}>{close}</span>
					</span>
				);
			})}
			<span data-line className={`block ${sign}`}>
				{child ? ">" : "/>"}
			</span>
			{child && (
				<>
					<span data-line className="block">
						{"  "}
						<span dangerouslySetInnerHTML={{ __html: highlight(child) }} />
					</span>
					<span data-line className="block">
						<span className={sign}>&lt;/</span>
						<span className={entity}>{tag}</span>
						<span className={sign}>&gt;</span>
					</span>
				</>
			)}
		</code>
	);
}

export { LiveCode };
