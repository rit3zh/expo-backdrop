"use client";

import { useState } from "react";

import { CopyButton as AnimatedCopyButton } from "@/components/unlumen-ui/copy";
import { cn } from "@/lib/cn";
import type { CopyButtonProps } from "@/typings";

/** How long the check mark stays after copying, in milliseconds. */
const COPIED_FOR = 1600;

/**
 * The site's copy button: unlumen's animated one, round and quiet. With `reveal` it stays hidden
 * until its `group` is hovered, it's focused, or it has just copied. Touch screens always show it.
 */
function CopyButton({ value, reveal = false, className }: CopyButtonProps) {
	const [copied, setCopied] = useState(false);

	return (
		<AnimatedCopyButton
			type="button"
			variant="ghost"
			size="sm"
			content={value}
			delay={COPIED_FOR}
			onCopiedChange={setCopied}
			aria-label={copied ? "Copied" : "Copy"}
			data-copied={copied || undefined}
			className={cn(
				"rounded-full text-muted-foreground transition-[opacity,color,background-color] duration-200 hover:bg-surface-active hover:text-foreground data-copied:text-foreground dark:hover:bg-surface-active [&_svg:not([class*='size-'])]:size-3.5",
				reveal &&
					"opacity-0 group-hover:opacity-100 focus-visible:opacity-100 data-copied:opacity-100 pointer-coarse:opacity-100",
				className,
			)}
		/>
	);
}

export { CopyButton };
