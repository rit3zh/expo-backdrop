"use client";

import { LayoutGroup, motion } from "motion/react";
import { useId, useState } from "react";

import { CopyButton } from "@/components/ui/copy-button";
import { Morph } from "@/components/ui/morph";
import { cn } from "@/lib/cn";
import type { CodeTabsProps } from "@/typings";

/** Shell commands under tabs, such as one per package manager. */
function CodeTabs({ tabs }: CodeTabsProps) {
	const groupId = useId();
	const [selected, setSelected] = useState(0);
	const tab = tabs[selected] ?? tabs[0]!;

	return (
		<div className="my-5">
			<LayoutGroup id={groupId}>
				<div role="tablist" className="isolate mb-2 flex gap-1 px-1">
					{tabs.map((item, index) => {
						const active = index === selected;
						return (
							<button
								key={item.label}
								type="button"
								role="tab"
								aria-selected={active}
								onClick={() => setSelected(index)}
								className={cn(
									"relative rounded-full px-3 py-1 text-sm transition-colors duration-200",
									active ? "text-foreground" : "text-faint hover:text-muted-foreground",
								)}
							>
								{active && (
									<motion.span
										layoutId="tab"
										transition={{ type: "spring", duration: 0.4, bounce: 0.12 }}
										aria-hidden
										className="absolute inset-0 rounded-full bg-surface"
									/>
								)}
								{/* Above every thumb, so one sliding past never covers a label. */}
								<span className="relative z-10">{item.label}</span>
							</button>
						);
					})}
				</div>
			</LayoutGroup>
			<div role="tabpanel" className="doc-code group !my-0">
				<pre>
					<code>
						{tab.code.split("\n").map((line, index) => (
							<span key={index} className="block">
								<Morph>{line}</Morph>
							</span>
						))}
					</code>
				</pre>
				<CopyButton reveal value={tab.code} className="absolute top-2.5 right-2.5" />
			</div>
		</div>
	);
}

export { CodeTabs };
