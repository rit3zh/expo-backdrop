"use client";

import { LayoutGroup, motion } from "motion/react";
import { useId } from "react";

import { cn } from "@/lib/cn";
import type { OptionListProps } from "@/typings";

/** The spring the selection thumb rides between options. */
const THUMB_SPRING = { type: "spring", duration: 0.4, bounce: 0.12 } as const;

/** A single-choice row of pills: a soft thumb slides under the picked one. */
function OptionList<T extends string>({
	label,
	value,
	options,
	onChange,
	className,
}: OptionListProps<T>) {
	const groupId = useId();

	return (
		<LayoutGroup id={groupId}>
			<motion.div
				layoutScroll
				role="group"
				aria-label={label}
				className={cn("isolate no-scrollbar flex gap-0.5 overflow-x-auto", className)}
			>
				{options.map((option) => {
					const selected = option.value === value;
					return (
						<button
							key={option.value}
							type="button"
							aria-pressed={selected}
							onClick={() => onChange(option.value)}
							className={cn(
								"relative shrink-0 rounded-full px-3 py-1.5 text-sm whitespace-nowrap transition-colors duration-200 max-sm:px-2.5 max-sm:text-[13px]",
								"focus-visible:-outline-offset-2",
								selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
							)}
						>
							{selected && (
								<motion.span
									layoutId="thumb"
									transition={THUMB_SPRING}
									aria-hidden
									className="absolute inset-0 rounded-full bg-surface-active"
								/>
							)}
							{/* Above every thumb, so one sliding past never covers a label. */}
							<span className="relative z-10">{option.label}</span>
						</button>
					);
				})}
			</motion.div>
		</LayoutGroup>
	);
}

export { OptionList };
